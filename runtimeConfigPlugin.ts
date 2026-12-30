import { loadEnv, type Connect, type Plugin } from "vite";
import { keycloakFromRealmUrl } from "./keycloakRealmUrl";

const requiredEnvNames = ["FAB_AUTH_REALM_URL", "FAB_API_URL"] as const;

function requireEnv(mode: string, root: string) {
	const env = loadEnv(mode, root, "");
	const missing = requiredEnvNames.filter((name) => !env[name]?.trim());
	if (missing.length > 0) {
		throw new Error(
			`Missing required environment variables: ${missing.join(", ")}. Refusing to start.`,
		);
	}

	const keycloak = keycloakFromRealmUrl(env.FAB_AUTH_REALM_URL);

	return {
		KC_URL: keycloak.url,
		KC_REALM: keycloak.realm,
		FAB_API_URL: env.FAB_API_URL.trim(),
	};
}

function serveConfig(middlewares: Connect.Server, configJs: string) {
	middlewares.use((req, res, next) => {
		const path = req.url?.split("?")[0];
		if (path !== "/config.js") {
			next();
			return;
		}

		res.setHeader("Content-Type", "application/javascript");
		res.setHeader("Cache-Control", "no-store");
		res.end(configJs);
	});
}

export function runtimeConfigPlugin(): Plugin {
	let configJs = "";

	return {
		name: "runtime-config",
		transformIndexHtml: {
			order: "post",
			handler() {
				return [
					{
						tag: "script",
						attrs: { src: "/config.js" },
						injectTo: "head-prepend",
					},
				];
			},
		},
		config(_config, env) {
			if (env.command !== "serve") {
				return;
			}

			configJs = `window.__APP_CONFIG__=${JSON.stringify(requireEnv(env.mode, process.cwd()))};`;
		},
		configureServer(server) {
			serveConfig(server.middlewares, configJs);
		},
		configurePreviewServer(server) {
			serveConfig(server.middlewares, configJs);
		},
	};
}
