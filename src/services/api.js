import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
});

// ✅ Attach token to every request
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// ✅ Employee APIs
export const getEmployees = () => API.get("/api/employees");
export const addEmployee = (data) => API.post("/api/employees", data);

export default API;
