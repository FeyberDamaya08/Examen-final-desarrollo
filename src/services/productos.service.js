import axios from 'axios';

export const getProductos = async () => {
  const response = await axios.get('https://api.escuelajs.co/api/v1/products');
  return response.data;
};

export const getCategorias = async () => {
  const response = await axios.get('https://api.escuelajs.co/api/v1/categories');
  return response.data;
};

export const createProducto = async (producto) => {
  const response = await axios.post('https://api.escuelajs.co/api/v1/products', producto);
  return response.data;
};