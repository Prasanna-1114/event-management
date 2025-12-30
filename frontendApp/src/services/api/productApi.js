import axios from "axios";

const BASE_URL = "http://localhost:4000/api/products";
const API_BASE = "http://localhost:4000/api/products";

export const fetchProducts = async () => {
  const res = await axios.get(`${API_BASE}`);
  return res.data;
};
export const fetchProductById = async (id) => {
  const res = await axios.get(`${API_BASE}/${id}`);
  return res.data;
};

export const createProduct = async (productData, token) => {
  const res = await axios.post(`${API_BASE}`, productData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

export const updateProduct = async (id, productData, token) => {
  const res = await axios.put(`${API_BASE}/${id}`, productData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

export const deleteProduct = async (id, token) => {
  const res = await axios.delete(`${API_BASE}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};  