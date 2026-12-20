"use client";

import { usePathname, useRouter } from "next/navigation";
import { LogOut, UserRound, Settings, ChevronDown, RefreshCcw, Bookmark, History } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuthStore } from "@/stores/auth.store";
import { useLogout } from "@/features/auth/hooks/useLogout";
import Link from "next/link";

export function UserDropdown() {
  const pathname = usePathname();
  const { user } = useAuthStore();
  const router = useRouter();
  const { mutate: logout, isPending } = useLogout();

  if (!user) return null;

  const initials = user.fullName[0].toUpperCase();

  const handleLogout = async () => {
    logout();
    router.replace("/login");
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="bg-card p-1 flex items-center gap-2 border  rounded-full hover:bg-muted">
        <Avatar className="size-8">
          <AvatarImage src={user.avatarUrl || undefined} />
          <AvatarFallback className="bg-primary font-semibold text-primary-foreground">
            {initials}
          </AvatarFallback>
        </Avatar>
        <ChevronDown size={20} />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>
          <p className="font-semibold">{user.fullName}</p>
          <p className="text-xs font-normal text-muted-foreground">
            {user.email}
          </p>
        </DropdownMenuLabel>


        {user.role === "ADMIN" && (
          <>
            <DropdownMenuSeparator />

            {pathname.startsWith("/admin") ? (
              <Link href={"/home"}>
                <DropdownMenuItem>
                  <RefreshCcw className="mr-2 size-4" />
                  Trang người dùng
                </DropdownMenuItem>
              </Link>
            ) : (
              <DropdownMenuItem onClick={() => router.push("/admin")}>
                <RefreshCcw className="mr-2 size-4" />
                Trang quản trị viên
              </DropdownMenuItem>
            )}
          </>
        )}

        <DropdownMenuSeparator />

        <Link href={"/user/saved"}>
          <DropdownMenuItem>
            <Bookmark className="mr-2 size-4" />
            Tin đã lưu
          </DropdownMenuItem>
        </Link>

        <Link href={"/user/view-history"}>
          <DropdownMenuItem>
            <History className="mr-2 size-4" />
            Lịch sử xem tin
          </DropdownMenuItem>
        </Link>

        <DropdownMenuSeparator />

        <Link href={"/user/profile"}>
          <DropdownMenuItem>
            <UserRound className="mr-2 size-4" />
            Hồ sơ cá nhân
          </DropdownMenuItem>
        </Link>

        <Link href={"/user/settings"}>
          <DropdownMenuItem>
            <Settings className="mr-2 size-4" />
            Cài đặt
          </DropdownMenuItem>
        </Link>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onClick={handleLogout}
          className="text-destructive focus:text-destructive"
          disabled={isPending}
        >
          <LogOut className="mr-2 size-4" />
          Đăng xuất
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}