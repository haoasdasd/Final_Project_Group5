import axiosClient from "./axios";

// 1. Định nghĩa interface User rõ ràng
export interface User {
  id: string;
  email: string;
  role: "admin" | "user";
}

// 2. Sử dụng User bên trong AuthResponse
export interface AuthResponse {
  token: string;
  user: User; 
}

export const authApi = {

getUsers() {
    return axiosClient.get<User[]>("/api/users"); 
  },

  register(email: string, password: string) {
    return axiosClient.post<AuthResponse>("/api/register", {
      email,
      password,
    });
  },

  login(email: string, password: string) {
    return axiosClient.post<AuthResponse>("/api/login", {
      email,
      password,
    });
  },

  updateRole(userId: string, role: "user" | "admin") {
    return axiosClient.put(`/api/users/${userId}/role`, { role });
  },
};