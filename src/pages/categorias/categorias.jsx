import { useState, useEffect } from 'react';
import { Box, Grid, Card, CardActionArea, CardContent, CardMedia, Typography, CircularProgress, Alert } from '@mui/material';
import { getCategorias } from '../../services/categorias.service.js';
export default function Categorias() {
  const [categorias, setCategorias] = useState([]);
  const [loader, setLoader] = useState(true);

  useEffect(() => {
    traer();
  }, []);

  const traer = async () => {
    setLoader(true);
    const cate = await getCategorias();
    setCategorias(cate);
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
    <Box sx={{ p: 3, bgcolor: '#ada9a9ff', minHeight: '100vh', bgcolor: '#ada9a9ff' }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 3 }}> <strong>Categorías</strong></Typography>
      <Grid container spacing={3}>
        {categorias.map(cate => (
          <Grid item size={{ xs:12, sm:6,md:4}} xs={12} sm={6} md={12} key={cate.id}>
            <Card sx={{ display: 'flex', flexDirection: 'row', height: '250px', width: "100%", backgroundColor: "#e7e7e7ff" }}>
              <CardActionArea sx={{ display: 'flex', flexDirection: 'row' }}>
                <CardMedia
                  component="img"
                  sx={{ width: '50%', objectFit: 'cover' }}
                  image={cate.image}
                  alt={cate.name}
                />
                <CardContent sx={{ flex: 1, display: 'flex', alignItems: 'center' }} >
                  <Typography variant="h3">{cate.name}</Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

