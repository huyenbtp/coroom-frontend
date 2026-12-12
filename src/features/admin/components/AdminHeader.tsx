"use client";

import { Bell, Menu, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useAuthStore } from "@/stores/auth.store";
import { MOCK_ADMIN_PROFILE } from "../admin.mock";
import { CoroomLogo } from "@/components/shared/CoroomLogo";
import { UserDropdown } from "@/components/shared/UserDropdown";
import { Button } from "@/components/ui/button";

interface AdminHeaderProps {
  onOpenMobileMenu: () => void;
}

export function AdminHeader({ onOpenMobileMenu }: AdminHeaderProps) {
  const { user } = useAuthStore();

  const adminName = user?.fullName || MOCK_ADMIN_PROFILE.fullName;

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between gap-4 border-b bg-background px-4 py-3.5 sm:px-8 lg:gap-6">
      <div className="flex shrink-0 items-center gap-1 ">
        <Button
          variant="ghost"
          onClick={onOpenMobileMenu}
          aria-label="Mở menu"
          className="flex lg:hidden h-10 w-10 rounded-xl"
        >
          <Menu />
        </Button>
        <div className="flex items-center gap-2.5">
          <CoroomLogo />
          <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-bold text-primary">
            Admin
          </span>
        </div>
      </div>

      {/*
      <label className="hidden max-w-[480px] flex-1 items-center gap-2.5 rounded-full bg-input px-5 py-2.5 text-sm text-accent-foreground focus-within:ring-2 focus-within:ring-primary/30 md:flex">
        <Search className="size-4 shrink-0 text-accent-foreground" />
        <input
          type="text"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          placeholder="Tìm người dùng, tin đăng…"
          className="w-full bg-transparent text-sm text-foreground placeholder:text-accent-foreground focus:outline-none"
        />
      </label>
      */}

      <div className="flex items-center gap-3 sm:gap-4">
        <Button
          type="button"
          aria-label="Thông báo"
          className="relative flex h-11 w-11 items-center justify-center rounded-full bg-input text-foreground transition hover:bg-accent"
        >
          <Bell className="size-5" />
          <span className="absolute top-2.5 right-2.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-primary" />
        </Button>

        <div className="hidden sm:flex items-center gap-3">
          <div className="text-right leading-[1.3]">
            <div className="text-sm font-bold">{adminName}</div>
            <div className="text-xs text-primary">Quản trị viên</div>
          </div>
          <UserDropdown />
        </div>
      </div>
    </header>
  );
}
