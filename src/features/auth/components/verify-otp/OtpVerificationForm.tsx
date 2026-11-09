"use client";

import { useEffect, useState } from "react";
import { Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface OtpVerificationFormProps {
  contact?: string;
  onVerify: (contact: string, otp: string) => void;
  onResend: () => void;
  error: string;
  setError: (value: string) => void;
  isPending: boolean;
}

export function OtpVerificationForm({
  contact = "email / số điện thoại",
  onVerify,
  onResend,
  error,
  setError,
  isPending
}: OtpVerificationFormProps) {
  const [otp, setOtp] = useState("");
  const [timeLeft, setTimeLeft] = useState(59);

  // Countdown 1 phút
  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  const handleOtpChange = (value: string) => {
    const numericValue = value.replace(/\D/g, "").slice(0, 6);

    setOtp(numericValue);
    setError("");
  };

  const handleSubmit = () => {
    if (otp.length !== 6) {
      setError("Vui lòng nhập đầy đủ mã xác minh.");
      return;
    }

    if (timeLeft === 0) {
      setError("Mã xác minh đã hết hạn.");
      return;
    }

    onVerify(contact, otp)
  };

  const handleResend = () => {
    setOtp("");
    setError("");
    setTimeLeft(59);

    onResend?.();
  };

  return (
    <Card className="w-full max-w-[600px] rounded-3xl px-7 py-8 sm:px-10 sm:py-10 shadow ring-0">
      <CardHeader className="gap-2 p-0 text-center">
        <div className="flex justify-center">
          <div className="flex size-[68px] items-center justify-center rounded-3xl bg-primary/15">
            <Mail className="size-7 text-primary" strokeWidth={2.2} />
          </div>
        </div>

        <CardTitle className="text-3xl leading-tight font-extrabold">
          Nhập mã xác minh
        </CardTitle>

        <CardDescription className="text-sm sm:text-base text-accent-foreground">
          Chúng mình đã gửi mã gồm 6 chữ số tới{" "}
          <span className="font-semibold text-foreground">{contact}</span>
        </CardDescription>
      </CardHeader>

      <CardContent className="mt-0 p-0">
        <div className="w-full space-y-5">

          {/* OTP Input */}
          <Input
            value={otp}
            onChange={(e) => handleOtpChange(e.target.value)}
            placeholder="0 0 0 0 0 0"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            aria-label="Mã xác minh gồm 6 chữ số"
            className="h-16 md:h-18 text-center text-2xl md:text-3xl font-bold text-primary placeholder:text-[#B6C4E8] tracking-[0.15em] placeholder:tracking-[0.15em] focus-visible:bg-card"
            disabled={isPending}
          />

          {/* Countdown & Resend */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <p className="text-muted-foreground">
              {timeLeft > 0 ? (
                <>
                  Mã hết hạn sau{" "}
                  <span className="font-semibold text-foreground">
                    [{formatTime(timeLeft)}]
                  </span>
                </>
              ) : (
                <span className="font-medium text-destructive">
                  Mã xác minh đã hết hạn
                </span>
              )}
            </p>

            <button
              type="button"
              onClick={handleResend}
              disabled={timeLeft > 0 || isPending}
              className="font-semibold text-primary transition-colors hover:underline disabled:cursor-not-allowed disabled:opacity-40"
            >
              Gửi lại
            </button>
          </div>

          {/* Error */}
          {error && (
            <p className="text-sm text-destructive">{error}</p>
          )}

          {/* Submit */}
          <Button
            type="submit"
            disabled={otp.length !== 6 || timeLeft === 0 || isPending}
            className="h-14 w-full text-base font-bold"
            onClick={() => handleSubmit()}
          >
            Xác minh
          </Button>

          {/* Back to edit */}
          {/*
          <p className="mt-1 text-center text-sm text-accent-foreground">
            Nhập sai thông tin?{" "}
            <a
              href="/register"
              className="font-bold text-primary hover:underline"
            >
              Quay lại chỉnh sửa
            </a>
          </p>
          */}
        </div>
      </CardContent>
    </Card>
  );
}