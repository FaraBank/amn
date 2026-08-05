import type { DataProvider, RaRecord, GetOneParams, GetOneResult, DeleteParams } from "react-admin";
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
		"X-FB-CLIENT": "SWAGGER#1",
	},
});

const api = new FilePatternProtectedApi(config);

export const dataProvider: DataProvider = {
	getList: async (resource, params) => {
		const result = await api.v1ProtectedFilePatternsGet();
		return {
			data: (result.items?.map((item) => ({ ...item, id: item.globalID })) as unknown as any[]) ?? [],
			total: result.count ?? 0,
		};
	},

	getOne: async <RecordType extends RaRecord = any>(resource: string, params: GetOneParams<RecordType>): Promise<GetOneResult<RecordType>> => {
		const result = await api.v1ProtectedFilePatternsGlobalIdGet({
			globalId: String(params.id),
		});

		if (!result.globalID) {
			throw new Error("Missing globalID");
		}

		return {
			data: {
				id: result.globalID,
				...result,
			} as RecordType,
		};
	},

	getMany: async () => ({ data: [] }),
	getManyReference: async () => ({ data: [], total: 0 }),
	create: async () => ({ data: {} as any }),
	update: async () => ({ data: {} as any }),
	updateMany: async () => ({ data: [] }),
	delete: async <RecordType extends RaRecord = any>(resource, { id, previousData }: DeleteParams<RecordType>) => {
		const result = await api.v1ProtectedFilePatternsGlobalIdDelete({ globalId: String(id) });

		return {
			data: {
				id: result.globalID,
				...result,
			} as RecordType,
		};
	},
	deleteMany: async () => ({ data: [] }),
};
