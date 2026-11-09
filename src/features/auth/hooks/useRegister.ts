"use client";

import { useMutation } from "@tanstack/react-query";

import { authApi } from "../auth.api";

import type { RegisterInput } from "../schemas/register.schema";

export function useRegister() {

  return useMutation({
    mutationFn: (input: RegisterInput) => {
      // Bỏ confirmPassword trước khi gửi lên server
      const { confirmPassword: _confirmPassword, ...payload } = input;
      return authApi.register(payload);
    },
  });
}