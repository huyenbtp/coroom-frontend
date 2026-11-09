"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { authApi } from "../auth.api";

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      queryClient.clear();
    },
  });
}