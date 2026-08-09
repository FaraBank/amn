import { Edit, SimpleForm, TextInput, FileInput } from 'react-admin';
import { Configuration, FilePatternProtectedApi, FilePatternProtectedParam, UploadedFileDownloadMode } from "../../api/gen/pro";

export const FileForm = () => (
	<SimpleForm>
		<FileInput source="File" label="File" />
		<TextInput source="EntityGlobalID" label="Entity Global ID" />
		<TextInput source="PatternKey" label="Pattern Key" />
	</SimpleForm>
);