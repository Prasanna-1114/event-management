import axios from "axios";

const API = "http://localhost:4001/api/packages";

export const getPackages = () => axios.get(API);
export const getPackageType = (id) => axios.get(`${API}/type/${id}`);
export const getPackageTypes = (slug) => axios.get(`${API}/${slug}`);

export const createPackage = (data) => axios.post(API, data);
export const createPackageType = (data) =>
  axios.post(`${API}/type`, data);

export const updatePackage = (id, data) =>
  axios.put(`${API}/${id}`, data);

export const deletePackage = (id) =>
  axios.delete(`${API}/${id}`);

export const updatePackageType = (id, data) =>
  axios.put(`${API}/type/${id}`, data);

export const deletePackageType = (id) =>
  axios.delete(`${API}/type/${id}`);
