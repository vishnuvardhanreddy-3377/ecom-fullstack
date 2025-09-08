import axios from 'axios';
const API = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api' });

export function setAuthToken(token){
  if(token) API.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  else delete API.defaults.headers.common['Authorization'];
}

export async function signup(name, email, password){
  const res = await API.post('/auth/signup', {name, email, password});
  return res.data;
}

export async function login(email, password){
  const res = await API.post('/auth/login', {email, password});
  return res.data;
}

export async function getItems(params = {}){
  const res = await API.get('/items', { params });
  return res.data.items;
}

export async function addToCart(item_id, qty=1){
  const res = await API.post('/cart/add', { item_id, qty });
  return res.data;
}

export async function getCart(){
  const res = await API.get('/cart');
  return res.data.items;
}

export async function removeFromCart(cart_item_id){
  const res = await API.post('/cart/remove', { cart_item_id });
  return res.data;
}
