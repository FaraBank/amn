import { DataTable, List, DeleteButton, BulkDeleteButton, FunctionField, TextInput } from "react-admin";
import { Link } from 'react-router-dom';


const FileVersionFilters = [
	<TextInput source="Key" label="Key" alwaysOn />,
	<TextInput source="GlobalID" label="Global ID" />
];

export const FileVersionList = () => (
	<List>
		<DataTable>
			<DataTable.Col source="globalID" label="Global ID" />
			<DataTable.Col source="extension" label="Extension" />
			<DataTable.Col source="mimeType" label="MimeType" />
			<DataTable.NumberCol source="bytesCount" label="Bytes Count" />
			<DataTable.Col source="fileGlobalID" label="File Global ID" />
			<FunctionField
				label="Version"
				render={(record) => (
					<a href={`http://localhost:10000/v1/Protected/FileVersionsX/${record.id}`}>
						Download
					</a>
				)}
			/>
		</DataTable>
	</List>
);