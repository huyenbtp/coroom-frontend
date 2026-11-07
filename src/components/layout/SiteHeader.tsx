import { useAuth } from "@/features/auth/AuthContext";
import { Menu } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";
import { CoroomLogo } from "@/components/shared/CoroomLogo";
import { UserDropdown } from "@/components/shared/UserDropdown";

const navItems = [
  { label: "Trang chủ", href: "/home" },
  { label: "Tìm phòng", href: "/rooms" },
  { label: "Tìm roommate", href: "/roommates" },
  { label: "Đăng tin cho thuê", href: "/login" },
];

export function SiteHeader() {
  const { user, isLoading } = useAuth();

  return (
    <div className="landing-container flex items-center justify-between gap-4 py-3">
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          className="flex lg:hidden h-10 w-10 items-center justify-between bg-input"
        >
          <Menu />
        </Button>
        <CoroomLogo />
      </div>

      <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold md:text-base">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href} className="transition-opacity hover:opacity-70">
            {item.label}
          </Link>
        ))}
      </nav>

      <>
        {isLoading ? null : user ? (
          <UserDropdown />
        ) : (
          <div className="hidden sm:flex items-center gap-2.5">
            <Link href="/login" className="rounded-full bg-card/85 px-5 py-3 text-sm sm:text-base font-semibold shadow-sm transition hover:bg-card">
              Đăng nhập
            </Link>
            <Link href="/register" className="rounded-full bg-primary px-6 py-3 text-sm sm:text-base font-semibold text-primary-foreground shadow-sm transition hover:opacity-90">
              Đăng ký
            </Link>
          </div>
        )}
      </>
    </div>
  );
}
