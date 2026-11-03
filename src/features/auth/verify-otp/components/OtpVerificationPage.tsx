"use client";

import Link from "next/link";
import { OtpVerificationForm } from "@/features/auth/verify-otp/components/OtpVerificationForm";
import { CoroomLogo } from "@/components/shared/CoroomLogo";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

export function OtpVerificationPage() {

  const handleVerify = (otp: string) => {
    console.log("OTP:", otp);
    // TODO: Gọi API xác minh OTP
  };

  const handleResend = () => {
    console.log("Resend OTP");
    // TODO: Gọi API gửi lại OTP
  };

  function VerifyOtpContent() {
    const searchParams = useSearchParams();

    const contact = searchParams.get("contact") || "";

    return (
      <OtpVerificationForm
        contact={contact}
        onVerify={handleVerify}
        onResend={handleResend}
      />
    );
  }

  return (
    <main className="landing-gradient-bg relative min-h-screen overflow-hidden">
      <header className="landing-container flex h-24 items-center justify-between">
        <CoroomLogo />

        <Link
          href="/register"
          className="rounded-full bg-card/85 px-5 py-3 font-semibold shadow-sm transition hover:bg-card"
        >
          Quay lại
        </Link>
      </header>

      {/* OTP Card */}
      <div className="flex items-center justify-center min-h-[calc(100vh-6rem)] pb-16 pt-3 lg:pb-20">
        <Suspense fallback={<div>Đang tải...</div>}>
          <VerifyOtpContent />
        </Suspense>
      </div>
    </main>
  );
}