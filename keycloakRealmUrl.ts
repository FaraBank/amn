export function keycloakFromRealmUrl(realmUrl: string): { url: string; realm: string } {
	const value = realmUrl.trim().replace(/\r/g, "").replace(/\/+$/, "");
	const match = /^(.*)\/realms\/([^/]+)$/.exec(value);
	if (!match?.[1] || !match[2]) {
		throw new Error(
			"FAB_AUTH_REALM_URL must look like https://host/realms/{realm}. Refusing to start.",
		);
	}

	return { url: match[1], realm: match[2] };
}
