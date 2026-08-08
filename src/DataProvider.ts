import type { DataProvider, RaRecord, GetOneParams, GetOneResult, DeleteParams, DeleteManyParams, CreateParams, UpdateParams } from "react-admin";
import { CompareWithTextOperators, Configuration, FilePatternProtectedApi, FilePatternProtectedParam, UploadedFileDownloadMode, V1ProtectedFilePatternsGetRequest } from "./api/gen/pro";
import { keycloakClient } from "./AuthProvider";
import { Update } from "vite/types/hmrPayload.js";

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
let deleting = false;

export const dataProvider: DataProvider = {
	getList: async (resource, params) => {
		console.log(params);
		var theParams : V1ProtectedFilePatternsGetRequest = {};
		if(params.pagination){
			theParams = {index: params.pagination?.page, size: params.pagination?.perPage, ...theParams};
		}
		if(params.sort){
			theParams = {sortOrders: [`${params.sort.field}:${params.sort.order}`], ...theParams};
		}
		if(params.filter?.Key){
			theParams = {keyText: params.filter.Key, keyOnValuable: CompareWithTextOperators.Contains,   ...theParams};
		}
		if(params.filter?.GlobalID){
			theParams = {globalIDExactValue: params.filter.GlobalID,   ...theParams};
		}
		console.log(theParams);
		const result = await api.v1ProtectedFilePatternsGet(theParams);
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
	create: async <RecordType extends RaRecord = any>(resource: string, params: CreateParams) => {
		var persistParams: FilePatternProtectedParam = {
			globalID: null,
			downloadMode: params.data.downloadMode as UploadedFileDownloadMode,
			entityType: params.data.entityType,
			propertyName: params.data.propertyName,
			extensions: params.data.extensions,
			maxLength: params.data.maxLength,
			authorizationExpression: params.data.authorizationExpression,
		};
		var persisted = await api.v1ProtectedFilePatternsPost({ filePatternProtectedParam: persistParams })
		return {
			data: {
				id: persisted.globalID,
				...persisted
			} as RecordType,
		};
	},
	update: async <RecordType extends RaRecord = any>(resource: string, params: UpdateParams) => {
		var persistParams: FilePatternProtectedParam = {
			globalID: String(params.id),
			downloadMode: params.data.downloadMode as UploadedFileDownloadMode,
			entityType: params.data.entityType,
			propertyName: params.data.propertyName,
			extensions: params.data.extensions,
			maxLength: params.data.maxLength,
			authorizationExpression: params.data.authorizationExpression,
		};
		var persisted = await api.v1ProtectedFilePatternsPost({ filePatternProtectedParam: persistParams })
		return {
			data: {
				id: persisted.globalID,
				...persisted
			} as RecordType,
		};
	},
	updateMany: async () => ({ data: [] }),
	delete: async <RecordType extends RaRecord = any>(resource: string, { id, previousData }: DeleteParams<RecordType>) => {
		const result = await api.v1ProtectedFilePatternsGlobalIdDelete({ globalId: String(id) });

		return {
			data: {
				id: result.globalID,
				...result,
			} as RecordType,
		};
	},
	deleteMany: async <RecordType extends RaRecord = any>(resource: string, { ids }: DeleteManyParams<RecordType>) => {
		try {
			console.trace("deleteMany called", ids);
			console.log(`Checking if delete is allowed: ${ids} for resource ${resource}`);

			if (deleting) {
				console.log(`Delete is NOT allowed: ${ids} for resource ${resource}`);
				return { data: ids };
			}
			console.log(`Delete started: ${ids} for resource ${resource}`);

			deleting = true;
			var result = await api.v1ProtectedFilePatternsDelete({
				ids: ids.map(String),
			});

			console.log(`Delete ${ids} finished: server response: ${result} for resource ${resource}`);
			deleting = false;
			return { data: ids };
		}
		catch (e) {
			console.log("delete failed", e);
			throw e;
		}
	},
};
