import axios from "@/lib/api/axios";
import { LoginResponse, User, VerifyEmailRequest } from "./auth.types";
import { RegisterPayload } from "./schemas/register.schema";
import { LoginPayload } from "./schemas/login.schema";


export const authApi = {
  login: async (payload: LoginPayload): Promise<LoginResponse> => {
    return axios.post("/auth/login", payload);
  },
  
  register: async (payload: RegisterPayload): Promise<User> => {
    return axios.post("/auth/register", payload);
  },

  verifyEmail: async (payload: VerifyEmailRequest) => {
    return axios.post("/auth/verify-email", payload);
  },

  logout: () => axios.post("/auth/logout"),

  me: async (): Promise<User> => {
    return axios.get("/users/me");
  },
};