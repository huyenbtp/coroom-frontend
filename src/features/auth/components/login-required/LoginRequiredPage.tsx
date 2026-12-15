"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Compass,
  HeartHandshake,
  LockKeyhole,
  LogIn,
  ShieldCheck,
  Sparkles,
  UserPlus,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuthStore } from "@/stores/auth.store";

interface LoginRequiredPageProps {
  title?: string;
  description?: string;
  redirectPath?: string;
}

const FEATURE_LABELS: Array<{ prefix: string; label: string }> = [
  { prefix: "/roommates/profile", label: "Hồ sơ tìm roommate" },
  { prefix: "/roommates", label: "Tìm bạn cùng phòng" },
  { prefix: "/my-posts", label: "Quản lý tin đăng cho thuê" },
  { prefix: "/home", label: "Trang chủ cá nhân" },
  { prefix: "/profile", label: "Hồ sơ cá nhân" },
  { prefix: "/settings", label: "Cài đặt tài khoản" },
  { prefix: "/admin", label: "Trang quản trị" },
];

const HIGHLIGHTS = [
  {
    icon: HeartHandshake,
    text: "Tạo hồ sơ lối sống và kết nối roommate phù hợp",
    badgeClass: "bg-lavender text-primary-dark",
  },
  {
    icon: Sparkles,
    text: "Lưu phòng yêu thích và nhận gợi ý cá nhân hóa",
    badgeClass: "bg-mint text-success-foreground",
  },
  {
    icon: ShieldCheck,
    text: "Bảo mật tài khoản và quản lý tin đăng tiện lợi",
    badgeClass: "bg-sky text-primary-dark",
  },
] as const;

export function getSafeRedirectPath(rawPath?: string | null): string | null {
  if (!rawPath) return null;
  const trimmed = rawPath.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) return null;
  if (trimmed.startsWith("/login") || trimmed.startsWith("/login-required")) {
    return null;
  }
  return trimmed;
}

export default function LoginRequiredPage({
  title = "Vui lòng đăng nhập để tiếp tục",
  description = "Chức năng bạn vừa truy cập yêu cầu tài khoản Coroom. Hãy đăng nhập hoặc tạo tài khoản miễn phí để tiếp tục trải nghiệm.",
  redirectPath,
}: LoginRequiredPageProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isAuthenticated } = useAuthStore();

  const safeRedirect = getSafeRedirectPath(
    redirectPath ?? searchParams.get("redirect")
  );

  useEffect(() => {
    if (isAuthenticated) {
      router.replace(safeRedirect ?? "/home");
    }
  }, [isAuthenticated, router, safeRedirect]);

  const loginHref = safeRedirect
    ? `/login?redirect=${encodeURIComponent(safeRedirect)}`
    : "/login";

  return (
    <div className="mx-auto max-w-2xl mb-14">
      <Card className="relative overflow-hidden rounded-3xl border-border-soft bg-card py-0 shadow">
        {/* Decorative pastel accents from globals.css */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-12 size-52 rounded-full bg-lavender/65 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -left-12 size-48 rounded-full bg-mint/60 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 left-1/2 size-36 -translate-x-1/2 rounded-full bg-sky/40 blur-2xl"
        />

        <CardContent className="relative flex flex-col items-center px-6 py-10 text-center sm:px-10 sm:py-12">
          {/* Icon */}
          <div className="mt-3 sm:mt-5 flex size-16 items-center justify-center rounded-2xl bg-muted text-primary">
            <LockKeyhole className="size-8" />
          </div>

          {/* Copy */}
          <div className="mt-5 max-w-lg space-y-2.5">
            <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              {title}
            </h1>
            <p className="text-sm leading-relaxed text-accent-foreground sm:text-base">
              {description}
            </p>
          </div>

          {/* Feature highlights */}
          <div className="mt-7 grid w-full grid-cols-1 gap-3 text-left sm:grid-cols-3">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.text}
                  className="flex flex-row sm:flex-col gap-2.5 rounded-2xl border border-border-soft bg-input/50 p-4"
                >
                  <span
                    className={`flex size-9 items-center justify-center rounded-xl ${item.badgeClass}`}
                  >
                    <Icon className="size-4.5" />
                  </span>
                  <p className="flex-1 text-xs leading-relaxed font-medium text-accent-foreground">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Primary actions */}
          <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
            <Button
              asChild
              className="h-12 rounded-xl px-7 text-base font-bold sm:min-w-48"
            >
              <Link href={loginHref}>
                <LogIn className="size-4.5" />
                Đăng nhập ngay
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="h-12 rounded-xl px-7 text-base font-semibold sm:min-w-48"
            >
              <Link href="/register">
                <UserPlus className="size-4.5" />
                Đăng ký tài khoản
              </Link>
            </Button>
          </div>

          {/* Secondary navigation */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 border-t border-border-soft pt-5 text-sm">
            <button
              type="button"
              onClick={() => router.back()}
              className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-4" />
              Quay lại trang trước
            </button>

            <span className="text-border">•</span>

            <Link
              href="/rooms"
              className="inline-flex items-center gap-1.5 font-semibold text-primary transition-colors hover:text-primary-dark"
            >
              <Compass className="size-4" />
              Khám phá phòng trọ
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
