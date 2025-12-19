import axios from "axios";

const instance = axios.create({
  baseURL: "http://localhost:3001", // backend giả hoặc thật
  headers: {
    "Content-Type": "application/json",
  },
});

// interceptor response (optional, nhưng nên có)
instance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API error:", error);
    return Promise.reject(error);
  }
);

export default instance;
