import { Admin, ListGuesser, Resource, ShowGuesser } from "react-admin";
import { Layout } from "./Layout";
import { dataProvider } from "./DataProvider";
import { authProvider } from "./AuthProvider";
import { FilePatternList } from "./FilePatterns/FilePatternsList";
import { FilePatternDetails } from "./FilePatterns/FilePatternDetails";

export const App = () => (
	<Admin authProvider={authProvider} dataProvider={dataProvider} layout={Layout}>
		<Resource name="patterns" list={FilePatternList} show={FilePatternDetails} />
	</Admin>
);
