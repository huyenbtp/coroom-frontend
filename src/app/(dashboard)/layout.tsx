"use client";

import { Suspense } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
//import { SiteFooter } from "@/components/layout/SiteFooter";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <div className="min-h-screen overflow-auto scrollbar-gutter-stable">
      <header className="border-b bg-card sticky top-0 z-50">
        <Suspense>
          <SiteHeader />
        </Suspense>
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
