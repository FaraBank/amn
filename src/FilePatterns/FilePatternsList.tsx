import { DataTable, List, DeleteButton, BulkDeleteButton, EditButton, TextInput } from "react-admin";

const FilePatternFilters = [
    <TextInput source="Key" label="Key" alwaysOn />,
	<TextInput source="GlobalID" label="Global ID" />
];

export const FilePatternList = () => (
	<List filters={FilePatternFilters}>
		<DataTable>
			<DataTable.Col source="globalID" abbr="GID" label="Global ID" />
			<DataTable.Col source="downloadMode" label="Download Mode" />
			<DataTable.Col source="key" />
			<DataTable.Col source="extensions" label="Extensions" />
			<DataTable.Col>
				<EditButton/>
			</DataTable.Col>
			<DataTable.Col>
				<DeleteButton mutationMode="pessimistic" />
			</DataTable.Col>
		</DataTable>
	</List>
);
