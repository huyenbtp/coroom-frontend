"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  Loader2,
  RefreshCw,
  XCircle,
} from "lucide-react";
import AlertDialog from "@/components/shared/AlertDialog";
import BackButton from "@/components/shared/BackButton";
import NotificationDialog from "@/components/shared/NotificationDialog";
import SectionCard from "@/components/shared/SectionCard";
import { Button } from "@/components/ui/button";
import PostStatusCard from "@/features/rooms/components/detail/PostStatusCard";
import RoomAmenities from "@/features/rooms/components/detail/RoomAmenities";
import RoomGallery from "@/features/rooms/components/detail/RoomGallery";
import RoomInformation from "@/features/rooms/components/detail/RoomInformation";
import RoomLocation from "@/features/rooms/components/detail/RoomLocation";
import {
  ModerationStatus,
  RoomApprovalStatus,
  RoomStatus,
} from "@/features/rooms/rooms.types";
import { extractApiErrorMessage } from "@/lib/utils";
import {
  useAdminRoomDetail,
  useAdminUserById,
  useModerateRoom,
} from "../../../hooks/useAdminRooms";
import { RejectRoomDialog } from "../shared/RejectRoomDialog";
import { AdminRoomLandlordCard } from "./AdminRoomLandlordCard";
import { AdminRoomModerationHistory } from "./AdminRoomModerationHistory";
import { ApiError } from "@/lib/api/api-error";

export function AdminRoomDetailPage() {
  const router = useRouter();
  const { publicId } = useParams<{ publicId: string }>();

  const {
    data: room,
    isLoading,
    isError,
    error,
    refetch,
  } = useAdminRoomDetail(publicId);

  const { data: landlord, isLoading: isLoadingLandlord } = useAdminUserById(
    room?.landlordId,
  );

  const { mutateAsync: moderateRoom, isPending: isModerating } =
    useModerateRoom();

  const [approveDialogOpen, setApproveDialogOpen] = useState(false);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [notificationVariant, setNotificationVariant] = useState<
    "success" | "error"
  >("success");
  const [notificationMessage, setNotificationMessage] = useState("");

  const showResult = (variant: "success" | "error", message: string) => {
    setNotificationVariant(variant);
    setNotificationMessage(message);
    setNotificationOpen(true);
  };

  const handleApprove = async () => {
    if (!room) return;
    try {
      await moderateRoom({
        id: room.id,
        input: { status: ModerationStatus.APPROVED },
      });
      showResult("success", `Đã chấp nhận tin đăng #${room.publicId}.`);
    } catch (err) {
      showResult(
        "error",
        extractApiErrorMessage(
          err,
          "Phê duyệt tin đăng thất bại. Vui lòng thử lại sau.",
        ),
      );
    }
  };

  const handleReject = async (reason: string) => {
    if (!room) return;
    try {
      await moderateRoom({
        id: room.id,
        input: { status: ModerationStatus.REJECTED, reason },
      });
      setRejectDialogOpen(false);
      showResult("success", `Đã từ chối tin đăng #${room.publicId}.`);
    } catch (err) {
      showResult(
        "error",
        extractApiErrorMessage(
          err,
          "Từ chối tin đăng thất bại. Vui lòng thử lại sau.",
        ),
      );
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div className="h-9 w-28 animate-pulse rounded-lg bg-muted" />
          <div className="h-10 w-40 animate-pulse rounded-xl bg-muted" />
        </div>
        <div className="h-[320px] w-full animate-pulse rounded-2xl bg-muted" />
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <div className="h-28 animate-pulse rounded-2xl bg-muted" />
            <div className="h-40 animate-pulse rounded-2xl bg-muted" />
            <div className="h-44 animate-pulse rounded-2xl bg-muted" />
          </div>
          <div className="space-y-4">
            <div className="h-64 animate-pulse rounded-2xl bg-muted" />
            <div className="h-48 animate-pulse rounded-2xl bg-muted" />
          </div>
        </div>
      </div>
    );
  }

  if (isError && error instanceof ApiError && error.status === 404) {
    return (
      <div className="space-y-5">
        <BackButton />
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-destructive/40 bg-destructive/5 px-6 py-16 text-center">
          <AlertCircle className="mb-3 size-10 text-destructive" />
          <p className="text-base font-bold text-foreground">
            Không thể tải chi tiết tin đăng #{publicId}
          </p>
          <p className="mt-1 max-w-md text-sm text-accent-foreground">
            {extractApiErrorMessage(
              error,
              "Đã xảy ra lỗi khi tải thông tin tin đăng. Vui lòng thử lại.",
            )}
          </p>
          <Button
            variant="outline"
            className="mt-4 gap-2"
            onClick={() => refetch()}
          >
            <RefreshCw className="size-4" />
            Thử lại
          </Button>
        </div>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="space-y-5">
        <BackButton />
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border-soft px-6 py-16 text-center">
          <AlertCircle className="mb-3 size-10 text-muted-foreground" />
          <p className="text-base font-bold text-foreground">
            Không tìm thấy tin đăng #{publicId}
          </p>
          <p className="mt-1 text-sm text-accent-foreground">
            Tin đăng có thể đã bị xóa hoặc không tồn tại trên hệ thống.
          </p>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => router.push("/admin/rooms")}
          >
            Về danh sách tin đăng
          </Button>
        </div>
      </div>
    );
  }

  const isPending = room.approvalStatus === RoomApprovalStatus.PENDING;
  const isApproved = room.approvalStatus === RoomApprovalStatus.APPROVED;
  const isPubliclyVisible = isApproved && room.status === RoomStatus.ACTIVE;

  return (
    <div className="mb-8 space-y-5">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <BackButton />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="secondary"
            className="h-10 gap-2 rounded-xl px-4"
            disabled={!isPubliclyVisible}
            title={
              isPubliclyVisible
                ? "Xem trang hiển thị công khai"
                : "Chỉ có thể xem công khai khi tin đã được duyệt và đang hiển thị"
            }
            onClick={() => router.push(`/rooms/${room.publicId}`)}
          >
            <Eye className="size-4" />
            Xem trang công khai
          </Button>

          {isPending && (
            <>
              <Button
                type="button"
                variant="destructive"
                disabled={isModerating}
                onClick={() => setRejectDialogOpen(true)}
                className="h-10 gap-2 rounded-xl border border-destructive/25 px-4"
              >
                <XCircle className="size-4" />
                Từ chối
              </Button>

              <Button
                type="button"
                disabled={isModerating}
                onClick={() => setApproveDialogOpen(true)}
                className="h-10 gap-2 rounded-xl bg-success1 px-4 text-success1-foreground hover:bg-success1/90"
              >
                {isModerating ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Đang xử lý...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="size-4" />
                    Chấp nhận duyệt
                  </>
                )}
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Gallery */}
      <RoomGallery data={room.images} title={room.title} />

      {/* Main Content */}
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
        {/* Left Column */}
        <div className="space-y-4 lg:col-span-2">
          <SectionCard title="Tiêu đề tin đăng">
            <p className="text-sm leading-7 text-accent-foreground">
              {room.title}
            </p>
          </SectionCard>

          <RoomInformation data={room} />

          <SectionCard title="Mô tả">
            {room.description?.trim() ? (
              <p className="whitespace-pre-line text-sm leading-7 text-accent-foreground">
                {room.description}
              </p>
            ) : (
              <p className="text-sm italic text-muted-foreground">
                Người đăng chưa nhập mô tả chi tiết cho tin này.
              </p>
            )}
          </SectionCard>

          <SectionCard title="Tiện nghi">
            <RoomAmenities data={room.amenities} />
          </SectionCard>

          <RoomLocation
            address={room.address}
            ward={room.ward}
            district={room.district}
            city={room.city}
            latitude={room.latitude}
            longitude={room.longitude}
          />
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          <PostStatusCard
            publicId={room.publicId}
            approvalStatus={room.approvalStatus}
            status={room.status}
            isRented={Boolean(room.isRented)}
            rejectionReason={room.rejectionReason}
            createdAt={room.createdAt}
            updatedAt={room.updatedAt}
          />

          <AdminRoomLandlordCard
            landlordId={room.landlordId}
            posterNameSnapshot={room.posterNameSnapshot}
            posterAvatarSnapshot={room.posterAvatarSnapshot}
            landlord={landlord}
            isLoadingLandlord={isLoadingLandlord}
          />

          <AdminRoomModerationHistory logs={room.moderationLogs} />
        </div>
      </div>

      {/* Approve Confirmation Dialog */}
      <AlertDialog
        visible={approveDialogOpen}
        onVisibleChange={setApproveDialogOpen}
        message="Xác nhận chấp nhận tin đăng?"
        description={`Tin đăng #${room.publicId} — "${room.title}" sẽ được phê duyệt và hiển thị công khai trên hệ thống.`}
        confirmText="Chấp nhận duyệt"
        cancelText="Hủy"
        onConfirm={handleApprove}
      />

      {/* Reject Dialog */}
      <RejectRoomDialog
        open={rejectDialogOpen}
        onOpenChange={setRejectDialogOpen}
        roomPublicId={room.publicId}
        roomTitle={room.title}
        isSubmitting={isModerating}
        onConfirmReject={handleReject}
      />

      {/* Notification Dialog */}
      <NotificationDialog
        variant={notificationVariant}
        visible={notificationOpen}
        onVisibleChange={setNotificationOpen}
        message={notificationVariant === "error" ? "Thất bại" : "Thành công"}
        description={notificationMessage}
        confirmText="Đóng"
        onConfirm={() => setNotificationOpen(false)}
      />
    </div>
  );
}
