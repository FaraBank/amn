#!/bin/sh
set -eu

missing=""
for name in FAB_AUTH_REALM_URL FAB_API_URL; do
	eval "value=\${$name-}"
	if [ -z "$value" ]; then
		missing="$missing $name"
	fi
done

if [ -n "$missing" ]; then
	echo "Missing required environment variables:${missing}. Refusing to start." >&2
	exit 1
fi

# Keep in sync with keycloakRealmUrl.ts: {base}/realms/{realm}
realm_url=$(printf '%s' "$FAB_AUTH_REALM_URL" | tr -d '\r' | sed 's/^[[:space:]]*//;s/[[:space:]]*$//')
while [ "${realm_url%/}" != "$realm_url" ]; do
	realm_url=${realm_url%/}
done

case "$realm_url" in
	*/realms/*) ;;
	*)
		echo "FAB_AUTH_REALM_URL must look like https://host/realms/{realm}. Refusing to start." >&2
		exit 1
		;;
esac

KC_REALM=${realm_url##*/realms/}
case "$KC_REALM" in
	*/*|"")
		echo "FAB_AUTH_REALM_URL must look like https://host/realms/{realm}. Refusing to start." >&2
		exit 1
		;;
esac

suffix="/realms/${KC_REALM}"
KC_URL=${realm_url%"$suffix"}
if [ -z "$KC_URL" ]; then
	echo "FAB_AUTH_REALM_URL must look like https://host/realms/{realm}. Refusing to start." >&2
	exit 1
fi

json_escape() {
	printf '%s' "$1" | awk 'BEGIN { ORS = "" }
	{
		gsub(/\\/, "\\\\")
		gsub(/"/, "\\\"")
		gsub(/\r/, "\\r")
		gsub(/\t/, "\\t")
		if (NR > 1) printf "\\n"
		printf "%s", $0
	}'
}

{
	printf '%s' 'window.__APP_CONFIG__={"KC_URL":"'
	json_escape "$KC_URL"
	printf '%s' '","KC_REALM":"'
	json_escape "$KC_REALM"
	printf '%s' '","FAB_API_URL":"'
	json_escape "$FAB_API_URL"
	printf '%s\n' '"};'
} > /usr/share/nginx/html/config.js

exec "$@"
