import API from "./api.js";

export const registerUser = (data) => API.post("/users/register", data);
export const loginUser = (data) => API.post("/users/login", data);
export const getUser = (userId, token) =>
  API.get(`/users/${userId}`, { headers: { Authorization: `Bearer ${token}` } });
export const updateUser = (userId, data, token) =>
  API.put(`/users/${userId}`, data, { headers: { Authorization: `Bearer ${token}` } });
export const addQuizAttempt = (userId, data, token) =>
  API.post(`/users/${userId}/quiz`, data, { headers: { Authorization: `Bearer ${token}` } });
