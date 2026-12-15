"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  RefreshCw,
  Search,
  X,
} from "lucide-react";
import NotificationDialog from "@/components/shared/NotificationDialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ModerationStatus } from "@/features/rooms/rooms.types";
import { cn, extractApiErrorMessage, updateQueryParams } from "@/lib/utils";
import type { AdminRoomDetail, AdminRoomItem } from "../../admin.types";
import {
  useAdminPendingRooms,
  useModerateRoom,
} from "../../hooks/useAdminRooms";
import { ApprovalRoomCard } from "./ApprovalRoomCard";
import { ApprovalRoomDetailPanel } from "./ApprovalRoomDetailPanel";

interface ModerationNotification {
  variant: "success" | "error";
  message: string;
  description: string;
}

const LG_MEDIA_QUERY = "(min-width: 1024px)";

function subscribeDesktopLg(callback: () => void) {
  const mediaQuery = window.matchMedia(LG_MEDIA_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getDesktopLgSnapshot() {
  return window.matchMedia(LG_MEDIA_QUERY).matches;
}

function getDesktopLgServerSnapshot() {
  return false;
}

export function AdminApprovalsPage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const isDesktopLg = useSyncExternalStore(
    subscribeDesktopLg,
    getDesktopLgSnapshot,
    getDesktopLgServerSnapshot,
  );
  const selectedRoomParam = searchParams.get("selectedRoom")?.trim() || null;

  const [keyword, setKeyword] = useState("");
  const [debouncedKeyword, setDebouncedKeyword] = useState("");
  const [notification, setNotification] =
    useState<ModerationNotification | null>(null);

  // Debounce từ khóa tìm kiếm trên hàng đợi chờ duyệt
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedKeyword(keyword.trim());
    }, 350);
    return () => clearTimeout(timer);
  }, [keyword]);


  const {
    data,
    isLoading,
    isFetching,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    isError,
    error,
    refetch,
  } = useAdminPendingRooms(debouncedKeyword, 10);

  const {
    mutateAsync: moderateRoom,
    isPending: isModerating
  } = useModerateRoom();

  const rooms = useMemo(() => {
    const pages = data?.pages ?? [];
    const seen = new Set<string>();
    const list: AdminRoomItem[] = [];

    for (const page of pages) {
      for (const item of page.data) {
        if (!seen.has(item.id)) {
          seen.add(item.id);
          list.push(item);
        }
      }
    }

    return list;
  }, [data?.pages]);

  const total = data?.pages[0]?.meta.total ?? rooms.length;

  const updateSelectedRoomParam = useCallback(
    (publicId: string | null, mode: "push" | "replace" = "push") => {
      const nextQuery = updateQueryParams(
        new URLSearchParams(searchParams.toString()),
        { selectedRoom: publicId },
      );
      const nextUrl = nextQuery ? `${pathname}?${nextQuery}` : pathname;
      if (mode === "replace") {
        router.replace(nextUrl, { scroll: false });
      } else {
        router.push(nextUrl, { scroll: false });
      }
    },
    [pathname, router, searchParams],
  );

  // Tự động thêm ?selectedRoom=(publicId) cho tin đứng đầu danh sách khi ở màn hình lg trở lên
  useEffect(() => {
    if (!isDesktopLg || isLoading || selectedRoomParam || rooms.length === 0) {
      return;
    }
    updateSelectedRoomParam(rooms[0].publicId, "replace");
  }, [
    isDesktopLg,
    isLoading,
    selectedRoomParam,
    rooms,
    updateSelectedRoomParam,
  ]);

  const activePublicId = selectedRoomParam ?? rooms[0]?.publicId ?? null;

  const selectedPreviewRoom = useMemo(
    () =>
      activePublicId
        ? rooms.find((room) => room.publicId === activePublicId)
        : undefined,
    [rooms, activePublicId],
  );

  const advanceAfterModeration = (moderatedRoomId: string) => {
    const currentIndex = rooms.findIndex((item) => item.id === moderatedRoomId);
    const remaining = rooms.filter((item) => item.id !== moderatedRoomId);

    if (remaining.length === 0) {
      updateSelectedRoomParam(null, "replace");
      return;
    }

    const nextIndex =
      currentIndex >= 0 ? Math.min(currentIndex, remaining.length - 1) : 0;
    updateSelectedRoomParam(remaining[nextIndex].publicId, "replace");
  };

  const handleApproveRoom = async (
    room: AdminRoomItem | AdminRoomDetail,
  ): Promise<boolean> => {
    try {
      await moderateRoom({
        id: room.id,
        input: { status: ModerationStatus.APPROVED },
      });

      setNotification({
        variant: "success",
        message: "Phê duyệt thành công",
        description: `Tin đăng #${room.publicId} — "${room.title}" đã được chấp nhận và hiển thị công khai.`,
      });
      advanceAfterModeration(room.id);
      return true;
    } catch (err) {
      setNotification({
        variant: "error",
        message: "Phê duyệt thất bại",
        description: extractApiErrorMessage(
          err,
          "Không thể phê duyệt tin đăng này. Vui lòng thử lại.",
        ),
      });
      refetch();
      return false;
    }
  };

  const handleRejectRoom = async (
    room: AdminRoomItem | AdminRoomDetail,
    reason: string,
  ): Promise<boolean> => {
    try {
      await moderateRoom({
        id: room.id,
        input: {
          status: ModerationStatus.REJECTED,
          reason,
        },
      });

      setNotification({
        variant: "success",
        message: "Từ chối tin đăng thành công",
        description: `Tin đăng #${room.publicId} — "${room.title}" đã bị từ chối.`,
      });
      advanceAfterModeration(room.id);
      return true;
    } catch (err) {
      setNotification({
        variant: "error",
        message: "Từ chối tin đăng thất bại",
        description: extractApiErrorMessage(
          err,
          "Không thể từ chối tin đăng này. Vui lòng thử lại.",
        ),
      });
      refetch();
      return false;
    }
  };

  const handleSelectRoom = (room: AdminRoomItem) => {
    if (!window.matchMedia(LG_MEDIA_QUERY).matches) {
      router.push(`/admin/rooms/${room.publicId}`);
      return;
    }

    if (room.publicId !== selectedRoomParam) {
      updateSelectedRoomParam(room.publicId, "push");
    }
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Page Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-[-1px] text-foreground sm:text-[32px]">
            Kiểm duyệt tin đăng
          </h1>
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex flex-1 items-center sm:w-64 sm:flex-none">
            <Search className="pointer-events-none absolute left-3 size-4 text-muted-foreground" />
            <Input
              placeholder="Tìm mã tin, tiêu đề, địa chỉ..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="h-10 rounded-xl pl-9 pr-8 text-sm"
            />
            {keyword && (
              <button
                type="button"
                aria-label="Xóa từ khóa tìm kiếm"
                onClick={() => {
                  setKeyword("");
                  setDebouncedKeyword("");
                }}
                className="absolute right-2.5 text-muted-foreground hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            )}
          </div>

          <Button
            type="button"
            variant="outline"
            disabled={isFetching}
            onClick={() => refetch()}
            className="h-10 gap-1.5 rounded-xl px-3.5"
          >
            <RefreshCw
              className={cn("size-4", isFetching && "animate-spin")}
            />
            <span className="hidden sm:inline">Làm mới</span>
          </Button>
        </div>
      </div>

      {/* Main Content Area */}
      {isError ? (
        <div className="flex flex-col items-center justify-center rounded-[28px] border border-dashed border-destructive/40 bg-destructive/5 px-6 py-16 text-center">
          <AlertCircle className="mb-3 size-10 text-destructive" />
          <p className="text-base font-bold text-foreground">
            Không thể tải danh sách tin chờ duyệt
          </p>
          <p className="mt-1 max-w-md text-sm text-accent-foreground">
            {extractApiErrorMessage(
              error,
              "Đã xảy ra lỗi khi kết nối máy chủ. Vui lòng thử lại.",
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
      ) : isLoading ? (
        <div className="flex flex-col gap-4 lg:h-[calc(100vh-225px)] lg:min-h-[580px] lg:flex-row">
          <aside className="flex shrink-0 flex-col gap-2.5 overflow-hidden rounded-2xl border border-border-soft bg-card p-3 lg:w-[330px] xl:w-[360px]">
            {Array.from({ length: 5 }).map((_, idx) => (
              <div
                key={idx}
                className="flex gap-3 rounded-2xl border border-border-soft p-3"
              >
                <div className="size-20 shrink-0 animate-pulse rounded-xl bg-muted" />
                <div className="flex-1 space-y-2">
                  <div className="h-3.5 w-1/2 animate-pulse rounded bg-muted" />
                  <div className="h-4 w-full animate-pulse rounded bg-muted" />
                  <div className="h-3.5 w-2/3 animate-pulse rounded bg-muted" />
                </div>
              </div>
            ))}
          </aside>

          <section className="hidden flex-1 flex-col space-y-2 rounded-2xl border border-border-soft bg-card p-6 lg:flex">
            <div className="h-7 w-1/10 animate-pulse rounded-lg bg-muted" />
            <div className="h-7 w-2/3 animate-pulse rounded-lg bg-muted" />
            <div className="h-7 w-1/2 animate-pulse rounded-lg bg-muted" />
            <div className="h-7 w-1/2 animate-pulse rounded-lg bg-muted" />
            <div className="h-80 w-full animate-pulse rounded-2xl bg-muted" />
            <div className="h-20 w-full animate-pulse rounded-2xl bg-muted" />
            <div className="h-7 w-1/5 animate-pulse rounded-lg bg-muted" />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-16 animate-pulse rounded-xl bg-muted"
                />
              ))}
            </div>
            <div className="h-28 w-full animate-pulse rounded-xl bg-muted" />
          </section>
        </div>
      ) : rooms.length === 0 && (!isDesktopLg || !activePublicId) ? (
        <div className="flex flex-col items-center justify-center rounded-[28px] border border-dashed border-border-soft bg-card px-6 py-24 text-center">
          <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-success text-success-foreground">
            <CheckCircle2 className="size-7" />
          </div>
          <p className="text-lg font-extrabold text-foreground">
            {debouncedKeyword
              ? "Không tìm thấy tin chờ duyệt phù hợp"
              : "Không có tin đăng nào đang chờ duyệt"}
          </p>
          <p className="mt-1 max-w-md text-sm text-accent-foreground">
            {debouncedKeyword
              ? `Không có tin chờ duyệt nào khớp với từ khóa "${debouncedKeyword}".`
              : "Tất cả tin đăng đã được xử lý. Các tin mới gửi lên sẽ xuất hiện tại đây theo thứ tự sớm nhất trước."}
          </p>
          {debouncedKeyword && (
            <Button
              type="button"
              variant="outline"
              className="mt-4"
              onClick={() => {
                setKeyword("");
                setDebouncedKeyword("");
              }}
            >
              Xóa từ khóa tìm kiếm
            </Button>
          )}
        </div>
      ) : (
        /* Split Layout từ lg trở lên; nhỏ hơn lg ẩn panel chi tiết, chỉ hiện danh sách và điều hướng sang /admin/rooms/[publicId] */
        <div className="flex flex-col gap-4 lg:h-[calc(100vh-225px)] lg:min-h-[580px] lg:flex-row">
          {/* Left Column: 1-column scrollable cards */}
          <aside className="flex w-full shrink-0 flex-col overflow-hidden rounded-2xl border border-border-soft bg-card lg:w-[330px] xl:w-[360px]">
            <div className="flex shrink-0 gap-2 border-b border-border-soft bg-muted/35 px-3.5 py-2.5">
              <span className="text-xs font-extrabold">
                Chờ duyệt ({total})
              </span>
            </div>

            <div
              className={cn(
                "flex-1 space-y-2.5 p-2.5 lg:overflow-y-auto",
                isFetching && !isFetchingNextPage && "opacity-75 transition-opacity",
              )}
            >
              {rooms.length === 0 ? (
                <div className="rounded-xl border border-dashed border-border-soft p-6 text-center text-xs text-muted-foreground">
                  Không tìm thấy tin đăng khớp với từ khóa.
                </div>
              ) : (
                rooms.map((room) => (
                  <ApprovalRoomCard
                    key={room.id}
                    room={room}
                    isSelected={isDesktopLg && room.publicId === activePublicId}
                    onSelect={handleSelectRoom}
                  />
                ))
              )}

              {hasNextPage && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={isFetchingNextPage}
                  onClick={() => fetchNextPage()}
                  className="w-full gap-1.5 rounded-xl"
                >
                  {isFetchingNextPage ? (
                    <>
                      <Loader2 className="size-3.5 animate-spin" />
                      Đang tải...
                    </>
                  ) : (
                    <>Tải thêm ({rooms.length}/{total})</>
                  )}
                </Button>
              )}
            </div>
          </aside>

          {/* Right Panel: Room Detail + Approve/Reject Actions (chỉ hiện từ lg trở lên) */}
          <section className="hidden min-w-0 flex-1 flex-col overflow-hidden rounded-2xl border border-border-soft bg-card lg:flex lg:min-h-0">
            {isDesktopLg && activePublicId && (
              <ApprovalRoomDetailPanel
                key={activePublicId}
                publicId={activePublicId}
                previewRoom={selectedPreviewRoom}
                isModerating={isModerating}
                onApprove={handleApproveRoom}
                onReject={handleRejectRoom}
              />
            )}
          </section>
        </div>
      )}

      {/* Moderation Result Notification Dialog */}
      <NotificationDialog
        variant={notification?.variant ?? "default"}
        visible={Boolean(notification)}
        onVisibleChange={(open) => {
          if (!open) setNotification(null);
        }}
        message={notification?.message ?? ""}
        description={notification?.description ?? ""}
        confirmText="Đóng"
        onConfirm={() => setNotification(null)}
      />
    </div>
  );
}
