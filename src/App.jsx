import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import { Box, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { Inventory, Category, Person, ShoppingCart, AddBox } from '@mui/icons-material';
import Home from './pages/home/home';
import Productos from './pages/producto/producto';
import Categorias from './pages/categorias/categorias';
import Usuarios from './pages/usuario/usuario';
import RegistrarProducto from './pages/registrar_productos/registrar_productos';

const drawerWidth = 250;

function App() {
  const [open, setOpen] = useState(true);

  return (
    <BrowserRouter>
      <Box sx={{ display: "flex" }}>
        <AppBar position='fixed' sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, backgroundColor:"black" }}>
          <Toolbar>
            <MenuIcon
              onClick={() => setOpen(!open)}
              sx={{ cursor: 'pointer', mr: 2 }}
            />
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              Tienda
            </Typography>
          </Toolbar>
        </AppBar>

        <Drawer
          variant="persistent"
          open={open}
          anchor="left"
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: drawerWidth,
              boxSizing: 'border-box',
              backgroundColor:"black",
              color:"white"
            },
          }}
        >
          <Toolbar />
          <List >
            <ListItem disablePadding>
              <Link to={"/"} style={{ width: '100%', textDecoration: 'none' }}>
                <ListItemButton sx={{ color: "white" }}>
                  <ListItemIcon sx={{color:"white"}}>
                    <ShoppingCart />
                  </ListItemIcon>
                  <ListItemText primary="Home" />
                </ListItemButton>
              </Link>
            </ListItem>
            <ListItem disablePadding>
              <Link to={"/productos"} style={{ width: '100%', textDecoration: 'none' }}>
                <ListItemButton sx={{ color: "white" }}>
                  <ListItemIcon sx={{ color: "white" }}>
                    <Inventory />
                  </ListItemIcon>
                  <ListItemText primary="Productos" />
                </ListItemButton>
              </Link>
            </ListItem>
            <ListItem disablePadding>
              <Link to={"/registrar-producto"} style={{ width: '100%', textDecoration: 'none' }}>
                <ListItemButton sx={{ color: "white" }}>
                  <ListItemIcon sx={{ color: "white" }}>
                    <AddBox />
                  </ListItemIcon>
                  <ListItemText primary="Registrar Producto" />
                </ListItemButton>
              </Link>
            </ListItem>
            <ListItem disablePadding>
              <Link to={"/categorias"} style={{ width: '100%', textDecoration: 'none' }}>
                <ListItemButton sx={{ color: "white" }}>
                  <ListItemIcon sx={{ color: "white" }}>
                    <Category />
                  </ListItemIcon>
                  <ListItemText primary="Categorías" />
                </ListItemButton>
              </Link>
            </ListItem>
            <ListItem disablePadding>
              <Link to={"/usuarios"} style={{ width: '100%', textDecoration: 'none' }}>
                <ListItemButton sx={{ color: "white" }}>
                  <ListItemIcon sx={{ color: "white" }}>
                    <Person />
                  </ListItemIcon>
                  <ListItemText primary="Usuarios" />
                </ListItemButton>
              </Link>
            </ListItem>
          </List>
        </Drawer>

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            transition: (theme) => theme.transitions.create('margin', {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.leavingScreen,
            }),
            marginLeft: open ? 0 : `-${drawerWidth}px`,
          }}
        >
          <Toolbar />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/productos' element={<Productos />} />
            <Route path='/registrar-producto' element={<RegistrarProducto />} />
            <Route path='/categorias' element={<Categorias />} />
            <Route path='/usuarios' element={<Usuarios />} />
          </Routes>
        </Box>
      </Box>
    </BrowserRouter>
  );
}

export default App;