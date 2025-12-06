import { useState, useEffect } from 'react';
import { Box, Grid, Card, CardContent, Typography, TextField, Button, CircularProgress, Alert, MenuItem } from '@mui/material';
import { getCategorias, createProducto } from '../../services/productos.service.js';

export default function RegistrarProducto() {
  const [titulo, setTitulo] = useState('');
  const [precio, setPrecio] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [categoriaId, setCategoriaId] = useState('');
  const [imagen, setImagen] = useState('');
  
  const [errores, setErrores] = useState({});
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [exitoso, setExitoso] = useState(false);
  const [mensajeError, setMensajeError] = useState('');

  useEffect(() => {
    traerCategorias();
  }, []);

  const traerCategorias = async () => {
    try {
      const cats = await getCategorias();
      setCategorias(cats);
      console.log('categorias disponibles:', cats);
    } catch (err) {
      console.log('error al traer categorias', err);
    }
  };

  const validar = () => {
    const nuevosErrores = {};

    
    if (titulo == '') {
      nuevosErrores.titulo = 'tienes que poner un titulo';
    } else if (titulo.length < 3) {
      nuevosErrores.titulo = 'el titulo tiene que tener minimo 3 letras';
    }

    
    if (precio == '') {
      nuevosErrores.precio = 'el precio es obligatorio';
    } else if (precio <= 0) {
      nuevosErrores.precio = 'el precio tiene que ser mayor a 0';
    }

    
    if (descripcion == '') {
      nuevosErrores.descripcion = 'necesitas poner una descripcion';
    } else if (descripcion.length < 10) {
      nuevosErrores.descripcion = 'la descripcion debe tener minimo 10 caracteres';
    }

    
    if (categoriaId == '') {
      nuevosErrores.categoriaId = 'selecciona una categoria';
    }

    
    if (imagen == '') {
      nuevosErrores.imagen = 'tienes que poner la url de la imagen';
    } else {
      try {
        new URL(imagen);
      } catch (e) {
        nuevosErrores.imagen = 'la url no es valida';
      }
    }

    setErrores(nuevosErrores);
    
    if (Object.keys(nuevosErrores).length == 0) {
      return true;
    } else {
      return false;
    }
  };

  const guardarProducto = async (e) => {
    e.preventDefault();
    setExitoso(false);
    setMensajeError('');

    if (!validar()) {
      return;
    }

    setCargando(true);

    try {
      const nuevoProducto = {
        title: titulo,
        price: parseFloat(precio),
        description: descripcion,
        categoryId: parseInt(categoriaId),
        images: [imagen]
      };
      
      console.log('enviando producto:', nuevoProducto);

      await createProducto(nuevoProducto);
      
      setExitoso(true);
      
      
      setTitulo('');
      setPrecio('');
      setDescripcion('');
      setCategoriaId('');
      setImagen('');
      
      setTimeout(() => {
        setExitoso(false);
      }, 4000);
      
    } catch (error) {
      setMensajeError('hubo un error al crear el producto');
      console.log('error completo:', error);
      console.log('respuesta del error:', error.response?.data);
    } finally {
      setCargando(false);
    }
  };

  return (
    <Box sx={{ p: 3, bgcolor: "#ada9a9ff", minHeight: '100vh' }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 3 }}>
        <strong>Registrar Producto</strong>
      </Typography>

      {exitoso && (
        <Alert severity="success" sx={{ mb: 3, maxWidth: 600, mx: 'auto' }}>
          Producto creado correctamente!
        </Alert>
      )}

      {mensajeError && (
        <Alert severity="error" sx={{ mb: 3, maxWidth: 600, mx: 'auto' }}>
          {mensajeError}
        </Alert>
      )}

      <Card sx={{ maxWidth: 600, mx: 'auto', p: 3 }}>
        <CardContent>
          <Box component="form" onSubmit={guardarProducto}>
            <TextField
              fullWidth
              label="Titulo"
              value={titulo}
              onChange={(e) => {
                setTitulo(e.target.value);
                if (errores.titulo) {
                  setErrores({...errores, titulo: ''});
                }
              }}
              error={!!errores.titulo}
              helperText={errores.titulo}
              sx={{ mb: 2 }}
              disabled={cargando}
            />

            <TextField
              fullWidth
              label="Precio"
              type="number"
              value={precio}
              onChange={(e) => {
                setPrecio(e.target.value);
                if (errores.precio) {
                  setErrores({...errores, precio: ''});
                }
              }}
              error={!!errores.precio}
              helperText={errores.precio}
              sx={{ mb: 2 }}
              disabled={cargando}
            />

            <TextField
              fullWidth
              label="Descripcion"
              multiline
              rows={4}
              value={descripcion}
              onChange={(e) => {
                setDescripcion(e.target.value);
                if (errores.descripcion) {
                  setErrores({...errores, descripcion: ''});
                }
              }}
              error={!!errores.descripcion}
              helperText={errores.descripcion}
              sx={{ mb: 2 }}
              disabled={cargando}
            />

            <TextField
              fullWidth
              select
              label="Categoria"
              value={categoriaId}
              onChange={(e) => {
                setCategoriaId(e.target.value);
                if (errores.categoriaId) {
                  setErrores({...errores, categoriaId: ''});
                }
              }}
              error={!!errores.categoriaId}
              helperText={errores.categoriaId}
              sx={{ mb: 2 }}
              disabled={cargando}
            >
              {categorias.map((cat) => (
                <MenuItem key={cat.id} value={cat.id}>
                  {cat.name}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              fullWidth
              label="URL de la imagen"
              value={imagen}
              onChange={(e) => {
                setImagen(e.target.value);
                if (errores.imagen) {
                  setErrores({...errores, imagen: ''});
                }
              }}
              error={!!errores.imagen}
              helperText={errores.imagen || "pon el link de la imagen"}
              sx={{ mb: 3 }}
              disabled={cargando}
              placeholder="https://ejemplo.com/imagen.jpg"
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              size="large"
              disabled={cargando}
              sx={{ 
                backgroundColor: 'black', 
                '&:hover': { backgroundColor: '#333' } 
              }}
            >
              {cargando ? <CircularProgress size={24} color="inherit" /> : 'Guardar Producto'}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

