import type { DataProvider, RaRecord, GetOneParams, GetOneResult, DeleteParams, DeleteManyParams, CreateParams, UpdateParams, GetListParams, QueryFunctionContext } from "react-admin";
import { CompareWithTextOperators, Configuration, FileProtectedApi, UploadedFileDownloadMode } from "../../api/gen/pro";
import { remoteConnectionConfig } from '../../RemoteConnectionConfig'
import { Update } from "vite/types/hmrPayload.js";

const api = new FileProtectedApi(remoteConnectionConfig);

export const FileProvider = {
	getList: async (params: GetListParams & QueryFunctionContext) => {
		console.log(params);
		var theParams: V1ProtectedFilesGetRequest = {};
		if (params.pagination) {
			theParams = { index: params.pagination?.page, size: params.pagination?.perPage, ...theParams };
		}
		if (params.sort) {
			theParams = { sortOrders: [`${params.sort.field}:${params.sort.order}`], ...theParams };
		}
		if (params.filter?.Key) {
			theParams = { keyText: params.filter.Key, keyOnValuable: CompareWithTextOperators.Contains, ...theParams };
		}
		if (params.filter?.GlobalID) {
			theParams = { globalIDExactValue: params.filter.GlobalID, ...theParams };
		}
		console.log(theParams);
		const result = await api.v1ProtectedFilesGet(theParams);
		return {
			data: (result.items?.map((item) => ({ ...item, id: item.globalID })) as unknown as any[]) ?? [],
			total: result.count ?? 0,
		};
	},

	getOne: async <RecordType extends RaRecord = any>(params: GetOneParams<RecordType>): Promise<GetOneResult<RecordType>> => {
		const result = await api.v1ProtectedFilesGlobalIdGet({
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
	create: async <RecordType extends RaRecord = any>(params: CreateParams) => {
		var persistParams: FileProtectedParam = {
			globalID: null,
			downloadMode: params.data.downloadMode as UploadedFileDownloadMode,
			entityType: params.data.entityType,
			propertyName: params.data.propertyName,
			extensions: params.data.extensions,
			maxLength: params.data.maxLength,
			authorizationExpression: params.data.authorizationExpression,
		};
		var persisted = await api.v1ProtectedFilesPost({ fileProtectedParam: persistParams })
		return {
			data: {
				id: persisted.globalID,
				...persisted
			} as RecordType,
		};
	},
	update: async <RecordType extends RaRecord = any>(params: UpdateParams) => {
		var persistParams: FileProtectedParam = {
			globalID: String(params.id),
			downloadMode: params.data.downloadMode as UploadedFileDownloadMode,
			entityType: params.data.entityType,
			propertyName: params.data.propertyName,
			extensions: params.data.extensions,
			maxLength: params.data.maxLength,
			authorizationExpression: params.data.authorizationExpression,
		};
		var persisted = await api.v1ProtectedFilesPost({ fileProtectedParam: persistParams })
		return {
			data: {
				id: persisted.globalID,
				...persisted
			} as RecordType,
		};
	},
	updateMany: async () => ({ data: [] }),
	delete: async <RecordType extends RaRecord = any>({ id, previousData }: DeleteParams<RecordType>) => {
		const result = await api.v1ProtectedFilesGlobalIdDelete({ globalId: String(id) });

		return {
			data: {
				id: result.globalID,
				...result,
			} as RecordType,
		};
	},
	deleteMany: async <RecordType extends RaRecord = any>({ ids }: DeleteManyParams<RecordType>) => {
		var result = await api.v1ProtectedFilesDelete({
			ids: ids.map(String),
		});
		return { data: ids };
	},
};
