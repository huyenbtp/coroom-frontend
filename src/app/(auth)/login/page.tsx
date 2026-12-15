import { Suspense } from "react";
import type { Metadata } from "next";
import { LoginPage } from "@/features/auth/components/login/LoginPage";

export const metadata: Metadata = {
  title: "Đăng nhập coroom",
  description: "Đăng nhập coroom để tìm phòng trọ và kết nối roommate phù hợp.",
};

export default function LoginRoute() {
  return (
    <Suspense>
      <LoginPage />
    </Suspense>
  );
}
