import { Admin, ListGuesser, Resource } from "react-admin";
import { Layout } from "./Layout";
import { dataProvider } from './DataProvider'
import { authProvider } from './AuthProvider'

export const App = () =>
	<Admin
		layout={Layout}
		authProvider={authProvider}
		dataProvider={dataProvider}
	>
		<Resource name="file-patterns" list={ListGuesser} />
	</Admin>;
