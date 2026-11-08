"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { authApi } from "../auth.api";
import { useAuthStore } from "@/stores/auth.store";


export function useLogin() {
  const queryClient = useQueryClient();
  const { setUser } = useAuthStore();

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      queryClient.clear();

      setUser(data.user);

    },
    onError: (error) => {
      console.error("Login failed:", error);
    }
  });
}