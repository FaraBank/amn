import { Create } from 'react-admin';
import { FileForm } from "./FileForm";

export const FileUpload = () => (
	<Create mutationMode='pessimistic'>
		<FileForm/>
	</Create>
);