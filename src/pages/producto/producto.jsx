import { useState, useEffect } from 'react';
import { Box, Grid, Card, CardActionArea, CardContent, CardMedia, Typography, CircularProgress, Alert} from '@mui/material';
import { getProductos } from '../../services/productos.service.js'; 

export default function Productos() {
  const [productos, setProductos] = useState([]);
  const [loader, setLoader] = useState(true);

  useEffect(() => {
    traer();
  }, []);

  const traer = async () => {
    setLoader(true);
    const prod = await getProductos();
    setProductos(prod);
    setLoader(false);
  }

  if (loader) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3,  bgcolor: "#ada9a9ff", minHeight: '100vh' }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 3 }}><strong>Productos</strong></Typography>
      <Grid container spacing={2}>
        {productos.map(res => (
          <Grid size={4}key={res.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardActionArea sx={{ flexGrow: 1 }}>
                <CardMedia
                  component="img"
                  height="140"
                  image={res.images[0]}
                  alt={res.title}
                  sx={{ objectFit: 'cover' }}
                />
                <CardContent sx={{backgroundColor:"#e7e7e7ff"}}>
                  <Typography variant="h6" component="div" gutterBottom>
                    {res.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    {res.description.length > 100 ? res.description.substring(0, 100) + '...' : res.description}
                  </Typography>
                  <Typography variant="h6" color="black">
                    ${res.price}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}