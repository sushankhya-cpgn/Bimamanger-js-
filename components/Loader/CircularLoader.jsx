import { Box, CircularProgress } from "@mui/material";


export default function CircularLoader(){
    return (
        <Box sx={{ display: 'flex' }}>
          <CircularProgress sx={{height:"400px"}} />
        </Box>
      );
}