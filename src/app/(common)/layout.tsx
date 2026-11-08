"use client";

import { SiteHeader } from "@/components/layout/SiteHeader";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <div className="min-h-screen">
      <header className="border-b bg-background sticky top-0 z-50">
        <SiteHeader />
      </header>
      
      <main className="">
        {children}
      </main>

    </div>
  );
}
