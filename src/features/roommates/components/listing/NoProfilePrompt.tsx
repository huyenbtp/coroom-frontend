"use client";

import Link from "next/link";
import {
  ArrowRight,
  HeartHandshake,
  MapPin,
  SlidersHorizontal,
  Sparkles,
  UserPlus,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const ONBOARDING_HIGHLIGHTS = [
  {
    icon: MapPin,
    title: "Khu vực & ngân sách",
    description:
      "Chọn tỉnh/thành, phường/xã và khoảng ngân sách mong muốn để lọc chính xác.",
    badgeClass: "bg-secondary text-secondary-foreground",
  },
  {
    icon: SlidersHorizontal,
    title: "Thói quen sinh hoạt",
    description:
      "Chia sẻ giờ giấc ngủ nghỉ, độ gọn gàng, thú cưng và thói quen hằng ngày.",
    badgeClass: "bg-mint text-success-foreground",
  },
  {
    icon: Sparkles,
    title: "Chấm điểm tương hợp",
    description:
      "Tự động tính điểm 0–100% và xếp hạng những bạn cùng phòng hợp vibe nhất.",
    badgeClass: "bg-lavender text-primary-dark",
  },
] as const;

export default function NoProfilePrompt() {
  return (
    <Card className="rounded-3xl border border-border-soft">
      <CardContent className="relative flex flex-col items-center px-6 py-10 text-center sm:px-10 sm:py-12">
        <div className="max-w-xl space-y-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-lavender px-3 py-1 text-xs font-semibold text-accent-foreground">
            Bạn chưa có hồ sơ tìm roommate
          </span>

          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Tạo hồ sơ để nhận gợi ý roommate
          </h2>

          <p className="text-sm leading-relaxed text-accent-foreground sm:text-base">
            Coroom cần thông tin về khu vực, ngân sách và lối sống của bạn để
            tính điểm tương hợp và sắp xếp những ứng viên phù hợp nhất từ cao
            đến thấp.
          </p>
        </div>

        <div className="mt-8 grid w-full max-w-3xl grid-cols-1 gap-3.5 text-left sm:grid-cols-3">
          {ONBOARDING_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col gap-2.5 rounded-2xl border border-border-soft bg-input/50 p-4"
              >
                <span
                  className={`flex size-10 items-center justify-center rounded-xl ${item.badgeClass}`}
                >
                  <Icon className="size-5" />
                </span>
                <div>
                  <h3 className="text-sm font-extrabold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-accent-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button
            asChild
            className="h-12 rounded-xl px-7 text-base font-bold"
          >
            <Link href="/roommates/profile">
              <UserPlus className="size-5" />
              Tạo hồ sơ roommate ngay
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
