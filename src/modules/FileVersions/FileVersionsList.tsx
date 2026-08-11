import { DataTable, List, DeleteButton, BulkDeleteButton, FunctionField, TextInput } from "react-admin";
import { Link } from 'react-router-dom';
import { BulkDeleteButtonX } from '../../shared/BulkDeleteButtonX'
import { FileVersionProvider } from './FileVersionProvider'
import { remoteConnectionConfig } from './../../RemoteConnectionConfig'
import { FileVersionProtectedControllerXApi } from "../../api/gen/pro";

const api = new FileVersionProtectedControllerXApi(remoteConnectionConfig);

const FileVersionFilters = [
	<TextInput source="GlobalID" label="Global ID" />,
	<TextInput source="fileExactValue" label="File Global ID" />,
];

const DownloadField = <FunctionField
	label="Version"
	render={(record) => (
		<a
			href="#"
			onClick={async (e) => {
				e.preventDefault();
				const response = await api.v1ProtectedFileVersionsXKeyUrlGet({ key: record.id });

				window.open(response, "_blank");
			}}
		>
			Download
		</a>
	)}
/>

export const FileVersionList = () => (
	<List filters={FileVersionFilters}>
		<DataTable bulkActionButtons={<BulkDeleteButtonX api={FileVersionProvider} />}>
			<DataTable.Col source="globalID" label="Global ID" />
			<DataTable.Col source="extension" label="Extension" />
			<DataTable.Col source="mimeType" label="MimeType" />
			<DataTable.NumberCol source="bytesCount" label="Bytes Count" />
			<DataTable.Col source="fileGlobalID" label="File Global ID" />
			<FunctionField
				label="Version"
				render={(record) => (
					<a
						href="#"
						onClick={async (e) => {
							e.preventDefault();
							const response = await api.v1ProtectedFileVersionsXKeyUrlGet({ key: record.id });

							window.open(response, "_blank");
						}}
					>
						Download
					</a>
				)}
			/>
		</DataTable>
	</List>
);