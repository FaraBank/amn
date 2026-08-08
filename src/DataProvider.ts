import type { DataProvider, RaRecord, GetOneParams, GetOneResult, DeleteParams, DeleteManyParams, CreateParams, UpdateParams } from "react-admin";
import { FilePatternProvider } from './modules/FilePatterns/FilePatternProvider'

export const dataProvider: DataProvider = {
	getList: async (resource, params) => {
		switch(resource){
			case 'FilePattern':
				return FilePatternProvider.getList(params);
			default:
				throw new Error(`Unknown resource: ${resource}`)
		}
	},

	getOne: async <RecordType extends RaRecord = any>(resource: string, params: GetOneParams<RecordType>): Promise<GetOneResult<RecordType>> => {
		switch(resource){
			case 'FilePattern':
				return FilePatternProvider.getOne(params);
			default:
				throw new Error(`Unknown resource: ${resource}`)
		}
	},

	getMany: async () => ({ data: [] }),
	getManyReference: async () => ({ data: [], total: 0 }),
	create: async <RecordType extends RaRecord = any>(resource: string, params: CreateParams) => {
		switch(resource){
			case 'FilePattern':
				return FilePatternProvider.create(params);
			default:
				throw new Error(`Unknown resource: ${resource}`)
		}
	},
	update: async <RecordType extends RaRecord = any>(resource: string, params: UpdateParams) => {
		switch(resource){
			case 'FilePattern':
				return FilePatternProvider.update(params);
			default:
				throw new Error(`Unknown resource: ${resource}`)
		}
	},
	updateMany: async () => ({ data: [] }),
	delete: async <RecordType extends RaRecord = any>(resource: string, params: DeleteParams<RecordType>) => {
		switch(resource){
			case 'FilePattern':
				return FilePatternProvider.delete(params);
			default:
				throw new Error(`Unknown resource: ${resource}`)
		}
	},
	deleteMany: async <RecordType extends RaRecord = any>(resource: string, params: DeleteManyParams<RecordType>) => {
		switch(resource){
			case 'FilePattern':
				return FilePatternProvider.deleteMany(params);
			default:
				throw new Error(`Unknown resource: ${resource}`)
		}
	},
};
