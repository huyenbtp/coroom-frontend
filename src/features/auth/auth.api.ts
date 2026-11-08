import axios from "@/lib/api/axios";
import { LoginRequest, LoginResponse, User } from "./auth.types";


export const authApi = {
  login: async (payload: LoginRequest): Promise<LoginResponse> => {
    return axios.post("/auth/login", payload);
  },
  
  logout: () => axios.post("/auth/logout"),

  me: async (): Promise<User> => {
    return axios.get("/users/me");
  },
};