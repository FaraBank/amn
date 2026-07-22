import { DataProvider } from "react-admin";
import { Configuration, FilePatternProtectedApi } from "./api/gen/pro";
import { keycloakClient } from "./AuthProvider";

const config = new Configuration({
    basePath: "http://localhost:10000",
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
			data: result.items as unknown as any[] ?? [], 
			total: result.count ?? 0
		}
	}
}