"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowDownWideNarrow,
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Filter,
  History,
  Loader2,
  MapPin,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  SlidersHorizontal,
  UserRound,
  Users,
  Wallet,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useSession } from "@/features/auth/hooks/useSession";
import { ApiError } from "@/lib/api/api-error";
import { cn, updateQueryParams } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth.store";

import { useRoommateRecommendations } from "../../hooks/useRoommateMatches";
import {
  useMyRoommateProfile,
  useUpdateRoommateProfile,
} from "../../hooks/useRoommateProfile";
import { isRoommateProfileNotFoundError } from "../../roommates.api";
import type { RankedMatchItem } from "../../roommates.types";
import {
  MIN_SCORE_FILTER_OPTIONS,
  formatBudgetRange,
  getGenderLabel,
  getGenderPreferenceLabel,
  getSleepScheduleLabel,
} from "../../roommateProfile.constants";
import NoProfilePrompt from "./NoProfilePrompt";
import RoommateDetailDialog from "./RoommateDetailDialog";
import RoommateMatchCard from "./RoommateMatchCard";
import RoommatesPageSkeleton from "./RoommatesPageSkeleton";
import SendConnectDialog from "./SendConnectDialog";

const PAGE_SIZE = 12;

function parsePageParam(raw: string | null): number {
  const num = Number(raw);
  return Number.isInteger(num) && num >= 1 ? num : 1;
}

function parseMinScoreParam(raw: string | null): number {
  const num = Number(raw);
  if (!Number.isInteger(num) || num < 0 || num > 100) return 0;
  return num;
}

export default function RoommatesPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const { user: storeUser } = useAuthStore();
  const {
    user: sessionUser,
    isLoading: isLoadingSession,
    isAuthenticated,
  } = useSession();

  const currentUser = sessionUser ?? storeUser;
  const isSeeker = isAuthenticated && currentUser?.role === "SEEKER";

  const page = parsePageParam(searchParams.get("page"));
  const minScore = parseMinScoreParam(searchParams.get("minScore"));
  const strictBudget = searchParams.get("strictBudget") === "true";

  const [selectedMatch, setSelectedMatch] = useState<RankedMatchItem | null>(
    null
  );
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isConnectOpen, setIsConnectOpen] = useState(false);
  const [resumeError, setResumeError] = useState<string | null>(null);

  const {
    data: myProfile,
    isLoading: isLoadingProfile,
    isError: isProfileError,
    error: profileError,
    refetch: refetchProfile,
  } = useMyRoommateProfile(isSeeker);

  const { mutate: updateMyProfile, isPending: isResumingFinding } =
    useUpdateRoommateProfile();

  const canFetchRecommendations = Boolean(isSeeker && myProfile?.isFinding);

  const recommendationQuery = useMemo(
    () => ({
      page,
      limit: PAGE_SIZE,
      ...(minScore > 0 ? { minScore } : {}),
      ...(strictBudget ? { strictBudget: true } : {}),
    }),
    [page, minScore, strictBudget]
  );

  const {
    data: recommendationsData,
    isLoading: isLoadingRecommendations,
    isFetching: isFetchingRecommendations,
    isError: isRecommendationsError,
    error: recommendationsError,
    refetch: refetchRecommendations,
  } = useRoommateRecommendations(recommendationQuery, canFetchRecommendations);

  // Nếu hồ sơ vừa bị xóa ở nơi khác và API recommendations trả về not found -> đồng bộ lại myProfile
  useEffect(() => {
    if (
      isRecommendationsError &&
      isRoommateProfileNotFoundError(recommendationsError)
    ) {
      refetchProfile();
    }
  }, [isRecommendationsError, recommendationsError, refetchProfile]);

  const total = recommendationsData?.meta.total ?? 0;
  const totalPages = recommendationsData?.meta.totalPages ?? 0;
  const hasActiveFilters = minScore > 0 || strictBudget;

  // Nếu số trang trên URL vượt quá tổng số trang hiện có -> tự động đưa về trang hợp lệ cuối cùng
  useEffect(() => {
    if (!isLoadingRecommendations && totalPages > 0 && page > totalPages) {
      const nextQuery = updateQueryParams(searchParams, {
        page: totalPages > 1 ? totalPages : null,
      });
      router.replace(nextQuery ? `?${nextQuery}` : "/roommates", {
        scroll: false,
      });
    }
  }, [isLoadingRecommendations, totalPages, page, searchParams, router]);

  const updateFilters = (
    updates: Record<string, string | number | null>,
    scrollToTop = false
  ) => {
    const nextQuery = updateQueryParams(searchParams, updates);
    router.replace(nextQuery ? `?${nextQuery}` : "/roommates", {
      scroll: scrollToTop,
    });
  };

  const handleSelectMinScore = (value: number) => {
    updateFilters({
      minScore: value > 0 ? value : null,
      page: null,
    });
  };

  const handleToggleStrictBudget = () => {
    updateFilters({
      strictBudget: strictBudget ? null : "true",
      page: null,
    });
  };

  const handleResetFilters = () => {
    updateFilters({
      minScore: null,
      strictBudget: null,
      page: null,
    });
  };

  const handleGoToPage = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(totalPages || 1, nextPage));
    updateFilters(
      { page: clamped > 1 ? clamped : null },
      true
    );
  };

  const handleResumeFinding = () => {
    setResumeError(null);
    updateMyProfile(
      { isFinding: true },
      {
        onError: (error) => {
          const message =
            error instanceof ApiError
              ? error.message
              : "Không thể bật lại trạng thái tìm roommate lúc này. Vui lòng thử lại.";
          setResumeError(message);
        },
      }
    );
  };

  const handleViewDetail = (item: RankedMatchItem) => {
    setSelectedMatch(item);
    setIsDetailOpen(true);
  };

  // Trạng thái đang tải phiên đăng nhập hoặc hồ sơ roommate của người dùng
  if (isLoadingSession || (isSeeker && isLoadingProfile)) {
    return <RoommatesPageSkeleton />;
  }

  // Chưa đăng nhập: AuthSync sẽ điều hướng sang /login-required
  if (!currentUser) {
    return null;
  }

  // Không phải vai trò SEEKER
  if (currentUser.role !== "SEEKER") {
    return (
      <div className="mx-auto mt-8 mb-16 max-w-xl">
        <Card className="border-border-soft py-8 shadow">
          <CardContent className="flex flex-col items-center gap-4 px-6 text-center">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-lavender text-primary-dark">
              <ShieldAlert className="size-7" />
            </div>
            <div className="space-y-1.5">
              <h1 className="text-xl font-extrabold text-foreground">
                Tính năng dành riêng cho Người tìm phòng
              </h1>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Tài khoản hiện tại của bạn đang có vai trò{" "}
                <strong className="font-semibold text-foreground">
                  {currentUser.role === "LANDLORD"
                    ? "Chủ trọ"
                    : "Quản trị viên"}
                </strong>
                . Tính năng đề xuất bạn cùng phòng chỉ khả dụng với tài khoản
                Người tìm phòng (Seeker).
              </p>
            </div>
            <div className="mt-2 flex flex-wrap justify-center gap-3">
              <Button asChild variant="outline" className="h-10 rounded-xl px-5">
                <Link href="/home">Về trang chủ</Link>
              </Button>
              <Button asChild className="h-10 rounded-xl px-5">
                <Link href="/rooms">Khám phá phòng trọ</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Lỗi khi kiểm tra hồ sơ roommate
  if (isProfileError) {
    const errorMessage =
      profileError instanceof ApiError
        ? profileError.message
        : "Không thể kiểm tra hồ sơ roommate lúc này. Vui lòng thử lại.";

    return (
      <div className="mx-auto mt-8 mb-16 max-w-xl">
        <Card className="border-border-soft py-8 shadow">
          <CardContent className="flex flex-col items-center gap-4 px-6 text-center">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-error text-error-foreground">
              <AlertCircle className="size-7" />
            </div>
            <div className="space-y-1.5">
              <h1 className="text-xl font-extrabold text-foreground">
                Không thể tải trang tìm roommate
              </h1>
              <p className="text-sm text-muted-foreground">{errorMessage}</p>
            </div>
            <Button
              type="button"
              onClick={() => refetchProfile()}
              className="mt-2 h-11 rounded-xl px-6 font-bold"
            >
              <RefreshCw className="size-4" />
              Thử lại
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const hasProfile = Boolean(myProfile);
  const isFindingActive = Boolean(myProfile?.isFinding);
  const rangeStart = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const rangeEnd = Math.min(page * PAGE_SIZE, total);

  return (
    <div className="mt-2 mb-14 space-y-6">
      {/* Header Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-border-soft bg-card p-6 shadow sm:p-7">
        {/* Decorative pastel blurs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 right-16 size-48 rounded-full bg-lavender/75 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -bottom-14 size-44 rounded-full bg-mint/80 blur-2xl"
        />

        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2.5">
            {/* Status pill */}
            <div className="flex flex-wrap items-center gap-2">
              {hasProfile ? (
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold",
                    isFindingActive
                      ? "bg-success text-success-foreground"
                      : "bg-warning text-warning-foreground"
                  )}
                >
                  <span
                    className={cn(
                      "size-2 rounded-full",
                      isFindingActive ? "bg-success1" : "bg-warning-accent"
                    )}
                  />
                  {isFindingActive
                    ? "Hồ sơ đang bật tìm kiếm"
                    : "Hồ sơ đang tạm ẩn"}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-lavender px-3 py-1 text-xs font-bold">
                  Chưa tạo hồ sơ roommate
                </span>
              )}
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              Tìm roommate <span className="text-primary">hợp vibe</span> với bạn
            </h1>

            <p className="max-w-2xl text-xs leading-relaxed text-accent-foreground sm:text-sm">
              {hasProfile
                ? "Danh sách bạn cùng phòng đề xuất được xếp hạng từ điểm tương hợp cao nhất dựa trên khu vực, ngân sách và lối sống trong hồ sơ của bạn."
                : "Hoàn thiện hồ sơ roommate của bạn để hệ thống tự động tính điểm tương hợp và gợi ý những người bạn cùng phòng phù hợp nhất."}
            </p>
          </div>

          {/* CTA buttons navigating to connections history & user's own roommate profile */}
          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-xl px-4 font-semibold"
            >
              <Link href="/connections">
                <History className="size-4" />
                Tất cả kết nối
              </Link>
            </Button>
            <Button
              asChild
              className="h-11 px-5"
            >
              <Link href="/roommates/profile">
                <UserRound className="size-4" />
                Xem hồ sơ của tôi
              </Link>
            </Button>
          </div>
        </div>

        {/* User's current matching criteria summary strip */}
        {myProfile && (
          <div className="relative mt-5 flex flex-wrap items-center gap-2 border-t border-border-soft pt-4 text-xs">
            <span className="font-bold text-muted-foreground">
              Tiêu chí của bạn:
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border-soft bg-input/75 px-3 py-1 font-semibold text-foreground">
              <MapPin className="size-3.5 text-primary" />
              {myProfile.wardName}, {myProfile.provinceName}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border-soft bg-input/75 px-3 py-1 font-semibold text-primary-dark">
              <Wallet className="size-3.5 text-primary" />
              {formatBudgetRange(myProfile.budgetMin, myProfile.budgetMax)}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border-soft bg-input/75 px-3 py-1 font-medium text-accent-foreground">
              <Users className="size-3.5 text-primary" />
              {getGenderLabel(myProfile.gender)} · Tìm:{" "}
              {getGenderPreferenceLabel(myProfile.genderPreference)}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border-soft bg-input/75 px-3 py-1 font-medium text-accent-foreground">
              <CalendarClock className="size-3.5 text-primary" />
              {getSleepScheduleLabel(myProfile.sleepSchedule)}
            </span>
          </div>
        )}
      </section>

      {/* Branch 1: User has NOT created a roommate profile yet */}
      {!hasProfile && <NoProfilePrompt />}

      {/* Branch 2: User has a profile, but isFinding === false (paused) */}
      {myProfile && !myProfile.isFinding && (
        <Card className="overflow-hidden rounded-2xl border border-border-soft bg-card py-0 shadow">
          <CardContent className="flex flex-col items-center gap-4 px-6 py-10 text-center sm:px-10">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-warning text-warning-foreground">
              <EyeOff className="size-7" />
            </div>

            <div className="max-w-lg space-y-1.5">
              <h2 className="text-xl font-extrabold text-foreground">
                Hồ sơ roommate của bạn đang tạm ẩn
              </h2>
              <p className="text-sm leading-relaxed text-accent-foreground">
                Khi hồ sơ ở trạng thái tạm ẩn, hệ thống sẽ tạm ngừng tính điểm
                tương hợp và không hiển thị danh sách đề xuất. Hãy bật lại trạng
                thái tìm kiếm để xem các bạn cùng phòng phù hợp ngay.
              </p>
            </div>

            {resumeError && (
              <div className="flex items-center gap-2 rounded-xl bg-error px-4 py-2.5 text-xs font-semibold text-error-foreground">
                <AlertCircle className="size-4 shrink-0" />
                <span>{resumeError}</span>
              </div>
            )}

            <div className="mt-1 flex flex-wrap items-center justify-center gap-3">
              <Button
                type="button"
                onClick={handleResumeFinding}
                disabled={isResumingFinding}
                className="h-11 rounded-xl px-6 text-sm font-bold"
              >
                {isResumingFinding ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Eye className="size-4" />
                )}
                {isResumingFinding
                  ? "Đang bật tìm kiếm..."
                  : "Bật tìm roommate ngay"}
              </Button>

              <Button
                asChild
                variant="outline"
                className="h-11 rounded-xl px-5 text-sm font-semibold"
              >
                <Link href="/roommates/profile">Chỉnh sửa hồ sơ</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Branch 3: Active profile -> Filter Bar & Ranked Recommendations */}
      {isFindingActive && (
        <>
          {/* Filter & Control Bar */}
          <section className="rounded-2xl border border-border-soft bg-card p-4 shadow">
            <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
              {/* Minimum matching score filter pills */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
                  <Filter className="size-3.5 text-primary" />
                  Độ tương hợp tối thiểu:
                </span>

                <div className="flex flex-wrap items-center gap-1.5">
                  {MIN_SCORE_FILTER_OPTIONS.map((option) => {
                    const isSelected = minScore === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => handleSelectMinScore(option.value)}
                        className={cn(
                          "cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
                          isSelected
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-accent-foreground hover:bg-secondary hover:text-secondary-foreground"
                        )}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Strict budget toggle & utility buttons */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleStrictBudget}
                  aria-pressed={strictBudget}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors",
                    strictBudget
                      ? "border-primary bg-secondary text-secondary-foreground"
                      : "border-border-soft bg-background text-accent-foreground hover:bg-muted"
                  )}
                >
                  <SlidersHorizontal className="size-3.5" />
                  Khớp ngân sách tuyệt đối
                </button>

                {hasActiveFilters && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleResetFilters}
                    className="h-9 rounded-xl px-3 text-xs font-semibold text-muted-foreground hover:text-foreground"
                  >
                    <RotateCcw className="size-3.5" />
                    Đặt lại
                  </Button>
                )}

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => refetchRecommendations()}
                  disabled={isFetchingRecommendations}
                  className="h-9 rounded-xl px-3 text-xs font-semibold"
                >
                  <RefreshCw
                    className={cn(
                      "size-3.5",
                      isFetchingRecommendations && "animate-spin"
                    )}
                  />
                  Làm mới
                </Button>
              </div>
            </div>
          </section>

          {/* Results summary & sort indicator */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <h2 className="text-lg font-extrabold tracking-tight text-foreground sm:text-xl">
                {isLoadingRecommendations ? (
                  "Đang tìm roommate phù hợp..."
                ) : (
                  <>
                    Tìm thấy{" "}
                    <span className="text-primary">{total}</span> roommate đề
                    xuất
                  </>
                )}
              </h2>
              {!isLoadingRecommendations && total > 0 && (
                <p className="text-xs font-medium text-muted-foreground">
                  Hiển thị {rangeStart}–{rangeEnd} trong tổng số {total} ứng
                  viên phù hợp
                </p>
              )}
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-xl border border-border-soft bg-card px-3 py-1.5 text-xs font-bold text-accent-foreground">
              <ArrowDownWideNarrow className="size-3.5 text-primary" />
              Sắp xếp: Matching score cao nhất
            </span>
          </div>

          {/* Recommendations Grid / Loading / Error / Empty States */}
          {isLoadingRecommendations ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-96 animate-pulse rounded-2xl border border-border-soft bg-muted/60"
                />
              ))}
            </div>
          ) : isRecommendationsError ? (
            <Card className="rounded-2xl border border-border-soft bg-card py-8 shadow">
              <CardContent className="flex flex-col items-center gap-3.5 px-6 text-center">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-error text-error-foreground">
                  <AlertCircle className="size-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-extrabold text-foreground">
                    Không thể tải danh sách roommate đề xuất
                  </h3>
                  <p className="max-w-md text-sm text-muted-foreground">
                    {recommendationsError instanceof ApiError
                      ? recommendationsError.message
                      : "Đã xảy ra lỗi khi tải danh sách gợi ý. Vui lòng thử lại."}
                  </p>
                </div>
                <Button
                  type="button"
                  onClick={() => refetchRecommendations()}
                  className="mt-1 h-10 rounded-xl px-5 font-bold"
                >
                  <RefreshCw className="size-4" />
                  Thử lại
                </Button>
              </CardContent>
            </Card>
          ) : recommendationsData?.data.length === 0 ? (
            <Card className="rounded-2xl border border-border-soft bg-card py-10 shadow">
              <CardContent className="flex flex-col items-center gap-4 px-6 text-center">
                <div className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-primary">
                  <Users className="size-7" />
                </div>

                {hasActiveFilters ? (
                  <>
                    <div className="max-w-md space-y-1.5">
                      <h3 className="text-lg font-extrabold text-foreground">
                        Không có roommate nào khớp bộ lọc hiện tại
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Hãy thử hạ ngưỡng điểm tương hợp tối thiểu hoặc tắt chế
                        độ khớp ngân sách tuyệt đối để xem thêm ứng viên.
                      </p>
                    </div>
                    <Button
                      type="button"
                      onClick={handleResetFilters}
                      className="h-10 rounded-xl px-5 font-bold"
                    >
                      <RotateCcw className="size-4" />
                      Đặt lại bộ lọc
                    </Button>
                  </>
                ) : (
                  <>
                    <div className="max-w-lg space-y-1.5">
                      <h3 className="text-lg font-extrabold text-foreground">
                        Chưa có roommate đề xuất phù hợp lúc này
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        Hệ thống hiện ghép đôi theo đúng khu vực phường/xã, ngân
                        sách, ưu tiên giới tính và các tiêu chí bắt buộc như hút
                        thuốc, thú cưng. Bạn có thể mở rộng khoảng ngân sách
                        hoặc cập nhật hồ sơ để nhận nhiều gợi ý hơn.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-2.5">
                      <Button
                        asChild
                        className="h-10 rounded-xl px-5 font-bold"
                      >
                        <Link href="/roommates/profile">
                          Điều chỉnh hồ sơ roommate
                        </Link>
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => refetchRecommendations()}
                        className="h-10 rounded-xl px-5 font-semibold"
                      >
                        <RefreshCw className="size-4" />
                        Kiểm tra lại
                      </Button>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          ) : (
            <div
              className={cn(
                "space-y-8 transition-opacity",
                isFetchingRecommendations && "opacity-60"
              )}
            >
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {recommendationsData?.data.map((item, index) => (
                  <RoommateMatchCard
                    key={item.profile.id}
                    item={item}
                    rank={(page - 1) * PAGE_SIZE + index + 1}
                    onViewDetail={handleViewDetail}
                  />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-3 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={page <= 1}
                    onClick={() => handleGoToPage(page - 1)}
                    className="h-9 rounded-xl px-3 font-semibold"
                  >
                    <ChevronLeft className="size-4" />
                    Trước
                  </Button>

                  <span className="rounded-xl border border-border-soft bg-card px-4 py-1.5 text-sm font-semibold text-accent-foreground">
                    Trang <strong className="text-primary">{page}</strong> /{" "}
                    {totalPages}
                  </span>

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={page >= totalPages}
                    onClick={() => handleGoToPage(page + 1)}
                    className="h-9 rounded-xl px-3 font-semibold"
                  >
                    Sau
                    <ChevronRight className="size-4" />
                  </Button>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* Detail & 1-on-1 Compatibility Breakdown Dialog */}
      <RoommateDetailDialog
        item={selectedMatch}
        open={isDetailOpen}
        onOpenChange={setIsDetailOpen}
        onOpenSendConnect={() => {
          setIsDetailOpen(false);
          setIsConnectOpen(true);
        }}
      />

      {/* Send Connection Greeting Dialog */}
      <SendConnectDialog
        item={selectedMatch}
        open={isConnectOpen}
        onOpenChange={setIsConnectOpen}
      />
    </div>
  );
}
