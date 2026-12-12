"use client";

import {
  Bell,
  Building2,
  CheckCircle2,
  ChevronLeft,
  HeartHandshake,
  LayoutDashboard,
  LogOut,
  Settings,
  ShieldAlert,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { UserAvatar } from "@/components/shared/UserAvatar";
import { useAuthStore } from "@/stores/auth.store";
import { MOCK_ADMIN_PROFILE } from "../admin.mock";
import { useLogout } from "@/features/auth/hooks/useLogout";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

const MANAGEMENT_NAV_ITEMS: NavItem[] = [
  { label: "Tổng quan", href: "/admin", icon: LayoutDashboard },
  { label: "Người dùng", href: "/admin/users", icon: Users },
  { label: "Tin đăng phòng", href: "/admin/rooms", icon: Building2 },
  { label: "Duyệt tin", href: "/admin/approvals", icon: CheckCircle2, badge: 18 },
  { label: "Ghép roommate", href: "/admin/roommates", icon: HeartHandshake },
  {
    label: "Báo cáo & khiếu nại",
    href: "/admin/reports",
    icon: ShieldAlert,
    badge: 3,
  },
];

const SYSTEM_NAV_ITEMS: NavItem[] = [
  { label: "Thông báo", href: "/admin/notifications", icon: Bell },
  { label: "Cài đặt", href: "/admin/settings", icon: Settings },
];

interface AdminSidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

function SidebarNavList({
  items,
  pathname,
  onNavigate,
}: {
  items: NavItem[];
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      {items.map((item) => {
        const Icon = item.icon;
        const isActive =
          item.href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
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
            {typeof item.badge === "number" && item.badge > 0 && (
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-xs font-bold",
                  isActive
                    ? "bg-primary/15 text-primary"
                    : "bg-accent text-primary"
                )}
              >
                {item.badge}
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
}

export function AdminSidebar({ mobileOpen, onCloseMobile }: AdminSidebarProps) {
  const pathname = usePathname();
  const { user } = useAuthStore();
  const router = useRouter();
  const { mutate: logout } = useLogout();
  const handleLogout = async () => {
    logout();
    router.replace("/login");
  };

  const adminName = user?.fullName || "";
  const initials = adminName
    .split(" ")
    .filter(Boolean)
    .slice(-2)
    .map((part) => part[0]?.toUpperCase())
    .join("");


  const content = (
    <nav className="flex flex-col">
      <div className="mx-3.5 mb-4 text-xs font-bold tracking-[0.5px] text-accent-foreground">
        QUẢN TRỊ
      </div>
      <SidebarNavList
        items={MANAGEMENT_NAV_ITEMS}
        pathname={pathname}
        onNavigate={onCloseMobile}
      />

      <div className="mx-3.5 mt-5 mb-4 text-xs font-bold tracking-[0.5px] text-accent-foreground">
        HỆ THỐNG
      </div>
      <SidebarNavList
        items={SYSTEM_NAV_ITEMS}
        pathname={pathname}
        onNavigate={onCloseMobile}
      />
    </nav>
  );

  return (
    <>
      <aside className="sticky top-[88px] hidden w-[300px] shrink-0 flex-col self-start rounded-xl border border-border-soft bg-card px-3 py-6 lg:flex">
        {content}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <button
            type="button"
            aria-label="Đóng menu"
            onClick={onCloseMobile}
            className="fixed inset-0 bg-foreground/25 backdrop-blur-[1px]"
          />
          <aside className="relative z-10 flex h-full w-[330px] max-w-[85vw] overflow-y-auto flex-col bg-card p-4 sm:p-6 shadow-xl">
            <div className="mb-6 flex justify-end">
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Đóng"
                className="flex items-center justify-center py-2.5 px-4 gap-2 rounded-xl bg-input text-sm font-semibold"
              >
                <ChevronLeft className="size-5" />
                Đóng menu
              </button>
            </div>

            {content}

            <div className="mt-4 flex flex-col gap-2 p-3 bg-muted border rounded-lg">
              <Link
                href={"/profile"}
                className="flex gap-3 bg-card border rounded-lg p-2"
              >
                <UserAvatar
                  src={user?.avatarUrl || ""}
                  fallback={initials}
                  classname="size-10"
                />
                <div>
                  <p className="text-sm font-medium">{adminName}</p>
                  <p className="text-xs text-primary">Quản trị viên</p>
                </div>
              </Link>
              <Button
                onClick={handleLogout}
              >
                Đăng xuất
                <LogOut />
              </Button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
