"use client";

import { useWatch, type Control } from "react-hook-form";
import {
  Calendar,
  MapPin,
  PawPrint,
  Sparkles,
  UserRound,
  Wallet,
} from "lucide-react";

import { UserAvatar } from "@/components/shared/UserAvatar";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth.store";

import { PetType } from "../../roommates.types";
import {
  formatBudgetRange,
  formatVietnameseDate,
  getCleanlinessInfo,
  getGenderLabel,
  getGenderPreferenceLabel,
  getPetTypeLabel,
  getSleepScheduleLabel,
} from "../../roommateProfile.constants";
import type { RoommateProfileFormValues } from "../../schemas/roommateProfile.schema";

interface RoommateProfilePreviewCardProps {
  control: Control<RoommateProfileFormValues>;
}

export default function RoommateProfilePreviewCard({
  control,
}: RoommateProfilePreviewCardProps) {
  const { user } = useAuthStore();

  const values = useWatch({ control });

  const displayName = user?.fullName?.trim() || "Bạn";
  const avatarFallback = displayName.charAt(0).toUpperCase();

  const provinceName = values.provinceName?.trim() || "";
  const wardName = values.wardName?.trim() || "";
  const locationText =
    wardName && provinceName
      ? `${wardName}, ${provinceName}`
      : provinceName || wardName || "Chưa chọn khu vực mong muốn";

  const budgetText = formatBudgetRange(values.budgetMin, values.budgetMax);
  const moveInText = formatVietnameseDate(values.moveInDate);
  const cleanliness = getCleanlinessInfo(values.cleanlinessLevel);
  const sleepLabel = getSleepScheduleLabel(values.sleepSchedule);
  const genderLabel = getGenderLabel(values.gender);
  const genderPrefLabel = getGenderPreferenceLabel(values.genderPreference);

  const petBadgeText =
    values.petType && values.petType !== PetType.NONE
      ? values.petType === PetType.OTHER
        ? "Nuôi thú cưng"
        : `Nuôi ${getPetTypeLabel(values.petType).toLowerCase()}`
      : values.petFriendly
        ? "Thân thiện thú cưng"
        : "Không nuôi thú cưng";

  const isFinding = values.isFinding ?? true;
  const bioText = values.bio?.trim();

  return (
    <Card className="overflow-hidden border-border-soft py-0 shadow">
      {/* Pastel header band */}
      <div className="relative overflow-hidden border-b border-border-soft bg-secondary/50 px-5 pt-5 pb-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-8 -right-8 size-28 rounded-full bg-lavender/70 blur-xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 left-10 size-24 rounded-full bg-mint/60 blur-xl"
        />

        <div className="relative flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-secondary-foreground uppercase">
            <Sparkles className="size-3.5 text-primary" />
            Xem trước hồ sơ
          </span>

          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold shadow",
              isFinding
                ? "bg-success text-success-foreground"
                : "bg-muted text-muted-foreground"
            )}
          >
            <span
              className={cn(
                "size-1.5 rounded-full",
                isFinding ? "bg-success1" : "bg-muted-foreground"
              )}
            />
            {isFinding ? "Đang tìm roommate" : "Đang tạm ẩn"}
          </span>
        </div>

        <div className="relative mt-4 flex items-center gap-3.5">
          <UserAvatar
            src={user?.avatarUrl || undefined}
            fallback={avatarFallback}
            classname="size-12 ring-3 ring-card"
          />
          <div className="min-w-0 flex-1">
            <p className="font-extrabold">
              {displayName}
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs">
              <span className="inline-flex items-center gap-1 rounded-full bg-card px-2.5 py-0.5 font-semibold">
                <UserRound className="size-3 text-primary" />
                {genderLabel}
              </span>
              <span className="rounded-full bg-card px-2.5 py-0.5 font-medium">
                Tìm: {genderPrefLabel}
              </span>
            </div>
          </div>
        </div>
      </div>

      <CardContent className="space-y-4 p-5 pt-0">
        {/* Key logistics */}
        <div className="space-y-2.5 rounded-xl border border-border-soft bg-input/60 p-3.5">
          <div className="flex items-start gap-2.5 text-sm">
            <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
            <span
              className={cn(
                "min-w-0 flex-1 font-medium",
                provinceName || wardName
                  ? "text-foreground"
                  : "text-muted-foreground"
              )}
            >
              {locationText}
            </span>
          </div>

          <div className="flex items-center gap-2.5 text-sm">
            <Wallet className="size-4 shrink-0 text-primary" />
            <span className="font-bold text-primary-dark">{budgetText}</span>
          </div>

          {moveInText && (
            <div className="flex items-center gap-2.5 text-xs text-accent-foreground">
              <Calendar className="size-3.5 shrink-0 text-primary" />
              <span>Dự kiến chuyển vào: {moveInText}</span>
            </div>
          )}
        </div>

        {/* Lifestyle vibe tags */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground">
            Thẻ lối sống hiển thị
          </p>
          <div className="flex flex-wrap gap-1.5 text-xs font-semibold">
            <span className="rounded-full bg-secondary px-3 py-1 text-secondary-foreground">
              {sleepLabel}
            </span>
            <span className="rounded-full bg-mint px-3 py-1 text-success-foreground">
              {cleanliness.label}
            </span>
            <span className="rounded-full bg-lavender px-3 py-1 text-primary-dark">
              {values.smoking ? "Có hút thuốc" : "Không hút thuốc"}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-sky px-3 py-1 text-primary-dark">
              <PawPrint className="size-3" />
              {petBadgeText}
            </span>
          </div>
        </div>

        {/* Bio preview */}
        <div className="space-y-1.5 border-t border-border-soft pt-3.5">
          <p className="text-xs font-semibold text-muted-foreground">
            Giới thiệu bản thân
          </p>
          {bioText ? (
            <p className="line-clamp-4 text-sm leading-relaxed whitespace-pre-line text-foreground">
              {bioText}
            </p>
          ) : (
            <p className="text-xs leading-relaxed text-muted-foreground italic">
              Thêm đôi dòng giới thiệu về tính cách, nghề nghiệp và thói quen
              sinh hoạt để tăng khả năng ghép đôi phù hợp.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
