import { Menu, MessageCircleText } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "../ui/button";
import { CoroomLogo } from "@/components/shared/CoroomLogo";
import { UserDropdown } from "@/components/shared/UserDropdown";
import { useAuthStore } from "@/stores/auth.store";
import { cn } from "cn";

const navItems = [
  { label: "Trang chủ", href: "/home" },
  { label: "Tìm phòng", href: "/rooms" },
  { label: "Tìm roommate", href: "/roommates" },
];

export function SiteHeader() {
  const { user, isAuthenticated } = useAuthStore();
  const pathname = usePathname();

  return (
    <div className="landing-container flex items-center justify-between gap-4 py-3">
      <CoroomLogo />

      <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold md:text-base">
        {isAuthenticated && (
          <Link
            href={"/home"}
            className={cn(
              "transition-opacity hover:opacity-70",
              pathname === "/home" ? "text-primary" : "text-foreground"
            )}
          >
            Trang chủ
          </Link>
        )}

        <Link
          href={"/rooms"}
          className={cn(
            "transition-opacity hover:opacity-70",
            pathname === "/rooms" ? "text-primary" : "text-foreground"
          )}
        >
          Tìm phòng
        </Link>

        {(!isAuthenticated || user?.role === "SEEKER") && (
          <Link
            href={"/roommates"}
            className={cn(
              "transition-opacity hover:opacity-70",
              pathname === "/roommates" ? "text-primary" : "text-foreground"
            )}
          >
            Tìm roommate
          </Link>
        )}

        {(!isAuthenticated || user?.role === "LANDLORD") && (
          <Link
            href={"/my-posts"}
            className={cn(
              "transition-opacity hover:opacity-70",
              pathname === "/my-posts" ? "text-primary" : "text-foreground"
            )}
          >
            Đăng tin cho thuê
          </Link>
        )}
      </nav>

      <div className="flex items-center gap-2.5">
        {isAuthenticated ? (
          <div className="hidden md:flex gap-2.5">
            <Button
              variant="outline"
              className="rounded-full h-10 w-10"
            >
              <Link href="/chat">
              <MessageCircleText className="size-5" />
              </Link>
            </Button>
            <UserDropdown />
          </div>
        ) : (
          <div className="hidden md:flex items-center gap-2.5">
            <Link href="/login" className="rounded-full bg-card/85 px-5 py-3 text-sm sm:text-base font-semibold shadow-sm transition hover:bg-card">
              Đăng nhập
            </Link>
            <Link href="/register" className="rounded-full bg-primary px-6 py-3 text-sm sm:text-base font-semibold text-primary-foreground shadow-sm transition hover:opacity-90">
              Đăng ký
            </Link>
          </div>
        )}

        <Button
          variant="ghost"
          className="flex lg:hidden h-10 w-10 items-center justify-between"
        >
          <Menu />
        </Button>
      </div>
    </div>
  );
}
