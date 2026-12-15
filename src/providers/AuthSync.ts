"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSession } from "@/features/auth/hooks/useSession";

const PUBLIC_PATHS = [
  "/login",
  "/login-required",
  "/register",
  "/forgot-password",
  "/verify-otp",
  "/rooms",
];

export function AuthSync() {
  const { isError, isLoading } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // If we are on a public page, do nothing
    if (
      PUBLIC_PATHS.some(path => pathname.startsWith(path))
      || pathname === "/"
    ) {
      return;
    }

    // If auth failed (after retries) and we are not loading -> Redirect
    if (isError && !isLoading) {
      const query = pathname ? `?redirect=${encodeURIComponent(pathname)}` : "";
      router.replace(`/login-required${query}`);
    }
  }, [isError, isLoading, pathname, router]);

  return null;
}