"use client";

import { useRouter } from "next/navigation";
import { SyntheticEvent, useState } from "react";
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
import { useAuth } from "../../AuthContext";

export function LoginForm() {
  const { setUser } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      setUser({
        id: "response.user.id",
        fullName: "response.user.fullName",
        email: "response.user.email",
        avatarUrl: "response.user.avatarUrl",
        role: "SEEKER",
      });
      router.push(`/home`);
    } catch (error: any) {
      //toast.error("Login failed:", error);
    } finally {
      setLoading(false);
      setNotice("Giao diện đã sẵn sàng. Bạn có thể kết nối form này với Auth Service.");
    }
  }

  return (
    <Card className="w-full max-w-[600px] rounded-3xl px-7 py-8 sm:px-10 sm:py-10 shadow ring-0">
      <CardHeader className="gap-2 p-0">
        <CardTitle className="text-3xl leading-tight font-extrabold">
          Đăng nhập
        </CardTitle>
        <CardDescription className="text-sm sm:text-base text-accent-foreground">
          Nhập email và mật khẩu để tiếp tục.
        </CardDescription>
      </CardHeader>

      <CardContent className="mt-6 p-0">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-semibold">
              Email
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="ban@email.com"
              value={email}
              onChange={(e) => { setEmail(e.target.value) }}
              disabled={loading}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm font-semibold">
              Mật khẩu
            </Label>
            <div className="relative">
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Nhập mật khẩu"
                required
                value={password}
                onChange={(e) => { setPassword(e.target.value) }}
                disabled={loading}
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
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
                className="size-[18px] rounded border-border accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              />
              Ghi nhớ đăng nhập
            </label>
            <Link
              href="/forgot-password"
              className="text-sm font-bold text-primary transition hover:text-primary-dark"
            >
              Quên mật khẩu?
            </Link>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="h-14 w-full text-base font-bold"
          >
            Đăng nhập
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
          onClick={() => setNotice("Đăng nhập Google chưa được tích hợp.")}
          className="h-14 w-full text-base font-semibold"
        >
          <GoogleMark />
          Tiếp tục với Google
        </Button>

        {notice ? (
          <p role="status" className="mt-4 rounded-xl bg-secondary/60 px-3 py-2 text-center text-xs text-secondary-foreground">
            {notice}
          </p>
        ) : null}

        <p className="mt-6 text-center text-sm text-accent-foreground">
          Chưa có tài khoản?{" "}
          <Link href="/register" className="font-bold text-primary hover:text-primary-dark">
            Đăng ký ngay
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
