"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import dayjs from "dayjs";
import {
  AlertCircle,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  UserCheck,
} from "lucide-react";

import AlertDialog from "@/components/shared/AlertDialog";
import BackButton from "@/components/shared/BackButton";
import NotificationDialog from "@/components/shared/NotificationDialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useSession } from "@/features/auth/hooks/useSession";
import { ApiError } from "@/lib/api/api-error";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth.store";

import {
  useCreateRoommateProfile,
  useDeleteRoommateProfile,
  useMyRoommateProfile,
  useUpdateRoommateProfile,
} from "../../hooks/useRoommateProfile";
import {
  DEFAULT_ROOMMATE_PROFILE_VALUES,
  mapProfileToFormValues,
  roommateProfileFormSchema,
  toCreateRoommateProfilePayload,
  toUpdateRoommateProfilePayload,
  type RoommateProfileFormValues,
} from "../../schemas/roommateProfile.schema";
import RoommateProfileForm from "./RoommateProfileForm";
import RoommateProfileSkeleton from "./RoommateProfileSkeleton";

type SuccessDialogState = {
  open: boolean;
  title: string;
  description: string;
};

function computeProfileCompletion(values: Partial<RoommateProfileFormValues>) {
  let score = 0;
  if (values.provinceName?.trim()) score += 15;
  if (values.wardName?.trim()) score += 15;
  if (
    typeof values.budgetMin === "number" &&
    Number.isFinite(values.budgetMin) &&
    typeof values.budgetMax === "number" &&
    Number.isFinite(values.budgetMax) &&
    values.budgetMax >= values.budgetMin
  ) {
    score += 20;
  }
  if (values.gender) score += 10;
  if (values.sleepSchedule) score += 10;
  if (typeof values.cleanlinessLevel === "number") score += 10;
  if (values.moveInDate?.trim()) score += 10;
  if (values.bio?.trim()) score += 10;
  return Math.min(100, score);
}

export default function RoommateProfilePage() {

  const { user: storeUser } = useAuthStore();
  const {
    user: sessionUser,
    isLoading: isLoadingSession,
    isAuthenticated,
  } = useSession();

  const currentUser = sessionUser ?? storeUser;
  const isSeeker = isAuthenticated && currentUser?.role === "SEEKER";

  const {
    data: existingProfile,
    isLoading: isLoadingProfile,
    isError: isProfileError,
    error: profileError,
    refetch: refetchProfile,
  } = useMyRoommateProfile(isSeeker);

  const { mutate: createProfile, isPending: isCreating } =
    useCreateRoommateProfile();
  const { mutate: updateProfile, isPending: isUpdating } =
    useUpdateRoommateProfile();
  const { mutate: deleteProfile, isPending: isDeleting } =
    useDeleteRoommateProfile();

  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [successDialog, setSuccessDialog] = useState<SuccessDialogState>({
    open: false,
    title: "",
    description: "",
  });

  const mode: "create" | "edit" = existingProfile ? "edit" : "create";

  const form = useForm<RoommateProfileFormValues>({
    resolver: zodResolver(roommateProfileFormSchema),
    defaultValues: DEFAULT_ROOMMATE_PROFILE_VALUES,
  });

  useEffect(() => {
    if (existingProfile) {
      form.reset(mapProfileToFormValues(existingProfile));
    } else if (existingProfile === null) {
      form.reset(DEFAULT_ROOMMATE_PROFILE_VALUES);
    }
  }, [existingProfile, form]);

  const watchedValues = useWatch({ control: form.control });
  const completionPercent = computeProfileCompletion(watchedValues);

  const handleSubmit = (values: RoommateProfileFormValues) => {
    form.clearErrors("root");

    if (mode === "edit") {
      const payload = toUpdateRoommateProfilePayload(values);
      updateProfile(payload, {
        onSuccess: (updated) => {
          form.reset(mapProfileToFormValues(updated));
          setSuccessDialog({
            open: true,
            title: "Cập nhật hồ sơ thành công",
            description:
              "Các thay đổi cho hồ sơ tìm bạn cùng phòng của bạn đã được lưu lại.",
          });
        },
        onError: (error) => {
          const message =
            error instanceof ApiError
              ? error.message
              : "Cập nhật hồ sơ thất bại. Vui lòng thử lại sau.";
          form.setError("root", { message });
        },
      });
      return;
    }

    const payload = toCreateRoommateProfilePayload(values);
    createProfile(payload, {
      onSuccess: (created) => {
        form.reset(mapProfileToFormValues(created));
        setSuccessDialog({
          open: true,
          title: "Tạo hồ sơ roommate thành công",
          description:
            "Hồ sơ của bạn đã sẵn sàng để tìm kiếm và kết nối với những người bạn cùng phòng phù hợp.",
        });
      },
      onError: (error) => {
        if (error instanceof ApiError && error.status === 409) {
          refetchProfile();
        }
        const message =
          error instanceof ApiError
            ? error.message
            : "Tạo hồ sơ thất bại. Vui lòng thử lại sau.";
        form.setError("root", { message });
      },
    });
  };

  const handleResetChanges = () => {
    if (existingProfile) {
      form.reset(mapProfileToFormValues(existingProfile));
    }
  };

  const handleConfirmDelete = () => {
    setIsDeleteConfirmOpen(false);
    form.clearErrors("root");

    deleteProfile(undefined, {
      onSuccess: () => {
        form.reset(DEFAULT_ROOMMATE_PROFILE_VALUES);
        setSuccessDialog({
          open: true,
          title: "Đã xóa hồ sơ roommate",
          description:
            "Hồ sơ tìm bạn cùng phòng của bạn đã được xóa. Bạn có thể tạo lại hồ sơ mới bất kỳ lúc nào.",
        });
      },
      onError: (error) => {
        const message =
          error instanceof ApiError
            ? error.message
            : "Xóa hồ sơ thất bại. Vui lòng thử lại sau.";
        form.setError("root", { message });
      },
    });
  };

  // Trạng thái đang tải phiên đăng nhập hoặc dữ liệu hồ sơ
  if (isLoadingSession || (isSeeker && isLoadingProfile)) {
    return <RoommateProfileSkeleton />;
  }

  // Chưa đăng nhập: AuthSync sẽ điều hướng sang trang cảnh báo /login-required
  if (!currentUser) {
    return null;
  }

  // Không phải vai trò SEEKER
  if (currentUser.role !== "SEEKER") {
    return (
      <div className="mx-auto mt-8 mb-16 max-w-xl space-y-4">
        <BackButton />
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
                . Hồ sơ tìm bạn cùng phòng chỉ khả dụng với tài khoản Người tìm
                phòng (Seeker).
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

  // Lỗi tải dữ liệu hồ sơ từ API
  if (isProfileError) {
    const errorMessage =
      profileError instanceof ApiError
        ? profileError.message
        : "Không thể tải hồ sơ roommate lúc này. Vui lòng thử lại.";

    return (
      <div className="mx-auto mt-8 mb-16 max-w-xl space-y-4">
        <BackButton />
        <Card className="border-border-soft py-8 shadow">
          <CardContent className="flex flex-col items-center gap-4 px-6 text-center">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-error text-error-foreground">
              <AlertCircle className="size-7" />
            </div>
            <div className="space-y-1.5">
              <h1 className="text-xl font-extrabold text-foreground">
                Không thể tải hồ sơ roommate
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

  const updatedAtLabel = existingProfile?.updatedAt
    ? dayjs(existingProfile.updatedAt).format("DD/MM/YYYY HH:mm")
    : null;

  const isFindingNow = watchedValues.isFinding ?? true;

  return (
    <div className="mt-2 mb-12 space-y-6">
      {/* Header Hero Banner */}
      <div className="space-y-3">
        <BackButton />

        <div className="relative overflow-hidden rounded-2xl border border-border-soft bg-card p-6 shadow sm:p-7">
          {/* Decorative pastel blurs using globals.css tokens */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 right-16 size-44 rounded-full bg-lavender/80 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -bottom-14 size-44 rounded-full bg-mint blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/3 size-32 -translate-y-1/2 rounded-full bg-sky/40 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-10 size-28 -translate-y-1/2 rounded-full bg-sky/60 blur-2xl"
          />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2.5">
              {mode === "edit" && (
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold",
                    isFindingNow
                      ? "bg-success text-success-foreground"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  <span
                    className={cn(
                      "size-2 rounded-full",
                      isFindingNow ? "bg-success1" : "bg-muted-foreground"
                    )}
                  />
                  {isFindingNow
                    ? "Hồ sơ đang bật tìm kiếm"
                    : "Hồ sơ đang tạm ẩn"}
                </span>
              )}

              <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                Hồ sơ tìm roommate của bạn
              </h1>
              <p className="max-w-2xl text-xs leading-relaxed text-accent-foreground sm:text-sm">
                {mode === "edit"
                  ? "Cập nhật ngân sách, khu vực và thói quen sinh hoạt bất cứ lúc nào để luôn kết nối với những người bạn cùng phòng hợp vibe nhất."
                  : "Chia sẻ ngân sách, khu vực mong muốn và thói quen sinh hoạt của bạn để Coroom gợi ý roommate phù hợp nhanh chóng hơn."}
              </p>
            </div>

            {/* Mức độ hoàn thiện hồ sơ */}
            <div className="w-full shrink-0 rounded-xl border bg-card p-4 backdrop-blur-xs lg:w-72">
              <div className="mb-2 flex items-center justify-between gap-2 text-sm font-bold">
                <span className="text-foreground">Độ hoàn thiện hồ sơ</span>
                <span className="text-primary">{completionPercent}%</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-accent">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-300"
                  style={{ width: `${completionPercent}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                {completionPercent === 100
                  ? "Tuyệt vời! Hồ sơ của bạn đã đầy đủ thông tin."
                  : "Bổ sung thêm ngày chuyển vào và giới thiệu để nổi bật hơn."}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Form & Preview */}
      <RoommateProfileForm
        mode={mode}
        form={form}
        isPending={isCreating || isUpdating}
        isDeleting={isDeleting}
        updatedAtLabel={updatedAtLabel}
        onSubmit={handleSubmit}
        onReset={handleResetChanges}
        onRequestDelete={
          mode === "edit" ? () => setIsDeleteConfirmOpen(true) : undefined
        }
      />

      {/* Dialog thông báo thành công */}
      <NotificationDialog
        variant="success"
        visible={successDialog.open}
        onVisibleChange={(open) =>
          setSuccessDialog((prev) => ({ ...prev, open }))
        }
        message={successDialog.title}
        description={successDialog.description}
        confirmText="Đóng"
        onConfirm={() =>
          setSuccessDialog((prev) => ({ ...prev, open: false }))
        }
      />

      {/* Dialog xác nhận xóa hồ sơ */}
      <AlertDialog
        visible={isDeleteConfirmOpen}
        onVisibleChange={setIsDeleteConfirmOpen}
        message="Xóa hồ sơ tìm roommate?"
        description="Hồ sơ tìm bạn cùng phòng của bạn sẽ bị xóa vĩnh viễn và không còn hiển thị với người dùng khác. Bạn vẫn có thể tạo lại hồ sơ mới sau đó."
        confirmText="Xóa hồ sơ"
        cancelText="Giữ lại"
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
