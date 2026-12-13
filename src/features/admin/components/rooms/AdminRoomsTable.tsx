"use client";

import dayjs from "dayjs";
import {
  AlertCircle,
  Building2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  RefreshCw,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { UserAvatar } from "@/components/shared/UserAvatar";
import { cn } from "@/lib/utils";
import type { PaginationMeta, RoomStatus, RoomType } from "@/features/rooms/rooms.types";
import type { AdminRoomItem, AdminUser } from "../../admin.types";
import { getPostStatusBadge } from "@/features/rooms/components/listing/MyPostCard";
import { useRouter } from "next/navigation";

export const ADMIN_ROOM_STATUS_META: Record<
  RoomStatus,
  { label: string; className: string }
> = {
  PENDING: {
    label: "Chờ duyệt",
    className: "bg-secondary text-primary",
  },
  APPROVED: {
    label: "Đang hiển thị",
    className: "bg-success text-success-foreground",
  },
  REJECTED: {
    label: "Bị từ chối",
    className: "bg-destructive text-destructive-foreground",
  },
  RENTED: {
    label: "Đã cho thuê",
    className: "bg-accent text-primary",
  },
  HIDDEN: {
    label: "Đã ẩn",
    className: "bg-muted text-accent-foreground",
  },
};

export const ADMIN_ROOM_TYPE_LABELS: Record<RoomType, string> = {
  BOARDING_HOUSE: "Phòng trọ",
  APARTMENT: "Căn hộ",
  DORMITORY: "Ký túc xá",
  WHOLE_HOUSE: "Nhà nguyên căn",
};

function formatPrice(price: number | string): string {
  const numeric = typeof price === "string" ? Number(price) : price;
  if (!Number.isFinite(numeric)) return "—";
  return `${numeric.toLocaleString("vi-VN")}đ`;
}

function getInitials(name?: string): string {
  if (!name) return "?";
  return name
    .split(" ")
    .filter(Boolean)
    .slice(-2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

function buildPageNumbers(current: number, totalPages: number): (number | "...")[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages: (number | "...")[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(totalPages - 1, current + 1);

  if (start > 2) pages.push("...");
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < totalPages - 1) pages.push("...");
  pages.push(totalPages);

  return pages;
}

interface AdminRoomsTableProps {
  rooms: AdminRoomItem[];
  meta?: PaginationMeta;
  usersById: Record<string, AdminUser>;
  isLoading: boolean;
  isFetching: boolean;
  isError: boolean;
  errorMessage?: string;
  hasActiveFilters: boolean;
  page: number;
  limit: number;
  onPageChange: (nextPage: number) => void;
  onLimitChange: (nextLimit: number) => void;
  onResetFilters: () => void;
  onRetry: () => void;
}

export function AdminRoomsTable({
  rooms,
  meta,
  usersById,
  isLoading,
  isFetching,
  isError,
  errorMessage,
  hasActiveFilters,
  page,
  limit,
  onPageChange,
  onLimitChange,
  onResetFilters,
  onRetry,
}: AdminRoomsTableProps) {
  const router = useRouter();
  const total = meta?.total ?? 0;
  const totalPages = Math.max(1, meta?.totalPages ?? 1);
  const currentPage = Math.min(page, totalPages);
  const startIndex = total === 0 ? 0 : (currentPage - 1) * limit + 1;
  const endIndex = Math.min(currentPage * limit, total);

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-destructive/40 bg-destructive/5 px-6 py-14 text-center">
        <AlertCircle className="mb-3 size-10 text-destructive" />
        <p className="text-base font-bold text-foreground">
          Không thể tải danh sách tin đăng
        </p>
        <p className="mt-1 max-w-md text-sm text-accent-foreground">
          {errorMessage || "Đã xảy ra lỗi khi kết nối máy chủ. Vui lòng thử lại."}
        </p>
        <Button variant="outline" className="mt-4 gap-2" onClick={onRetry}>
          <RefreshCw className="size-4" />
          Thử lại
        </Button>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="space-y-3 py-4">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="h-16 animate-pulse rounded-xl bg-muted/60"
          />
        ))}
      </div>
    );
  }

  if (rooms.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border-soft px-6 py-30 text-center">
        <Building2 className="mb-3 size-10 text-muted-foreground" />
        <p className="text-base font-bold text-foreground">
          Không tìm thấy tin đăng nào
        </p>
        <p className="mt-1 text-sm text-accent-foreground">
          {hasActiveFilters
            ? "Thử thay đổi từ khóa hoặc xóa bớt bộ lọc để xem thêm kết quả."
            : "Hiện chưa có tin đăng phòng nào trên hệ thống."}
        </p>
        {hasActiveFilters && (
          <Button
            variant="outline"
            className="mt-4"
            onClick={onResetFilters}
          >
            Xóa tất cả bộ lọc
          </Button>
        )}
      </div>
    );
  }

  const pageNumbers = buildPageNumbers(currentPage, totalPages);

  return (
    <div className={cn(isFetching && "opacity-65 transition-opacity")}>
      <Table className="min-w-[920px]">
        <TableHeader className="[&_tr]:border-b">
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-[15%] pl-0 py-3 text-xs font-semibold uppercase tracking-wide text-accent-foreground">
              Mã tin
            </TableHead>
            <TableHead className="w-[35%] py-3 text-xs font-semibold uppercase tracking-wide text-accent-foreground">
              Tin đăng
            </TableHead>
            <TableHead className="w-[25%] py-3 text-xs font-semibold uppercase tracking-wide text-accent-foreground">
              Người đăng
            </TableHead>
            <TableHead className="w-[15%] py-3 text-xs font-semibold uppercase tracking-wide text-accent-foreground">
              Trạng thái
            </TableHead>
            <TableHead className="w-[10%] pr-0 py-3 text-right text-xs font-semibold uppercase tracking-wide text-accent-foreground">
              Ngày đăng
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {rooms.map((room) => {
            const poster = usersById[room.landlordId];
            const areaLocation = [room.district, room.city]
              .filter(Boolean)
              .join(", ");

            return (
              <TableRow
                key={room.id}
                className="border-border-soft hover:bg-muted/40"
              >
                <TableCell className=" py-3.5 align-top text-sm text-accent-foreground">
                  #bổ sung sau
                </TableCell>

                <TableCell
                  className="cursor-pointer max-w-[300px] pr-6 py-3.5 align-top"
                  onClick={() => router.push(`rooms/${room.id}`)}
                >
                  <div className="space-y-1">
                    <p
                      className="truncate font-bold text-foreground"
                      title={room.title}
                    >
                      {room.title}
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      <span className="rounded-md bg-muted px-1.5 py-0.5 font-semibold">
                        {ADMIN_ROOM_TYPE_LABELS[room.type] ?? room.type}
                      </span>
                      <p className="font-bold">
                        {formatPrice(room.price)}
                        <span className="font-normal text-muted-foreground">
                          /tháng
                        </span>
                      </p>
                      <p className="text-xs font-medium text-accent-foreground">
                        {room.area} m²
                      </p>
                    </div>
                    <p
                      className="truncate text-xs text-muted-foreground"
                      title={areaLocation}
                    >
                      {areaLocation || "—"}
                    </p>
                  </div>
                </TableCell>

                <TableCell className="py-3.5 align-top">
                  <div className="flex items-center gap-2.5">
                    <UserAvatar
                      src={poster?.avatarUrl || ""}
                      fallback={getInitials(poster?.fullName)}
                      classname="size-8 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {poster?.fullName || "Chủ trọ"}
                      </p>
                      <p
                        className="truncate text-xs text-muted-foreground"
                        title={poster?.email || room.landlordId}
                      >
                        {poster?.email || `${room.landlordId.slice(0, 8)}…`}
                      </p>
                    </div>
                  </div>
                </TableCell>

                <TableCell className="py-3.5 align-top">
                  {getPostStatusBadge(room.status)}
                </TableCell>

                <TableCell className="pr-0 py-3.5 text-right align-top text-sm text-accent-foreground">
                  {dayjs(room.createdAt).format("DD/MM/YYYY")}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      {/* Pagination Footer */}
      <div className="mt-5 flex flex-col gap-3 border-t border-border-soft pt-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3 text-sm text-accent-foreground">
          <span>
            Hiển thị{" "}
            <strong className="text-foreground">
              {startIndex} - {endIndex}
            </strong>{" "}
            trên tổng số{" "}
            <strong className="text-foreground">{total}</strong> tin đăng
          </span> |

          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Mỗi trang:</span>
            <Select
              value={String(limit)}
              onValueChange={(val) => onLimitChange(Number(val))}
            >
              <SelectTrigger className="h-8 w-[74px] text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="15">15</SelectItem>
                <SelectItem value="20">20</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex items-center justify-end gap-1.5">
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage <= 1}
            onClick={() => onPageChange(currentPage - 1)}
            aria-label="Trang trước"
            className="h-8 w-8"
          >
            <ChevronLeft className="size-4" />
          </Button>

          {pageNumbers.map((item, idx) =>
            item === "..." ? (
              <span
                key={`ellipsis-${idx}`}
                className="px-2 text-sm text-muted-foreground"
              >
                …
              </span>
            ) : (
              <Button
                key={item}
                variant={item === currentPage ? "default" : "outline"}
                size="sm"
                className="h-8 w-8"
                onClick={() => onPageChange(item)}
              >
                {item}
              </Button>
            ),
          )}

          <Button
            variant="outline"
            size="sm"
            disabled={currentPage >= totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            aria-label="Trang sau"
            className="h-8 w-8"
          >
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
