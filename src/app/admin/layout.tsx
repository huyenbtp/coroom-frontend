"use client";

import { useState } from "react";
import { AdminHeader } from "@/features/admin/components/shared/AdminHeader";
import { AdminSidebar } from "@/features/admin/components/shared/AdminSidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen overflow-auto scrollbar-gutter-stable">
      <AdminHeader onOpenMobileMenu={() => setMobileMenuOpen(true)} />

      <div className="flex items-start gap-3 sm:gap-5 px-4 pt-6 pb-10 sm:px-8">
        <AdminSidebar
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />
        <main className="flex min-w-0 flex-1 flex-col">
          {children}
        </main>
      </div>
    </div>
  );
}
