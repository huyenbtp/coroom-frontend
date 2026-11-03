import type { Metadata } from "next";
import { OtpVerificationPage } from "@/features/auth/verify-otp/components/OtpVerificationPage";

export const metadata: Metadata = {
  title: "Xác thực OTP",
  description: "Xác thực OTP.",
};

export default function OtpVerificationRoute() {
  return <OtpVerificationPage />;
}
