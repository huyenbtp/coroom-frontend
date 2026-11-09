"use client";

import Link from "next/link";
import { OtpVerificationForm } from "@/features/auth/components/verify-otp/OtpVerificationForm";
import { CoroomLogo } from "@/components/shared/CoroomLogo";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useVerifyEmail } from "../../hooks/useVerifyEmail";
import { ApiError } from "@/lib/api/api-error";
import NotificationDialog from "@/components/shared/NotificationDialog";

export function OtpVerificationPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [alertVisible, setAlertVisible] = useState(false);

  const { mutate, isPending } = useVerifyEmail();

  const handleVerify = (contact: string, otp: string) => {
    mutate(
      { email: contact, otp: otp.trim() },
      {
        onSuccess: () => {
          setAlertVisible(true);
        },
        onError: (error) => {
          const message =
            error instanceof ApiError ? error.message : "Xác thực thất bại";
          setError(message);
        },
      }
    );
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
        error={error}
        setError={setError}
        isPending={isPending}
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
      <div className="flex items-center justify-center min-h-[calc(100vh-6rem)] pb-16 lg:pb-20">
        <Suspense fallback={<div>Đang tải...</div>}>
          <VerifyOtpContent />
        </Suspense>
      </div>

      <NotificationDialog
        variant="success"
        visible={alertVisible}
        onVisibleChange={setAlertVisible}
        message="Xác thực tài khoản thành công, đăng nhập để bắt đầu ngay!"
        onConfirm={() => { router.replace("/login") }}
      />
    </main>
  );
}