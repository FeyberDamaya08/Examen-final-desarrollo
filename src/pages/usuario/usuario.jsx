import { useState, useEffect } from 'react';
import { Box, Grid, Card, CardActionArea, CardContent, CardMedia, Typography, CircularProgress, Alert} from '@mui/material';
import { getUsuarios } from '../../services/user.service';

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [loader, setLoader] = useState(true);

  useEffect(() => {
    traer();
  }, []);

  const traer = async () => {
    setLoader(true);
    const users = await getUsuarios();
    setUsuarios(users);
    setLoader(false);
  }

  if (loader) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: "50vh" }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3,  bgcolor: '#ada9a9ff', minHeight:"100vh" }}>
      <Typography variant="h4" gutterBottom><strong>Usuarios</strong></Typography>
      <Grid container spacing={3}>
        {usuarios.map(user => (
          <Grid item xs={12} sm={6} md={4}key={user.id}>
            <Card sx={{ width: '100%' }}>
  <CardMedia
    component="img"
    sx={{ height: 200, objectFit: "cover" }}
    image={user.avatar}
    alt={user.name}
  />

  <CardContent>
    <Typography variant="h6" fontWeight="bold">
      {user.name}
    </Typography>

    <Typography variant="body2" color="text.secondary">
      {user.email}
    </Typography>

    <Typography variant="body2" sx={{ fontWeight: "bold" }}>
      Rol: <span style={{ fontWeight: 500 }}>{user.role}</span>
    </Typography>
  </CardContent>
</Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}