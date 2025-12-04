import axios from "axios";

export const API = "http://localhost:4000/tasks";

export const getTasks = () => axios.get(API);
export const createTask = (title) => axios.post(API, { title });
export const updateTask = (id, data) => axios.put(`${API}/${id}`, data);
export const deleteTask = (id) => axios.delete(`${API}/${id}`);
