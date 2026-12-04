export const kcClientID = "Admin";
export const apiClientID = "SWAGGER#1";

const requiredEnvNames = ["KC_URL", "KC_REALM", "FAB_API_URL"] as const;

type RequiredEnvName = (typeof requiredEnvNames)[number];
type RuntimeConfig = Record<RequiredEnvName, string>;

declare global {
	interface Window {
		__APP_CONFIG__?: Partial<RuntimeConfig>;
	}
}

function readRuntimeConfig(): RuntimeConfig {
	const source = window.__APP_CONFIG__;
	const missing = requiredEnvNames.filter((name) => !source?.[name]?.trim());
	if (missing.length > 0) {
		throw new Error(
			`Missing required environment variables: ${missing.join(", ")}. Refusing to start.`,
		);
	}

	return {
		KC_URL: source!.KC_URL!.trim(),
		KC_REALM: source!.KC_REALM!.trim(),
		FAB_API_URL: source!.FAB_API_URL!.trim(),
	};
}

const runtimeConfig = readRuntimeConfig();

export const kcConfig = {
	url: runtimeConfig.KC_URL,
	realm: runtimeConfig.KC_REALM,
	clientId: kcClientID,
};

export const apiConfig = {
	basePath: runtimeConfig.FAB_API_URL,
};
