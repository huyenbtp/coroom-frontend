"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import dayjs from "dayjs";
import {
  AlertCircle,
  RefreshCw,
  ShieldAlert,
} from "lucide-react";

import AlertDialog from "@/components/shared/AlertDialog";
import BackButton from "@/components/shared/BackButton";
import NotificationDialog from "@/components/shared/NotificationDialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useSession } from "@/features/auth/hooks/useSession";
import { ApiError } from "@/lib/api/api-error";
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
    ? dayjs(existingProfile.updatedAt).format("DD/MM/YYYY - HH:mm")
    : null;

  return (
    <div className="pb-10 space-y-6">
      {/* Header Hero Banner */}
      <div className="space-y-3">
        <BackButton />

        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          Hồ sơ lối sống của bạn
        </h1>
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
