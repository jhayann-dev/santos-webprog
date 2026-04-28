import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Box, Typography } from '@mui/material';

const columns = [
  { field: 'id', headerName: 'ID', width: 70 },
  { field: 'firstName', headerName: 'First name', width: 130 },
  { field: 'lastName', headerName: 'Last name', width: 130 },
  { field: 'email', headerName: 'Email', width: 200 },
  { field: 'age', headerName: 'Age', type: 'number', width: 80 },
];

const rows = [
  { id: 1, lastName: 'Smith', firstName: 'John', email: 'john.smith@example.com', age: 35 },
  { id: 2, lastName: 'Doe', firstName: 'Jane', email: 'jane.doe@example.com', age: 42 },
  { id: 3, lastName: 'Black', firstName: 'Jack', email: 'jack.black@example.com', age: 29 },
];

export default function UsersPage() {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>Users</Typography>
      <Box sx={{ height: 400, width: '100%' }}>
        <DataGrid
          rows={rows}
          columns={columns}
          pageSizeOptions={[5]}
          checkboxSelection
          disableRowSelectionOnClick
        />
      </Box>
    </Box>
  );
}