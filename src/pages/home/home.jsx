
import { Box, Typography } from '@mui/material';

export default function Home() {
  return (
    <Box sx={{ p: 3 ,  bgcolor: '#ada9a9ff',  minHeight: '100vh'}}>
      <Typography variant="h3" gutterBottom>
        <strong>Bienvenido a la Tienda</strong>
      </Typography>
      <Typography variant="body">
        Feyber Danilo Amaya Sanchez 192473
      </Typography>
      
    </Box>
  );
}