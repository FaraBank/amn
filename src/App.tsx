import { Admin, ListGuesser, Resource, ShowGuesser } from "react-admin";
import { Layout } from "./Layout";
import { dataProvider } from "./DataProvider";
import { authProvider } from "./AuthProvider";
import { FilePatternList } from "./FilePatterns/FilePatternsList";
import { FilePatternDetails } from "./FilePatterns/FilePatternDetails";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient({
	defaultOptions: {
		mutations: {
			retry: false,
		},
	},
});

export const App = () => (
	<Admin authProvider={authProvider} dataProvider={dataProvider} layout={Layout} queryClient={queryClient}>
		<Resource name="patterns" list={FilePatternList} show={FilePatternDetails} />
	</Admin>
);
