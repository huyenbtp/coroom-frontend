import type { Metadata } from "next";
import { OtpVerificationPage } from "@/features/auth/components/verify-otp/OtpVerificationPage";

export const metadata: Metadata = {
  title: "Xác thực OTP",
  description: "Xác thực OTP.",
};

export default function OtpVerificationRoute() {
  return <OtpVerificationPage />;
}
