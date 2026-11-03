import type { Metadata } from "next";
import { RegisterPage } from "@/features/auth/register/components/RegisterPage";

export const metadata: Metadata = {
  title: "Đăng ký tài khoản coroom",
  description: "Đăng ký tài khoản coroom để tìm phòng trọ và kết nối roommate phù hợp.",
};

export default function RegisterRoute() {
  return <RegisterPage />;
}
