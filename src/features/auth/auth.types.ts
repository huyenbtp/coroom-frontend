export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
}

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  avatarUrl?: string | null;
  role: "SEEKER" | "LANDLORD" | "ADMIN";
}

export interface User {
  id: string;
  email: string;
  fullName: string;
  phone: string;
  role: "SEEKER" | "LANDLORD" | "ADMIN";
  avatarUrl?: string | null;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}