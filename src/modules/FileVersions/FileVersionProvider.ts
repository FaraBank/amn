import type { DataProvider, RaRecord, GetOneParams, GetOneResult, DeleteParams, DeleteManyParams, CreateParams, UpdateParams, GetListParams, QueryFunctionContext } from "react-admin";
import { FileVersionProtectedApi, CompareWithTextOperators, UploadedFileDownloadMode, V1ProtectedFileVersionsGetRequest } from "./../../api/gen/pro";
import { remoteConnectionConfig } from './../../RemoteConnectionConfig'

const api = new FileVersionProtectedApi(remoteConnectionConfig);

export const FileVersionProvider = {
	getList: async (params: GetListParams & QueryFunctionContext) => {
		console.log(params);
		var theParams: V1ProtectedFileVersionsGetRequest = {};
		if (params.pagination) {
			theParams = { index: params.pagination?.page, size: params.pagination?.perPage, ...theParams };
		}
		if (params.sort) {
			theParams = { sortOrders: [`${params.sort.field}:${params.sort.order}`], ...theParams };
		}
		console.log(theParams);
		const result = await api.v1ProtectedFileVersionsGet(theParams);
		return {
			data: (result.items?.map((item) => ({ ...item, id: item.globalID })) as unknown as any[]) ?? [],
			total: result.count ?? 0,
		};
	},

	getOne: async <RecordType extends RaRecord = any>(params: GetOneParams<RecordType>): Promise<GetOneResult<RecordType>> => {
		const result = await api.v1ProtectedFileVersionsGlobalIdGet({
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
	},
	update: async <RecordType extends RaRecord = any>(params: UpdateParams) => {
		
	},
	updateMany: async () => ({ data: [] }),
	delete: async <RecordType extends RaRecord = any>({ id, previousData }: DeleteParams<RecordType>) => {
		const result = await api.v1ProtectedFileVersionsGlobalIdDelete({ globalId: String(id) });

		return {
			data: {
				id: result.globalID,
				...result,
			} as RecordType,
		};
	},
	deleteMany: async <RecordType extends RaRecord = any>({ ids }: DeleteManyParams<RecordType>) => {
		var result = await api.v1ProtectedFileVersionsDelete({
			ids: ids.map(String),
		});
		return { data: ids };
	},
};
