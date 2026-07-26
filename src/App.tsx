import { Admin, ListGuesser, Resource } from "react-admin";
import { Layout } from "./Layout";
import { dataProvider } from './DataProvider'
import { authProvider } from './AuthProvider'
import { FilePatternList } from './FilePatterns/FilePatternsList'

export const App = () =>
	<Admin
		layout={Layout}
		authProvider={authProvider}
		dataProvider={dataProvider}
	>
		<Resource name="patterns" list={FilePatternList} />
	</Admin>;
