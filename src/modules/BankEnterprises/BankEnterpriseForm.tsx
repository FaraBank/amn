import { Edit, SimpleForm, TextInput, FileInput, FileField } from 'react-admin';
import { Configuration, BankEnterpriseVersion1ProtectedApi, BankEnterpriseProtectedParam, UploadedFileDownloadMode } from "../../api/gen/pro";

export const BankEnterpriseForm = () => (
	<SimpleForm>
		<TextInput source="name" label="Name" autoComplete="off" />
		<TextInput source="bic" label="BIC" autoComplete="off" />
	</SimpleForm>
);