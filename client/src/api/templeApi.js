import API from "./api";

export const getTemples = () => API.get("/temples");

export const getTemple = (id) => API.get(`/temples/${id}`);

export const createTemple = (data) =>
  API.post("/temples", data);

export const updateTemple = (id, data) =>
  API.put(`/temples/${id}`, data);

export const deleteTemple = (id) =>
  API.delete(`/temples/${id}`);