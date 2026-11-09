"use client";

import { useMutation } from "@tanstack/react-query";
import { authApi } from "../auth.api";

export function useVerifyEmail() {

  return useMutation({
    mutationFn: authApi.verifyEmail,
  });
}