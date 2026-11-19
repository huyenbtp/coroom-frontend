import axios from "axios";
import { ApiError } from "./api-error";
import { useAuthStore } from "@/stores/auth.store";

const baseURL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

const axiosInstance = axios.create({
  baseURL,
  timeout: 10000,
  withCredentials: true,
});

const NO_REFRESH_PATHS = ["/auth/login", "/auth/register", "/auth/refresh", "/auth/logout"];

let isRefreshing = false;
let queue: any[] = [];

const processQueue = () => {
  queue.forEach((cb) => cb());
  queue = [];
};

/**
 * Request interceptor
 * - KHÔNG cần gắn Authorization
 * - Cookie tự gửi
 */
axiosInstance.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * Response interceptor
 * - Handle lỗi chung
 */
axiosInstance.interceptors.response.use(
  (response) => response.data, // chỉ trả data

  async (error) => {
    const status = error.response?.status;

    const message =
      error.response?.data?.message || error.message || "API Error";


    // Token hết hạn / không hợp lệ
    const originalRequest = error.config;
    const url = originalRequest?.url ?? "";

    const canRefresh =
      status === 401 &&
      !!originalRequest &&
      !originalRequest._retry &&
      !NO_REFRESH_PATHS.some((p) => url.includes(p));

    // If 401 Unauthorized and we haven't retried yet
    if (canRefresh) {

      originalRequest._retry = true;

      if (isRefreshing) {
        return new Promise((resolve) => {
          queue.push(() => resolve(axiosInstance(originalRequest)));
        });
      }

      isRefreshing = true;

      try {
        await axiosInstance.post(
          baseURL + "/auth/refresh"
        );

        processQueue();
        return axiosInstance(originalRequest);
      } catch (err) {
        useAuthStore.getState().clearUser();

        return Promise.reject(new ApiError(message, error.response?.status));
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(new ApiError(message, error.response?.status));
  }
);

export default axiosInstance;