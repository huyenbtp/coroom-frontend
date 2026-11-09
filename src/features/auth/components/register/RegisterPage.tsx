"use client";

import { useRouter } from "next/navigation";
import { RegisterForm } from "@/features/auth/components/register/RegisterForm";
import { CoroomLogo } from "@/components/shared/CoroomLogo";
import { useRegister } from "../../hooks/useRegister";
import { useForm } from "react-hook-form";
import { RegisterInput, registerSchema } from "../../schemas/register.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { ApiError } from "@/lib/api/api-error";

export function RegisterPage() {
  const router = useRouter();

  const { mutate, isPending } = useRegister();

  const form =
    useForm<RegisterInput>({
      resolver: zodResolver(registerSchema),
      defaultValues: {
        fullName: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
        role: "SEEKER",
      },
    });

  const onSubmit = (values: RegisterInput) => {
    mutate(values, {
      onSuccess: () => {
        router.push(
          `/verify-otp?contact=${encodeURIComponent(values.email)}`
        );
      },
      onError: (error) => {
        const message =
          error instanceof ApiError ? error.message : "Đăng nhập thất bại";
        form.setError("root", { message });
      },
    });
  };

  return (
    <main className="landing-gradient-bg relative min-h-screen overflow-hidden">
      <header className="landing-container flex h-24 items-center justify-between">
        <CoroomLogo />
      </header>

      <section className="flex items-center justify-center min-h-[calc(100vh-6rem)] pb-16 pt-6 lg:pb-20 lg:pt-0">
        <RegisterForm
          form={form}
          onSubmit={onSubmit}
          isPending={isPending}
        />
      </section>
    </main>
  );
}
