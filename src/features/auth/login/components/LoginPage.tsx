"use client";

import { LoginForm } from "@/features/auth/login/components/LoginForm";
import { CoroomLogo } from "@/components/shared/CoroomLogo";

export function LoginPage() {
  return (
    <main className="landing-gradient-bg relative min-h-screen overflow-hidden">
      <header className="landing-container flex h-24 items-center justify-between">
        <CoroomLogo />
      </header>

      <section className="landing-container flex items-center justify-center min-h-[calc(100vh-6rem)] pb-16 pt-6 lg:pb-20 lg:pt-0">
        <LoginForm />
      </section>
    </main>
  );
}
