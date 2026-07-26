import { DataProvider } from "react-admin";
import { Configuration, FilePatternProtectedApi } from "./api/gen/pro";
import { keycloakClient } from "./AuthProvider";

const config = new Configuration({
	basePath: import.meta.env.VITE_API_BASE,
	accessToken: async () => {
		if (keycloakClient.isTokenExpired(30)) {
			await keycloakClient.updateToken(30);
		}

		return `Bearer ${keycloakClient.token}`;
	},
	headers: {
		"X-FB-CLIENT": "SWAGGER#1"
	},
});

const api = new FilePatternProtectedApi(config);

export const dataProvider: DataProvider = {
	getList: async (resource, params) => {
		var result = await api.v1ProtectedFilePatternsGet();
		return {
			data: result.items?.map(item => ({ ...item, id: item.globalID })) as unknown as any[] ?? [],
			total: result.count ?? 0
		}
	},
	getOne: async(reource, params) => {
		var result = await api.v1ProtectedFilePatternsGet();
		return result?.items[0] as unknown as any ?? {};
	}
}