"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Ban, ShieldAlert, UserCheck, UserPlus } from "lucide-react";

import BackButton from "@/components/shared/BackButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth.store";

interface ConnectionsShellProps {
  children: React.ReactNode;
}

export default function ConnectionsShell({ children }: ConnectionsShellProps) {
  const pathname = usePathname();
  const { user: currentUser } = useAuthStore();


  // Guard vai trò nếu đã đăng nhập với vai trò khác SEEKER
  if (currentUser && currentUser.role !== "SEEKER") {
    return (
      <div className="mx-auto mt-8 mb-16 max-w-xl">
        <Card className="border-border-soft py-8 shadow">
          <CardContent className="flex flex-col items-center gap-4 px-6 text-center">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-lavender text-primary-dark">
              <ShieldAlert className="size-7" />
            </div>
            <div className="space-y-1.5">
              <h1 className="text-xl font-extrabold text-foreground">
                Tính năng dành riêng cho Người tìm phòng
              </h1>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Tài khoản hiện tại của bạn đang có vai trò{" "}
                <strong className="font-semibold text-foreground">
                  {currentUser.role === "LANDLORD"
                    ? "Chủ trọ"
                    : "Quản trị viên"}
                </strong>
                . Quản lý kết nối roommate chỉ khả dụng với tài khoản Người tìm
                phòng (Seeker).
              </p>
            </div>
            <div className="mt-2 flex flex-wrap justify-center gap-3">
              <Button
                asChild
                variant="outline"
                className="h-10 rounded-xl px-5"
              >
                <Link href="/home">Về trang chủ</Link>
              </Button>
              <Button asChild className="h-10 rounded-xl px-5">
                <Link href="/rooms">Khám phá phòng trọ</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const navItems = [
    {
      href: "/connections",
      label: "Tất cả kết nối",
      icon: UserCheck,
      isActive: pathname === "/connections",
    },
    {
      href: "/connections/requests",
      label: "Lời mời kết nối",
      icon: UserPlus,
      isActive: pathname === "/connections/requests",
    },
    {
      href: "/connections/blocked",
      label: "Đã chặn",
      icon: Ban,
      isActive: pathname === "/connections/blocked",
    },
  ] as const;

  return (
    <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-start">
      {/* Left Navigation Sidebar (Desktop only) */}
      <aside
        aria-label="Sidebar điều hướng kết nối"
        className="hidden w-64 shrink-0 md:block lg:w-72"
      >
        <BackButton goTo="/roommates" />

        <div className="mt-4 rounded-xl border border-border-soft bg-card p-3 shadow-xs">
          <h1 className="text-lg font-extrabold tracking-tight text-foreground m-3 mb-4">
            Kết nối
          </h1>

          <nav className="flex flex-col gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = item.isActive;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={item.isActive ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl px-3.5 py-3 text-sm transition-colors",
                    isActive
                      ? "bg-muted font-bold text-primary"
                      : "font-semibold text-foreground hover:bg-muted/70"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors",
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground"
                    )}
                  >
                    <Icon className="size-4" />
                  </span>
                  <span className="flex-1 truncate">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Right Main Content */}
      <div className="min-w-0 flex-1 space-y-6">
        {children}
      </div>
    </div>
  );
}
