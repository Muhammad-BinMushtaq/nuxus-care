import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // your friend's Flask backend
  withCredentials: true,               // keep cookies/session
});

export default api;
