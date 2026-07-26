import { DataTable, List } from 'react-admin';

export const FilePatternList = () => (
    <List>
        <DataTable>
            <DataTable.Col source="globalID" abbr='GID' label='Global ID' />
            <DataTable.Col source="downloadMode" label='Download Mode' />
            <DataTable.Col source="key" />
            <DataTable.Col source="extensions" label="Extensions" />
        </DataTable>
    </List>
);