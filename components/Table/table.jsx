import { DataGrid } from '@mui/x-data-grid';
import Paper from '@mui/material/Paper';


const paginationModel = { page: 0, pageSize: 5 };

export default function DataTable({height = '400',width = '100%',borderColor=null,rows,columns}) {
  return (
    <Paper sx={{ height: height, width: width }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{ pagination: { paginationModel } }}
        pageSizeOptions={[5, 10]}
        checkboxSelection
        sx={{ border: 1, borderColor:'black' }}
      />
    </Paper>
  );
}

