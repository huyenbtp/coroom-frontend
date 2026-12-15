"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { LoginForm } from "@/features/auth/components/login/LoginForm";
import { CoroomLogo } from "@/components/shared/CoroomLogo";
import { useLogin } from "../../hooks/useLogin";
import { useForm } from "react-hook-form";
import { LoginPayload, loginSchema } from "../../schemas/login.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { ApiError } from "@/lib/api/api-error";
import NotificationDialog from "@/components/shared/NotificationDialog";
import { getSafeRedirectPath } from "../login-required/LoginRequiredPage";

export function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const safeRedirect = getSafeRedirectPath(searchParams.get("redirect"));
  const [alertVisible, setAlertVisible] = useState(false);

  const { mutate, isPending } = useLogin();

  const form = useForm<LoginPayload>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: ""
    },
  });

  const onSubmit = (values: LoginPayload) => {
    mutate(values, {
      onSuccess: (data) => {
        if (safeRedirect) {
          router.replace(safeRedirect);
          return;
        }

        const role = data.user.role;

        if (role === "ADMIN") {
          router.replace("/admin");
        } else {
          router.replace("/home");
        }
      },
      onError: (error) => {
        const message = error instanceof ApiError ? error.message : "Đăng nhập thất bại";

        if (message === "Please verify your email before logging in") {
          setAlertVisible(true);
        }

        form.setError("root", { message });
      },
    });
  };

  return (
    <main className="landing-gradient-bg relative min-h-screen overflow-hidden">
      <header className="landing-container flex h-24 items-center justify-between">
        <CoroomLogo />
      </header>

      <section className="flex items-center justify-center min-h-[calc(100vh-6rem)] pb-16 pt-6 lg:pb-20 lg:pt-0">
        <LoginForm
          form={form}
          onSubmit={onSubmit}
          isPending={isPending}
        />
      </section>

      <NotificationDialog
        visible={alertVisible}
        onVisibleChange={setAlertVisible}
        message="Vui lòng xác minh email của bạn trước khi đăng nhập!"
        onConfirm={() => {
          router.push(
            `/verify-otp?contact=${encodeURIComponent(form.getValues("email"))}`
          );
        }}
      />
    </main>
  );
}
