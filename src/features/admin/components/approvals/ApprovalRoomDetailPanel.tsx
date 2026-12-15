"use client";

import { useState } from "react";
import dayjs from "dayjs";
import {
  AlertCircle,
  CalendarClock,
  CheckCircle2,
  History,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  XCircle,
} from "lucide-react";
import AlertDialog from "@/components/shared/AlertDialog";
import { UserAvatar } from "@/components/shared/UserAvatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getRoomTypeLabel } from "@/features/rooms/components/listing/RoomsFilter";
import {
  ModerationStatus,
  RoomApprovalStatus,
} from "@/features/rooms/rooms.types";
import { cn, extractApiErrorMessage, formatFullAddress, formatPrice, getNameInitials } from "@/lib/utils";
import type { AdminRoomDetail, AdminRoomItem } from "../../admin.types";
import {
  useAdminRoomDetail,
  useAdminUserById,
} from "../../hooks/useAdminRooms";
import { ApprovalImageGallery } from "./ApprovalImageGallery";
import { RejectRoomDialog } from "../rooms/shared/RejectRoomDialog";
import RoomAmenities from "@/features/rooms/components/detail/RoomAmenities";

interface ApprovalRoomDetailPanelProps {
  publicId: string;
  previewRoom?: AdminRoomItem;
  isModerating: boolean;
  onApprove: (room: AdminRoomItem | AdminRoomDetail) => Promise<boolean>;
  onReject: (
    room: AdminRoomItem | AdminRoomDetail,
    reason: string,
  ) => Promise<boolean>;
}

export function ApprovalRoomDetailPanel({
  publicId,
  previewRoom,
  isModerating,
  onApprove,
  onReject,
}: ApprovalRoomDetailPanelProps) {
  const {
    data: detail,
    isLoading,
    isError,
    error,
    refetch,
  } = useAdminRoomDetail(publicId);

  const room: AdminRoomDetail | AdminRoomItem | undefined =
    detail ?? previewRoom;

  const { data: landlord } = useAdminUserById(room?.landlordId);

  const [approveDialogOpen, setApproveDialogOpen] = useState(false);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);

  if (isLoading && !room) {
    return (
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between border-b border-border-soft pb-4">
          <div className="h-6 w-48 animate-pulse rounded-lg bg-muted" />
        </div>
        <div className="mt-5 space-y-4">
          <div className="h-60 w-full animate-pulse rounded-2xl bg-muted" />
          <div className="h-7 w-3/4 animate-pulse rounded-lg bg-muted" />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="h-16 animate-pulse rounded-xl bg-muted"
              />
            ))}
          </div>
          <div className="h-28 w-full animate-pulse rounded-xl bg-muted" />
        </div>
      </div>
    );
  }

  if (isError && !room) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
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
        <div className="mt-4 flex items-center gap-2">
          <Button onClick={() => refetch()} className="gap-1.5">
            <RefreshCw className="size-4" />
            Thử lại
          </Button>
        </div>
      </div>
    );
  }

  if (!room) {
    return null;
  }

  const isPending = room.approvalStatus === RoomApprovalStatus.PENDING;
  const fullAddress = formatFullAddress({
    address: room.address,
    ward: room.ward,
    district: room.district,
    city: room.city,
  });
  const roomTypeLabel = getRoomTypeLabel(room.type) ?? room.type;

  const specifications = [
    { label: "Mã tin", value: `#${room.publicId}` },
    { label: "Loại phòng", value: roomTypeLabel },
    { label: "Giá thuê", value: `${formatPrice(room.price)}/tháng` },
    { label: "Diện tích", value: `${room.area} m²` },
    {
      label: "Số người tối đa",
      value:
        room.maxOccupants !== undefined ? `${room.maxOccupants} người` : "—",
    },
    {
      label: "Hút thuốc",
      value:
        room.allowSmoking === undefined
          ? "—"
          : room.allowSmoking
            ? "Cho phép"
            : "Không cho phép",
    },
    {
      label: "Nuôi thú cưng",
      value:
        room.allowPets === undefined
          ? "—"
          : room.allowPets
            ? "Cho phép"
            : "Không cho phép",
    },
    {
      label: "Tình trạng thuê",
      value: room.isRented ? "Đã thuê" : "Còn trống",
    },
  ];

  const handleConfirmApprove = async () => {
    await onApprove(room);
  };

  const handleConfirmReject = async (reason: string) => {
    const ok = await onReject(room, reason);
    if (ok) {
      setRejectDialogOpen(false);
    }
  };

  const moderationLogs = detail?.moderationLogs ?? [];
  const amenities = detail?.amenities;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex-1 space-y-5 overflow-y-auto px-4 py-5 sm:px-6">
        {!isPending && (
          <div className="flex items-center gap-2.5 rounded-xl border border-amber-300/70 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900">
            <AlertCircle className="size-4 shrink-0 text-amber-700" />
            Tin đăng này đã được kiểm duyệt.
          </div>
        )}

        {isError && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-2.5 text-xs font-medium text-destructive">
            <span>
              Không thể tải đầy đủ tiện nghi và lịch sử kiểm duyệt.
            </span>
            <Button
              type="button"
              variant="outline"
              size="xs"
              onClick={() => refetch()}
            >
              Tải lại
            </Button>
          </div>
        )}

        {/* Title & Key Highlights */}
        <div className="space-y-2">
          <span className="rounded-lg bg-muted px-2.5 py-1 text-xs font-bold tracking-tight">
            #{room.publicId}
          </span>

          <h2 className="mt-1 text-xl leading-snug font-extrabold text-foreground">
            {room.title}
          </h2>

          <p className="flex items-start gap-1.5 text-sm text-accent-foreground">
            <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
            <span>{fullAddress || "Chưa có địa chỉ cụ thể"}</span>
          </p>
        </div>

        {/* Images Gallery */}
        <ApprovalImageGallery
          key={room.id}
          images={room.images}
          title={room.title}
        />

        {/* Landlord Info */}
        <section className="rounded-2xl border border-border-soft bg-input/50 p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <UserAvatar
                src={room.posterAvatarSnapshot || landlord?.avatarUrl || ""}
                fallback={getNameInitials(
                  room.posterNameSnapshot || landlord?.fullName,
                )}
                classname="size-11 shrink-0"
              />
              <div className="min-w-0 space-y-0.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <p className="truncate text-sm font-bold text-foreground">
                    {room.posterNameSnapshot}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                  {landlord?.email && (
                    <span className="inline-flex items-center gap-1 truncate">
                      <Mail className="size-3 shrink-0" />
                      {landlord.email}
                    </span>
                  )}
                  {landlord?.phone && (
                    <span className="inline-flex items-center gap-1">
                      <Phone className="size-3 shrink-0" />
                      {landlord.phone}
                    </span>
                  )}
                  {!landlord && (
                    <span>Chủ tin đăng</span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground sm:text-right">
              <CalendarClock className="size-3.5 shrink-0" />
              <span>
                Đăng lúc{" "}
                <strong className="font-semibold text-foreground">
                  {dayjs(room.createdAt).format("HH:mm, DD/MM/YYYY")}
                </strong>
              </span>
            </div>
          </div>
        </section>

        {/* Room Specifications */}
        <section className="space-y-3">
          <h3 className="text-sm font-extrabold uppercase tracking-wide text-accent-foreground">
            Thông tin chi tiết
          </h3>
          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-border-soft bg-card p-4 xl:grid-cols-3 2xl:grid-cols-4">
            {specifications.map((item) => (
              <div key={item.label} className="space-y-1">
                <p className="text-xs text-muted-foreground">{item.label}</p>
                <p className="text-sm font-bold text-foreground">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Description */}
        <section className="space-y-3">
          <h3 className="text-sm font-extrabold uppercase tracking-wide text-accent-foreground">
            Mô tả phòng
          </h3>
          <div className="rounded-2xl border border-border-soft bg-card p-4">
            {room.description?.trim() ? (
              <p className="whitespace-pre-line text-sm leading-7 text-foreground">
                {room.description}
              </p>
            ) : (
              <p className="text-sm italic text-muted-foreground">
                Người đăng chưa nhập mô tả chi tiết cho tin này.
              </p>
            )}
          </div>
        </section>

        {/* Amenities */}
        <section className="space-y-3">
          <h3 className="text-sm font-extrabold uppercase tracking-wide text-accent-foreground">
            Tiện nghi
          </h3>
          <div className="rounded-2xl border border-border-soft bg-card p-4">
            {isLoading && !amenities ? (
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-10 animate-pulse rounded-lg bg-muted/70"
                  />
                ))}
              </div>
            ) : amenities && amenities.length > 0 ? (
              <RoomAmenities data={amenities} />
            ) : (
              <p className="text-sm italic text-muted-foreground">
                Không có tiện nghi được khai báo.
              </p>
            )}
          </div>
        </section>

        {/* Location */}
        <section className="space-y-3">
          <h3 className="text-sm font-extrabold uppercase tracking-wide text-accent-foreground">
            Địa chỉ & Vị trí
          </h3>
          <div className="space-y-2 rounded-2xl border border-border-soft bg-card p-4 text-sm">
            <div className="flex items-start gap-2 text-foreground">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
              <span className="font-semibold">
                {fullAddress || "Chưa cập nhật địa chỉ"}
              </span>
            </div>
            {room.latitude != null && room.longitude != null && (
              <p className="pl-6 text-xs text-muted-foreground">
                Tọa độ: {room.latitude.toFixed(6)}, {room.longitude.toFixed(6)}
              </p>
            )}
          </div>
        </section>

        {/* Previous Moderation History (when resubmitted) */}
        {moderationLogs.length > 0 && (
          <section className="space-y-3">
            <h3 className="flex items-center gap-1.5 text-sm font-extrabold uppercase tracking-wide text-accent-foreground">
              <History className="size-4" />
              Lịch sử kiểm duyệt trước đó ({moderationLogs.length})
            </h3>
            <div className="space-y-2 rounded-2xl border border-border-soft bg-card p-4">
              {moderationLogs.map((log) => {
                const isRejectedLog = log.status === ModerationStatus.REJECTED;
                return (
                  <div
                    key={log.id}
                    className="rounded-xl border border-border-soft bg-muted/35 p-3 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge
                        className={cn(
                          "font-bold",
                          isRejectedLog
                            ? "bg-error text-error-foreground"
                            : "bg-success text-success-foreground",
                        )}
                      >
                        {isRejectedLog ? "Đã từ chối" : "Đã chấp nhận"}
                      </Badge>
                      <span className="text-muted-foreground">
                        {dayjs(log.createdAt).format("HH:mm, DD/MM/YYYY")}
                      </span>
                    </div>
                    {log.reason && (
                      <p className="mt-2 leading-relaxed text-foreground">
                        <strong className="font-semibold">Lý do: </strong>
                        {log.reason}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>

      {/* Sticky Moderation Footer */}
      <div className="flex shrink-0 flex-col gap-3 border-t border-border-soft bg-card px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="hidden text-xs text-muted-foreground xl:block">
          Kiểm tra kỹ thông tin, hình ảnh và địa chỉ trước khi quyết định.
        </p>

        <div className="flex w-full items-center justify-end gap-2.5 sm:w-auto">
          <Button
            type="button"
            variant="destructive"
            size="lg"
            disabled={!isPending || isModerating}
            onClick={() => setRejectDialogOpen(true)}
            className="h-10 flex-1 gap-2 rounded-xl border border-destructive/25 px-5 sm:flex-none"
          >
            <XCircle className="size-4" />
            Từ chối
          </Button>

          <Button
            type="button"
            size="lg"
            disabled={!isPending || isModerating}
            onClick={() => setApproveDialogOpen(true)}
            className="h-10 flex-1 gap-2 rounded-xl bg-success1 px-5 text-success1-foreground hover:bg-success1/90 sm:flex-none"
          >
            {isModerating ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Đang xử lý...
              </>
            ) : (
              <>
                <CheckCircle2 className="size-4" />
                Chấp nhận
              </>
            )}
          </Button>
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
        onConfirm={handleConfirmApprove}
      />

      {/* Reject Dialog with Mandatory Reason */}
      <RejectRoomDialog
        open={rejectDialogOpen}
        onOpenChange={setRejectDialogOpen}
        roomPublicId={room.publicId}
        roomTitle={room.title}
        isSubmitting={isModerating}
        onConfirmReject={handleConfirmReject}
      />
    </div>
  );
}
