import { Suspense } from "react";
import type { Metadata } from "next";
import LoginRequiredPage from "@/features/auth/components/login-required/LoginRequiredPage";

export const metadata: Metadata = {
  title: "Yêu cầu đăng nhập | Coroom",
  description:
    "Vui lòng đăng nhập tài khoản Coroom để sử dụng chức năng này.",
};

export default function LoginRequiredRoute() {
  return (
    <Suspense>
      <LoginRequiredPage />
    </Suspense>
  );
}
