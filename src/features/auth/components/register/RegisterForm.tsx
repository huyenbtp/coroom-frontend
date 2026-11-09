"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { UseFormReturn } from "react-hook-form";
import { RegisterInput } from "../../schemas/register.schema";

type UserRole = "SEEKER" | "LANDLORD";

interface RegisterFormProps {
  form: UseFormReturn<RegisterInput>;
  onSubmit: (values: RegisterInput) => void;
  isPending: boolean;
}

const roles = [
  {
    value: "SEEKER" as const,
    title: "Người tìm kiếm",
    subtitle: "Seeker",
    description: "Tìm phòng và roommate.",
  },
  {
    value: "LANDLORD" as const,
    title: "Chủ nhà",
    subtitle: "Landlord",
    description: "Đăng tin cho thuê phòng / nhà.",
  },
];

export function RegisterForm({
  form,
  onSubmit,
  isPending,
}: RegisterFormProps) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
    setValue,
  } = form;

  const role = getValues("role");

  return (
    <Card className="w-full max-w-[600px] rounded-3xl px-7 py-8 sm:px-10 sm:py-10 shadow ring-0">
      <CardHeader className="gap-2 p-0">
        <CardTitle className="text-3xl leading-tight font-extrabold text-center">
          Tạo tài khoản
        </CardTitle>
        {/* 
        <CardDescription className="text-sm sm:text-base text-accent-foreground">
          Bạn tham gia coroom với vai trò nào?
        </CardDescription>
        */}
      </CardHeader>

      <CardContent className="mt-0 p-0">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
          <div className="space-y-2">
            <Label htmlFor="role" className="text-sm sm:text-base text-accent-foreground font-normal">
              Bạn tham gia coroom với vai trò nào?
            </Label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {roles.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setValue("role", item.value, { shouldValidate: true })}
                  disabled={isPending}
                  aria-invalid={!!errors.role}
                  aria-pressed={role === item.value}
                  className={`relative rounded-lg border p-4 text-left transition-all
                    ${role === item.value
                      ? "border-primary bg-primary/5 ring-1 ring-primary"
                      : "border-border bg-background hover:border-primary/50"
                    }`
                  }
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-foreground">
                      {item.title}
                    </span>

                    <span
                      className={`flex size-[18px] items-center justify-center rounded-full border-2
                        ${role === item.value
                          ? "border-primary"
                          : "border-muted-foreground/40"
                        }`}
                    >
                      {role === item.value && (
                        <span className="size-2.5 rounded-full bg-primary" />
                      )}
                    </span>
                  </div>

                  <p className="mt-1 text-xs font-bold text-primary">
                    {item.subtitle}
                  </p>

                  <p className="mt-1 text-xs text-accent-foreground">
                    {item.description}
                  </p>
                </button>
              ))}
            </div>

          </div>

          {/* Full name */}
          <div className="space-y-2">
            <Label htmlFor="fullName" className="text-sm font-semibold">Họ và tên</Label>
            <Input
              id="fullName"
              placeholder="Nguyễn Văn A"
              autoComplete="name"
              aria-invalid={!!errors.fullName}
              disabled={isPending}
              {...register("fullName")}
            />
            {errors.fullName && (
              <p className="text-sm text-destructive">{errors.fullName.message}</p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-semibold">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="example@email.com"
              aria-invalid={!!errors.email}
              disabled={isPending}
              {...register("email")}
            />
            {errors.email && (
              <p className="text-sm text-destructive">{errors.email.message}</p>
            )}
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <Label htmlFor="phone">Số điện thoại</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="09xxxxxxxx"
              autoComplete="tel"
              pattern="[0-9]{10}"
              aria-invalid={!!errors.phone}
              disabled={isPending}
              {...register("phone")}
            />
            {errors.phone && (
              <p className="text-sm text-destructive">{errors.phone.message}</p>
            )}
          </div>

          {/* Password */}
          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm font-semibold">
              Mật khẩu
            </Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Nhập mật khẩu"
                aria-invalid={!!errors.password}
                disabled={isPending}
                {...register("password")}
              />
              <button
                type="button"
                aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                aria-pressed={showPassword}
                onClick={() => setShowPassword((current) => !current)}
                className="absolute inset-y-0 right-3 flex items-center text-muted-foreground transition hover:text-foreground"
              >
                {showPassword ? <EyeOff className="size-4.5" /> : <Eye className="size-4.5" />}
              </button>
            </div>
            {errors.password && (
              <p className="text-sm text-destructive">{errors.password.message}</p>
            )}
          </div>

          {/* Confirm password */}
          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="text-sm font-semibold">
              Nhập lại mật khẩu
            </Label>
            <div className="relative">
              <Input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Nhập lại mật khẩu"
                disabled={isPending}
                {...register("confirmPassword")}
              />
              <button
                type="button"
                aria-label={showConfirmPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                aria-pressed={showConfirmPassword}
                onClick={() => setShowConfirmPassword((current) => !current)}
                className="absolute inset-y-0 right-3 flex items-center text-muted-foreground transition hover:text-foreground"
              >
                {showConfirmPassword ? <EyeOff className="size-4.5" /> : <Eye className="size-4.5" />}
              </button>
            </div>
          </div>

          {/* Terms */}
          <div className="flex items-center gap-2.5">
            <Checkbox
              id="terms"
              checked={acceptedTerms}
              onCheckedChange={(checked) =>
                setAcceptedTerms(checked === true)
              }
              disabled={isPending}
            />

            <Label
              htmlFor="terms"
              className="flex flex-wrap gap-1 cursor-pointer text-[13px] font-medium leading-5 text-accent-foreground"
            >
              Tôi đồng ý với
              <a
                href="/terms"
                className="font-medium text-primary hover:underline"
              >
                Điều khoản sử dụng
              </a>
              và
              <a
                href="/privacy"
                className="font-medium text-primary hover:underline"
              >
                Chính sách bảo mật
              </a>
              của coroom.
            </Label>
          </div>

          {errors.root && (
            <div className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {errors.root.message}
            </div>
          )}

          <Button
            type="submit"
            disabled={isPending || !acceptedTerms}
            className="h-14 w-full text-base font-bold"
          >
            Tạo tài khoản
          </Button>
        </form>

        <div className="my-5 flex items-center gap-3 text-sm text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          hoặc
          <span className="h-px flex-1 bg-border" />
        </div>

        <Button
          type="button"
          variant="outline"
          className="h-14 w-full text-base font-semibold"
          disabled={isPending}
        >
          <GoogleMark />
          Tiếp tục với Google
        </Button>

        <p className="mt-6 text-center text-sm text-accent-foreground">
          Đã có tài khoản?{" "}
          <Link href="/login" className="font-bold text-primary hover:underline">
            Đăng nhập
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}

function GoogleMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px]" fill="none">
      <path d="M21.6 12.23c0-.71-.06-1.39-.18-2.05H12v3.88h5.38a4.6 4.6 0 0 1-2 3.02v2.52h3.24c1.9-1.75 2.98-4.33 2.98-7.37Z" fill="#4285F4" />
      <path d="M12 22c2.7 0 4.96-.9 6.62-2.4l-3.24-2.52c-.9.6-2.05.96-3.38.96-2.6 0-4.8-1.76-5.58-4.12H3.08v2.6A10 10 0 0 0 12 22Z" fill="#34A853" />
      <path d="M6.42 13.92a6 6 0 0 1 0-3.84v-2.6H3.08a10 10 0 0 0 0 9.04l3.34-2.6Z" fill="#FBBC05" />
      <path d="M12 5.96c1.47 0 2.79.5 3.82 1.5l2.87-2.87A9.6 9.6 0 0 0 12 2a10 10 0 0 0-8.92 5.48l3.34 2.6C7.2 7.72 9.4 5.96 12 5.96Z" fill="#EA4335" />
    </svg>
  );
}
