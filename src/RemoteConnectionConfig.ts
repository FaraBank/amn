import { Configuration } from "./api/gen/pro";
import { keycloakClient } from "./AuthProvider";

export const CLIENT = "SWAGGER#1";

export const remoteConnectionConfig = new Configuration({
	basePath: import.meta.env.VITE_API_BASE,
	accessToken: async () => {
		if (keycloakClient.isTokenExpired(30)) {
			await keycloakClient.updateToken(30);
		}

		return `Bearer ${keycloakClient.token}`;
	},
	headers: {
		"X-FB-CLIENT": CLIENT,
	},
});