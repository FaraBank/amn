import { Admin, ListGuesser, Resource, EditGuesser } from "react-admin";
import { Layout } from "./Layout";
import { dataProvider } from "./DataProvider";
import { authProvider } from "./AuthProvider";
import {FilePatternCreate, FilePatternEdit, FilePatternDetails, FilePatternList} from './modules/FilePatterns/FilePattern'
import {FileDetails, FileList} from './modules/Files/File'
import FilePatternIcon from "@mui/icons-material/Book";
import { Dashboard } from './modules/Dashboard';

export const App = () => (
	<Admin authProvider={authProvider} dataProvider={dataProvider} layout={Layout} dashboard={Dashboard}>
		<Resource name="File-Patterns" icon={FilePatternIcon}	list={FilePatternList} 			show={FilePatternDetails} 			edit={FilePatternEdit} 			create={FilePatternCreate} />
		<Resource name="Files" list={ListGuesser}/>
	</Admin>
);
