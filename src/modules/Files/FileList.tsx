import { version } from "react";
import { useRecordContext, ExpandRowButton, Datagrid, TextField, SingleFieldList, DateField, ArrayField, ChipField, DataTable, List, DeleteButton, BulkDeleteButton, EditButton, TextInput } from "react-admin";

const FileFilters = [
	<TextInput source="Key" label="Key" alwaysOn />,
	<TextInput source="GlobalID" label="Global ID" />
];

export const FileList = () => (
	<List>
		<DataTable>
			<DataTable.Col source="globalID" label="Global ID" />
			<DataTable.Col source="theFileVersionGlobalID" label="Current Version" />
			<DataTable.Col source="patternKey" label="Pattern Key" />
			<DataTable.Col source="entityGlobalID" label="Entity" />
			<DataTable.Col source="ownerGlobalID" label="Owner" />
			<DataTable.Col source="uploaderID" label="Uploader" />
			<DataTable.Col source="versions">
				<ArrayField source="versions">
					<SingleFieldList>
						<ChipField source="id" />
					</SingleFieldList>
				</ArrayField>
			</DataTable.Col>
			<DataTable.Col>
				<DeleteButton mutationMode="pessimistic" />
			</DataTable.Col>
		</DataTable>
	</List>
);
