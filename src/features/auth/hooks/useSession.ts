"use client";

import { useCallback, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { authApi } from "../auth.api";
import { useAuthStore } from "@/stores/auth.store";

export function useSession() {
  const { setUser, clearUser } = useAuthStore();

  const { data, isLoading, error, isError, refetch } = useQuery({
    queryKey: ["auth", "me"],
    queryFn: authApi.me,
    retry: (failureCount, error: any) => {
      if (error?.statusCode === 401) return false;
      return failureCount < 1;
    },
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
  });

  useEffect(() => {
    if (data) setUser(data);
    else if (isError) clearUser();
  }, [isError, data, setUser, clearUser]);

  return {
    user: data ?? null,
    isAuthenticated: !!data,
    isLoading,
    error,
    isError,
    refetch,
    refreshUser: useCallback(async () => {
      await Promise.all([
        refetch(),
        new Promise((resolve) => setTimeout(resolve, 800)),
      ]);
    }, [refetch]),
  };
}