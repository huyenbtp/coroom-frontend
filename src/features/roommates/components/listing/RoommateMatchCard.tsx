"use client";

import dayjs from "dayjs";
import {
  ArrowUpRight,
  Calendar,
  Cigarette,
  CigaretteOff,
  Crown,
  MapPin,
  PawPrint,
  UserRound,
  Wallet,
} from "lucide-react";

import { UserAvatar } from "@/components/shared/UserAvatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn, getNameInitials } from "@/lib/utils";

import { type RankedMatchItem } from "../../roommates.types";
import {
  MATCH_HIGHLIGHT_META,
  formatBudgetRange,
  formatVietnameseDate,
  getAvatarToneClass,
  getCleanlinessInfo,
  getGenderLabel,
  getGenderPreferenceLabel,
  getMatchScoreTier,
  getPetBadgeText,
  getRoommateDisplayName,
  getSleepScheduleLabel,
} from "../../roommateProfile.constants";

interface RoommateMatchCardProps {
  item: RankedMatchItem;
  rank?: number;
  onViewDetail: (item: RankedMatchItem) => void;
}

export default function RoommateMatchCard({
  item,
  rank,
  onViewDetail,
}: RoommateMatchCardProps) {
  const { profile, score, matchedHighlights } = item;
  const tier = getMatchScoreTier(score);

  const hasUserName = Boolean(profile.user?.fullName?.trim());
  const displayName = getRoommateDisplayName(profile);
  const avatarTone = getAvatarToneClass(profile.id);
  const genderLabel = getGenderLabel(profile.gender);
  const genderPrefLabel = getGenderPreferenceLabel(profile.genderPreference);
  const locationText = [profile.wardName, profile.provinceName]
    .filter((part) => part?.trim())
    .join(", ");
  const budgetText = formatBudgetRange(profile.budgetMin, profile.budgetMax);
  const moveInText = formatVietnameseDate(profile.moveInDate);
  const cleanliness = getCleanlinessInfo(profile.cleanlinessLevel);
  const sleepLabel = getSleepScheduleLabel(profile.sleepSchedule);
  const petText = getPetBadgeText(profile.petFriendly, profile.petType);
  const bioText = profile.bio?.trim();
  const updatedLabel = profile.updatedAt
    ? dayjs(profile.updatedAt).format("DD/MM/YYYY")
    : null;

  return (
    <Card className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border-soft bg-card py-0 shadow transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40">
      {/* Header band with rank, identity & score ring */}
      <div className="relative overflow-hidden border-b border-border-soft bg-muted/45 px-5 pt-4 pb-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-8 -right-8 size-28 rounded-full bg-lavender/50 blur-xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 left-8 size-24 rounded-full bg-mint/45 blur-xl"
        />

        <div className="relative flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1 space-y-2.5">
            {/* Rank & compatibility tier badges */}
            <div className="flex flex-wrap items-center gap-1.5">
              {rank !== undefined && rank <= 3 && (
                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold",
                    rank === 1
                      ? "bg-warning text-warning-foreground"
                      : "bg-secondary text-secondary-foreground"
                  )}
                >
                  {rank === 1 && <Crown className="size-3" />}
                  Top #{rank}
                </span>
              )}
              <span
                className={cn(
                  "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold",
                  tier.badgeClass
                )}
              >
                {tier.label}
              </span>
            </div>

            {/* Avatar + Name */}
            <div className="flex items-center gap-3">
              {profile.user?.avatarUrl ? (
                <UserAvatar
                  src={profile.user.avatarUrl}
                  fallback={displayName}
                  classname="size-12 shrink-0 ring-2 ring-card"
                />
              ) : (
                <div
                  className={cn(
                    "flex size-12 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ring-2 ring-card",
                    avatarTone
                  )}
                >
                  {hasUserName ? (
                    getNameInitials(profile.user?.fullName)
                  ) : (
                    <UserRound className="size-5" />
                  )}
                </div>
              )}

              <div className="min-w-0 flex-1">
                <h3 className="truncate text-base font-extrabold text-foreground">
                  {displayName}
                </h3>
                <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs">
                  {hasUserName && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-border-soft bg-card px-2 py-0.5 font-semibold text-foreground">
                      <UserRound className="size-3 text-primary" />
                      {genderLabel}
                    </span>
                  )}
                  <span className="rounded-full border border-border-soft bg-card px-2 py-0.5 font-medium text-accent-foreground">
                    Tìm: {genderPrefLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <strong className="text-xl text-primary">[{score}%]</strong>
        </div>
      </div>

      {/* Main Content */}
      <CardContent className="flex flex-1 flex-col gap-6 p-5 pt-2">
        {/* Location, budget, move-in logistics */}
        <div className="space-y-2 rounded-xl border border-border-soft bg-input/60 p-3.5">
          <div className="flex items-start gap-2.5 text-sm">
            <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
            <span className="min-w-0 flex-1 font-semibold text-foreground">
              {locationText || "Chưa cập nhật khu vực"}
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

        {/* Matched Highlights from Matching Engine 
        {matchedHighlights.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {matchedHighlights.map((code) => {
              const meta = MATCH_HIGHLIGHT_META[code];
              if (!meta) return null;
              return (
                <span
                  key={code}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs md:text-[13px] font-semibold",
                    meta.badgeClass
                  )}
                >
                  {meta.label}
                </span>
              );
            })}
          </div>
        )}

        {/* Lifestyle snapshot */}
        <div className="flex flex-wrap gap-2 text-xs md:text-[13px] font-semibold">
          <span className="bg-secondary py-1 px-3 rounded-full">
            {sleepLabel}
          </span>
          <span className="bg-lavender py-1 px-3 rounded-full">
            {cleanliness.label}
          </span>
          <span className="inline-flex items-center gap-2 bg-mint py-1 px-3 rounded-full">
            {profile.smoking ? (
              <Cigarette className="size-3.5 text-muted-foreground" />
            ) : (
              <CigaretteOff className="size-3.5 text-success-foreground" />
            )}
            {profile.smoking ? "Có hút thuốc" : "Không hút thuốc"}
          </span>
          <span className="inline-flex items-center gap-2 bg-pink py-1 px-3 rounded-full">
            <PawPrint className="size-3.5" />
            {petText}
          </span>
          {profile.cooks && (
            <span className="bg-warning py-1 px-3 rounded-full">
               Thích nấu ăn
            </span>
          )}
        </div>

        {/* Bio preview */}
        {bioText && (
          <p className="line-clamp-3 border-t border-border-soft pt-4 text-xs leading-relaxed text-accent-foreground">
            {bioText}
          </p>
        )}

        {/* Action footer */}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-border-soft pt-4">
          {updatedLabel && (
            <span className="text-[11px] font-medium text-muted-foreground">
              Cập nhật {updatedLabel}
            </span>
          )}
          <Button
            type="button"
            onClick={() => onViewDetail(item)}
            className="ml-auto h-10 rounded-xl px-4 text-sm font-bold"
          >
            Xem độ tương hợp
            <ArrowUpRight className="size-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
