
import axios from 'axios';


const API = axios.create({
  baseURL: "http://localhost:8080/api/v1"
});

API.interceptors.request.use((req) => {
  const data = JSON.parse(localStorage.getItem("todoapp"));
  
  if (data?.token) {
    req.headers.Authorization = `Bearer ${data.token}`;
  }

  return req;
  
});
export default API;