import { Admin, ListGuesser, Resource, EditGuesser } from "react-admin";
import { Layout } from "./Layout";
import { dataProvider } from "./DataProvider";
import { authProvider } from "./AuthProvider";
import { FilePatternList } from "./FilePatterns/FilePatternsList";
import { FilePatternDetails } from "./FilePatterns/FilePatternDetails";
import { FilePatternEdit } from "./FilePatterns/FilePatternEdit";
import { FilePatternCreate } from "./FilePatterns/FilePatternCreate";
import FilePatternIcon from "@mui/icons-material/Book";

export const App = () => (
	<Admin authProvider={authProvider} dataProvider={dataProvider} layout={Layout}>
		<Resource 
			name="File-Patterns" 
			icon={FilePatternIcon}
			list={FilePatternList} 
			show={FilePatternDetails} 
			edit={FilePatternEdit} 
			create={FilePatternCreate} />
	</Admin>
);
