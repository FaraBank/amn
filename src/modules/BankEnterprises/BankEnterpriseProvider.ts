import type { DataProvider, RaRecord, GetOneParams, GetOneResult, DeleteParams, DeleteManyParams, CreateParams, UpdateParams, GetListParams, QueryFunctionContext } from "react-admin";
import { CompareWithTextOperators, Configuration, BankEnterpriseVersion1ProtectedApi, BankEnterpriseProtectedParam, UploadedFileDownloadMode, ListBankEnterprisesRequest } from "../../api/gen/pro";
import { remoteConnectionConfig } from '../../RemoteConnectionConfig'

const api = new BankEnterpriseVersion1ProtectedApi(remoteConnectionConfig);

export const BankEnterpriseProvider = {
	getList: async (params: GetListParams & QueryFunctionContext) => {
		console.log(params);
		var theParams: ListBankEnterprisesRequest = {};
		if (params.pagination) {
			theParams = { index: params.pagination?.page, size: params.pagination?.perPage, ...theParams };
		}
		if (params.sort) {
			theParams = { sortOrders: [`${params.sort.field}:${params.sort.order}`], ...theParams };
		}
		if (params.filter?.GlobalID) {
			theParams = { globalIDExactValue: params.filter.GlobalID, ...theParams };
		}
		if (params.filter?.Name) {
			theParams = { nameText: params.filter.Name, ...theParams };
		}
		if (params.filter?.BIC) {
			theParams = { bICText: params.filter.BIC, ...theParams };
		}
		const result = await api.listBankEnterprises(theParams);
		return {
			data: (result.items?.map((item) => ({ ...item, id: item.globalID })) as unknown as any[]) ?? [],
			total: result.count ?? 0,
		};
	},

	getOne: async <RecordType extends RaRecord = any>(params: GetOneParams<RecordType>): Promise<GetOneResult<RecordType>> => {
		const result = await api.getBankEnterpriseByGlobalId({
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
		var persistParams: BankEnterpriseProtectedParam = {
			globalID: null,
			name: params.data.name,
			bic: params.data.bic,
		};
		var persisted = await api.persistBankEnterprise({ bankEnterpriseProtectedParam: persistParams })
		return {
			data: {
				id: persisted.globalID,
				...persisted
			} as RecordType,
		};
	},
	update: async <RecordType extends RaRecord = any>(params: UpdateParams) => {
		var persistParams: BankEnterpriseProtectedParam = {
			globalID: String(params.id),
			name: params.data.name,
			bic: params.data.bic,
		};
		var persisted = await api.persistBankEnterprise({ bankEnterpriseProtectedParam: persistParams })
		return {
			data: {
				id: persisted.globalID,
				...persisted
			} as RecordType,
		};
	},
	updateMany: async () => ({ data: [] }),
	delete: async <RecordType extends RaRecord = any>({ id, previousData }: DeleteParams<RecordType>) => {
		const result = await api.deleteBankEnterpriseByGlobalId({ globalId: String(id) });

		return {
			data: {
				id: result.globalID,
				...result,
			} as RecordType,
		};
	},
	deleteMany: async <RecordType extends RaRecord = any>({ ids }: DeleteManyParams<RecordType>) => {
		var result = await api.deleteBankEnterprises({
			ids: ids.map(String),
		});
		return { data: ids };
	},
};
