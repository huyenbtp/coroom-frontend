"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authApi } from "../auth.api";
import { useAuthStore } from "@/stores/auth.store";

export function useLogout() {
  const queryClient = useQueryClient();
  const { clearUser } = useAuthStore();

  return useMutation({
    mutationFn: authApi.logout,
    // Dọn state local dù request thành công hay thất bại
    onSettled: () => {
      clearUser();
      queryClient.clear();
    },
  });
}