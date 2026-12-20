"use client";

import dayjs from "dayjs";
import {
  AlertCircle,
  AlertTriangle,
  Calendar,
  Check,
  Cigarette,
  CigaretteOff,
  MapPin,
  PawPrint,
  RefreshCw,
  SlidersHorizontal,
  Sparkles,
  UserRound,
  Utensils,
  Volume2,
  Users,
  Wallet,
  SendHorizonal,
  MessageCircleHeart,
  Moon,
} from "lucide-react";

import { UserAvatar } from "@/components/shared/UserAvatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ApiError } from "@/lib/api/api-error";
import { cn, getNameInitials } from "@/lib/utils";

import { useMatchCompatibility } from "../../hooks/useRoommateMatches";
import type { MatchBreakdown, RankedMatchItem } from "../../roommates.types";
import {
  DEALBREAKER_LABELS,
  MATCH_BREAKDOWN_ITEMS,
  MATCH_HIGHLIGHT_META,
  SLEEP_SCHEDULE_OPTIONS,
  formatBudgetRange,
  formatVietnameseDate,
  getAvatarToneClass,
  getCleanlinessInfo,
  getGenderLabel,
  getGenderPreferenceLabel,
  getGuestFrequencyInfo,
  getMatchScoreTier,
  getNoiseToleranceInfo,
  getPetBadgeText,
  getRoommateDisplayName,
  getSocialLevelInfo,
} from "../../roommateProfile.constants";

interface RoommateDetailDialogProps {
  item: RankedMatchItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenSendConnect: () => void;
}

const BREAKDOWN_WEIGHT_MAP: Record<keyof MatchBreakdown, string> =
  MATCH_BREAKDOWN_ITEMS.reduce(
    (acc, item) => {
      acc[item.key] = item.weightLabel;
      return acc;
    },
    {} as Record<keyof MatchBreakdown, string>
  );

export default function RoommateDetailDialog({
  item,
  open,
  onOpenChange,
  onOpenSendConnect,
}: RoommateDetailDialogProps) {
  const profileId = item?.profile.id ?? null;

  const {
    data: compatibility,
    isLoading: isLoadingCompatibility,
    isError: isCompatibilityError,
    error: compatibilityError,
    refetch: refetchCompatibility,
  } = useMatchCompatibility(profileId, open && Boolean(profileId));

  if (!item) return null;

  const { profile } = item;
  const effectiveScore = compatibility?.score ?? item.score;
  const effectiveHighlights =
    compatibility?.matchedHighlights ?? item.matchedHighlights;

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
  const noiseTolerance = getNoiseToleranceInfo(profile.noiseTolerance);
  const guestFrequency = getGuestFrequencyInfo(profile.guestFrequency);
  const socialLevel = getSocialLevelInfo(profile.socialLevel);
  const sleepOption = SLEEP_SCHEDULE_OPTIONS.find(
    (opt) => opt.value === profile.sleepSchedule
  );
  const petText = getPetBadgeText(profile.petFriendly, profile.petType);
  const updatedLabel = profile.updatedAt
    ? dayjs(profile.updatedAt).format("DD/MM/YYYY")
    : null;

  const errorMessage =
    compatibilityError instanceof ApiError
      ? compatibilityError.message
      : "Không thể tải phân tích chi tiết độ tương hợp lúc này.";

  const getCriterionScore = (key: keyof MatchBreakdown) => {
    if (!compatibility) return null;
    const rawValue = compatibility.breakdown[key] ?? 0;
    const value = Math.max(0, Math.min(100, Math.round(rawValue)));
    return {
      value,
      tier: getMatchScoreTier(value),
    };
  };

  const renderScoreValue = (key: keyof MatchBreakdown) => {
    if (isLoadingCompatibility) {
      return (
        <span className="h-4 w-9 shrink-0 animate-pulse rounded bg-accent" />
      );
    }
    const scoreInfo = getCriterionScore(key);
    if (!scoreInfo) return null;
    return (
      <span
        className={cn(
          "shrink-0 text-xs font-extrabold",
          scoreInfo.tier.accentTextClass
        )}
      >
        {scoreInfo.value}/100
      </span>
    );
  };

  const renderScoreBar = (key: keyof MatchBreakdown) => {
    if (isLoadingCompatibility) {
      return (
        <div className="mt-auto pt-2.5">
          <div className="h-1.5 w-full animate-pulse rounded-full bg-accent" />
        </div>
      );
    }
    const scoreInfo = getCriterionScore(key);
    if (!scoreInfo) return null;
    return (
      <div className="mt-auto pt-2.5">
        <div className="h-1.5 overflow-hidden rounded-full bg-accent">
          <div
            className={cn(
              "h-full rounded-full transition-all duration-500",
              scoreInfo.tier.barClass
            )}
            style={{ width: `${scoreInfo.value}%` }}
          />
        </div>
      </div>
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] gap-0 overflow-hidden rounded-2xl border border-border-soft bg-card p-0 sm:max-w-3xl">
        {/* Scrollable inner wrapper */}
        <div className="max-h-[calc(90vh-4.5rem)] overflow-y-auto scrollbar-none">
          {/* Header with pastel atmosphere */}
          <div className="relative overflow-hidden border-b border-border-soft bg-muted/50 px-6 pt-6 pb-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 right-12 size-36 rounded-full bg-lavender/65 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 left-6 size-32 rounded-full bg-mint/55 blur-2xl"
            />

            <DialogHeader className="relative pr-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-3.5">
                  {profile.user?.avatarUrl ? (
                    <UserAvatar
                      src={profile.user.avatarUrl}
                      fallback={displayName}
                      classname="size-14 shrink-0 ring-3 ring-card"
                    />
                  ) : (
                    <div
                      className={cn(
                        "flex size-14 shrink-0 items-center justify-center rounded-full text-base font-extrabold ring-3 ring-card",
                        avatarTone
                      )}
                    >
                      {hasUserName ? (
                        getNameInitials(profile.user?.fullName)
                      ) : (
                        <UserRound className="size-6" />
                      )}
                    </div>
                  )}

                  <div className="min-w-0 space-y-1">
                    <DialogTitle className="truncate text-lg sm:text-xl font-extrabold text-foreground">
                      {displayName}
                    </DialogTitle>

                    <DialogDescription className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-accent-foreground">
                      <span>Giới tính: {genderLabel}</span>
                      <span>•</span>
                      <span>Mong muốn: {genderPrefLabel}</span>
                      {updatedLabel && (
                        <>
                          <span>•</span>
                          <span>Cập nhật {updatedLabel}</span>
                        </>
                      )}
                    </DialogDescription>
                  </div>
                </div>

                <strong className="text-xl text-primary">
                  [{effectiveScore}%]
                </strong>
              </div>
            </DialogHeader>
          </div>

          <div className="space-y-10 p-6">
            {/* Key logistics */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="flex flex-col rounded-xl border border-border-soft bg-input/60 p-3.5">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                  <MapPin className="size-3.5 text-primary" />
                  Khu vực mong muốn
                </p>
                <p className="mt-2 text-sm font-bold text-foreground">
                  {locationText}
                </p>
              </div>

              <div className="flex flex-col rounded-xl border border-border-soft bg-input/60 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                    <Wallet className="size-3.5 text-primary" />
                    <span>
                      Ngân sách{" "}
                      <span className="font-normal">
                        ({BREAKDOWN_WEIGHT_MAP.budget})
                      </span>
                    </span>
                  </p>
                  {renderScoreValue("budget")}
                </div>
                <p className="mt-2 text-sm font-bold text-primary-dark">
                  {budgetText}
                </p>
                {renderScoreBar("budget")}
              </div>

              <div className="flex flex-col rounded-xl border border-border-soft bg-input/60 p-3.5">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                  <Calendar className="size-3.5 text-primary" />
                  Dự kiến chuyển vào
                </p>
                <p className="mt-2 text-sm font-bold text-foreground">
                  {moveInText ?? "Linh hoạt"}
                </p>
              </div>
            </div>

            {/* Matched highlights */}
            {effectiveHighlights.length > 0 && (
              <div className="space-y-3">
                <h4 className="flex items-center gap-1.5 text-sm font-bold text-foreground">
                  <Sparkles className="size-4 text-primary" />
                  Điểm tương đồng nổi bật giữa hai bạn
                </h4>
                <div className="flex flex-wrap gap-2 text-xs md:text-[13px] font-semibold">
                  {effectiveHighlights.map((code) => {
                    const meta = MATCH_HIGHLIGHT_META[code];
                    if (!meta) return null;
                    return (
                      <span
                        key={code}
                        className={cn(
                          "inline-flex items-center gap-2 rounded-full py-1 px-3",
                          meta.badgeClass
                        )}
                      >
                        <Check className="size-3.5" />
                        {meta.label}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Detailed lifestyle traits combined with compatibility weights & scores */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row justify-between gap-2">
                <h4 className="flex gap-1.5 text-sm font-bold text-foreground">
                  <SlidersHorizontal className="mt-0.5 size-4 text-primary" />
                  Phân tích độ tương đồng theo 9 tiêu chí
                </h4>
                {compatibility && (
                  <span className="text-sm font-semibold text-muted-foreground">
                    Tổng điểm: {compatibility.exactScore.toFixed(1)}%
                  </span>
                )}
              </div>

              {isCompatibilityError && (
                <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-border-soft bg-error/70 p-4 text-error-foreground sm:flex-row sm:items-center">
                  <div className="flex items-center gap-2.5 text-xs font-medium">
                    <AlertCircle className="size-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => refetchCompatibility()}
                    className="rounded-lg bg-card text-foreground"
                  >
                    <RefreshCw className="size-3.5" />
                    Thử lại
                  </Button>
                </div>
              )}

              {compatibility && compatibility.failedDealbreakers.length > 0 && (
                <div className="rounded-xl border border-border-soft bg-warning p-3.5 text-warning-foreground">
                  <p className="flex items-center gap-1.5 text-xs font-bold">
                    <AlertTriangle className="size-4 shrink-0" />
                    Lưu ý tiêu chí chưa khớp hoàn toàn
                  </p>
                  <ul className="mt-1.5 list-disc space-y-0.5 pl-5 text-xs">
                    {compatibility.failedDealbreakers.map((code) => (
                      <li key={code}>
                        {DEALBREAKER_LABELS[code] ?? code}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2">
                <div className="flex flex-col rounded-xl border border-border-soft bg-muted/40 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="flex items-center gap-1.5 font-semibold text-muted-foreground">
                      <Moon className="size-3.5 text-primary" />
                      Giờ giấc sinh hoạt{" "}
                      <span className="font-normal">
                        ({BREAKDOWN_WEIGHT_MAP.sleepSchedule})
                      </span>
                    </p>
                    {renderScoreValue("sleepSchedule")}
                  </div>
                  <p className="mt-1 text-sm font-bold text-foreground">
                    {sleepOption?.label ?? "Giờ giấc cân bằng"}
                  </p>
                  {sleepOption?.subtitle && (
                    <p className="mt-0.5 text-accent-foreground">
                      {sleepOption.subtitle}
                    </p>
                  )}
                  {renderScoreBar("sleepSchedule")}
                </div>

                <div className="flex flex-col rounded-xl border border-border-soft bg-muted/40 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="flex items-center gap-1.5 font-semibold text-muted-foreground">
                      <Sparkles className="size-3.5 text-primary" />
                      Mức độ gọn gàng ({profile.cleanlinessLevel}/5){" "}
                      <span className="font-normal">
                        ({BREAKDOWN_WEIGHT_MAP.cleanliness})
                      </span>
                    </p>
                    {renderScoreValue("cleanliness")}
                  </div>
                  <p className="mt-1 text-sm font-bold text-foreground">
                    {cleanliness.label}
                  </p>
                  <p className="mt-0.5 text-accent-foreground">
                    {cleanliness.description}
                  </p>
                  {renderScoreBar("cleanliness")}
                </div>

                <div className="flex flex-col rounded-xl border border-border-soft bg-muted/40 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="flex items-center gap-1.5 font-semibold text-muted-foreground">
                      {profile.smoking ? (
                        <Cigarette className="size-3.5 text-primary" />
                      ) : (
                        <CigaretteOff className="size-3.5 text-primary" />
                      )}
                      <span>
                        Hút thuốc{" "}
                        <span className="font-normal">
                          ({BREAKDOWN_WEIGHT_MAP.smoking})
                        </span>
                      </span>
                    </p>
                    {renderScoreValue("smoking")}
                  </div>
                  <p className="mt-1 text-sm font-bold text-foreground">
                    {profile.smoking ? "Có hút thuốc" : "Không hút thuốc"}
                  </p>
                  <p className="mt-0.5 text-accent-foreground">
                    {profile.acceptsSmoking
                      ? "Chấp nhận bạn cùng phòng hút thuốc"
                      : "Không muốn ở cùng người hút thuốc"}
                  </p>
                  {renderScoreBar("smoking")}
                </div>

                <div className="flex flex-col rounded-xl border border-border-soft bg-muted/40 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="flex items-center gap-1.5 font-semibold text-muted-foreground">
                      <PawPrint className="size-3.5 text-primary" />
                      <span>
                        Thú cưng{" "}
                        <span className="font-normal">
                          ({BREAKDOWN_WEIGHT_MAP.pet})
                        </span>
                      </span>
                    </p>
                    {renderScoreValue("pet")}
                  </div>
                  <p className="mt-1 text-sm font-bold text-foreground">
                    {petText}
                  </p>
                  <p className="mt-0.5 text-accent-foreground">
                    {profile.petFriendly
                      ? "Thoải mái sống chung với thú cưng"
                      : "Ưu tiên phòng không có thú cưng"}
                  </p>
                  {renderScoreBar("pet")}
                </div>

                <div className="flex flex-col rounded-xl border border-border-soft bg-muted/40 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="flex items-center gap-1.5 font-semibold text-muted-foreground">
                      <Volume2 className="size-3.5 text-primary" />
                      <span>
                        Mức chịu tiếng ồn ({profile.noiseTolerance}/5){" "}
                        <span className="font-normal">
                          ({BREAKDOWN_WEIGHT_MAP.noiseTolerance})
                        </span>
                      </span>
                    </p>
                    {renderScoreValue("noiseTolerance")}
                  </div>
                  <p className="mt-1 text-sm font-bold text-foreground">
                    {noiseTolerance.label}
                  </p>
                  <p className="mt-0.5 text-accent-foreground">
                    {noiseTolerance.description}
                  </p>
                  {renderScoreBar("noiseTolerance")}
                </div>

                <div className="flex flex-col rounded-xl border border-border-soft bg-muted/40 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="flex items-center gap-1.5 font-semibold text-muted-foreground">
                      <Users className="size-3.5 text-primary" />
                      <span>
                        Tần suất tiếp khách ({profile.guestFrequency}/5){" "}
                        <span className="font-normal">
                          ({BREAKDOWN_WEIGHT_MAP.guestFrequency})
                        </span>
                      </span>
                    </p>
                    {renderScoreValue("guestFrequency")}
                  </div>
                  <p className="mt-1 text-sm font-bold text-foreground">
                    {guestFrequency.label}
                  </p>
                  <p className="mt-0.5 text-accent-foreground">
                    {guestFrequency.description}
                  </p>
                  {renderScoreBar("guestFrequency")}
                </div>

                <div className="flex flex-col rounded-xl border border-border-soft bg-muted/40 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="flex items-center gap-1.5 font-semibold text-muted-foreground">
                      <MessageCircleHeart className="size-3.5 text-primary" />
                      Mức độ giao tiếp ({profile.socialLevel}/5){" "}
                      <span className="font-normal">
                        ({BREAKDOWN_WEIGHT_MAP.socialLevel})
                      </span>
                    </p>
                    {renderScoreValue("socialLevel")}
                  </div>
                  <p className="mt-1 text-sm font-bold text-foreground">
                    {socialLevel.label}
                  </p>
                  <p className="mt-0.5 text-accent-foreground">
                    {socialLevel.description}
                  </p>
                  {renderScoreBar("socialLevel")}
                </div>

                <div className="flex flex-col rounded-xl border border-border-soft bg-muted/40 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="flex items-center gap-1.5 font-semibold text-muted-foreground">
                      <Utensils className="size-3.5 text-primary" />
                      <span>
                        Thói quen nấu ăn{" "}
                        <span className="font-normal">
                          ({BREAKDOWN_WEIGHT_MAP.cooking})
                        </span>
                      </span>
                    </p>
                    {renderScoreValue("cooking")}
                  </div>
                  <p className="mt-1 text-sm font-bold text-foreground">
                    {profile.cooks
                      ? "Thường xuyên nấu ăn tại nhà"
                      : "Ít nấu ăn / ăn ngoài"}
                  </p>
                  {renderScoreBar("cooking")}
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="space-y-3 border-t border-border-soft py-6">
              <h4 className="text-sm font-bold text-foreground">
                Giới thiệu bản thân
              </h4>
              {profile.bio?.trim() ? (
                <p className="text-sm leading-relaxed whitespace-pre-line text-accent-foreground">
                  {profile.bio.trim()}
                </p>
              ) : (
                <p className="text-xs text-muted-foreground italic">
                  Người dùng này chưa thêm phần giới thiệu chi tiết.
                </p>
              )}
            </div>
          </div>
        </div>

        <DialogFooter className="mx-0 mb-0 flex-row items-center justify-between gap-2 border-t border-border-soft bg-muted/40 px-6 py-3.5">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="h-10 rounded-xl px-5 font-bold"
          >
            Đóng
          </Button>
          <Button
            type="button"
            onClick={() => onOpenSendConnect()}
            className="h-10 rounded-xl px-5 font-bold"
          >
            Gửi kết nối
            <SendHorizonal />
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
