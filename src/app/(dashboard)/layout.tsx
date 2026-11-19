"use client";

import { SiteHeader } from "@/components/layout/SiteHeader";
//import { SiteFooter } from "@/components/layout/SiteFooter";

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
        <div className="section-container py-4 sm:py-6">
          {children}
        </div>
      </main>

      {/* 
      <SiteFooter />
      */}
    </div>
  );
}
