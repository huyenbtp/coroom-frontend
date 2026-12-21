"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  History,
  Trash2,
} from "lucide-react";
import AlertDialog from "@/components/shared/AlertDialog";
import EmptyState from "@/components/layout/state/EmptyState";
import ErrorState from "@/components/layout/state/ErrorState";
import { Button } from "@/components/ui/button";
import { extractApiErrorMessage, updateQueryParams } from "@/lib/utils";
import {
  useClearViewHistory,
  useViewHistory,
} from "../../hooks/useViewHistory";
import RoomCard from "../listing/RoomCard";
import RoomGridSkeleton from "./RoomGridSkeleton";

const DEFAULT_PAGE_LIMIT = 12;

export default function ViewHistoryPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const rawPage = Number(searchParams.get("page"));
  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

  const { data, isLoading, isFetching, isError, error, refetch } =
    useViewHistory({
      page,
      limit: DEFAULT_PAGE_LIMIT,
    });

  const { mutate: clearViewHistory, isPending: isClearing } =
    useClearViewHistory();

  const rooms = data?.data ?? [];
  const total = data?.meta.total ?? 0;
  const totalPages = data?.meta.totalPages ?? 0;

  const goToPage = (nextPage: number) => {
    const query = updateQueryParams(
      new URLSearchParams(searchParams.toString()),
      { page: nextPage <= 1 ? null : nextPage },
    );
    router.push(query ? `?${query}` : "/user/view-history");
  };

  const handleConfirmClear = () => {
    clearViewHistory(undefined, {
      onSuccess: () => {
        if (page > 1) {
          goToPage(1);
        }
      },
    });
  };

  return (
    <div className="space-y-6 sm:space-y-10 pb-10">
      <div className="flex justify-between gap-4 items-center pb-4 sm:pb-6 border-b border-border-soft">
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          Lịch sử xem tin
        </h1>

        {total > 0 && (
          <Button
            type="button"
            variant="destructive"
            disabled={isClearing}
            onClick={() => setConfirmClearOpen(true)}
          >
            <Trash2 className="size-4" />
            Xóa lịch sử
          </Button>
        )}
      </div>

      {isLoading ? (
        <RoomGridSkeleton count={8} />
      ) : isError ? (
        <ErrorState
          title="Không thể tải lịch sử xem tin"
          description={extractApiErrorMessage(
            error,
            "Đã xảy ra lỗi khi tải lịch sử xem phòng. Vui lòng thử lại.",
          )}
          onRetry={() => refetch()}
        />
      ) : rooms.length === 0 ? (
        <EmptyState
          icon={<History className="size-10" />}
          title="Bạn chưa xem tin đăng nào"
          description="Các phòng bạn đã xem sẽ được lưu lại tại đây."
          action={
            <Button asChild className="rounded-sm p-5 text-base">
              <Link href="/rooms">
                Khám phá phòng
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          }
        />
      ) : (
        <div className={isFetching ? "opacity-60 transition-opacity" : ""}>
          <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {rooms.map((room) => (
              <RoomCard key={room.id} data={room} size="md" />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-4">
              <Button
                variant="outline"
                size="sm"
                disabled={page <= 1}
                onClick={() => goToPage(page - 1)}
              >
                <ChevronLeft className="size-4" />
              </Button>

              <span className="text-sm">
                <span className="font-medium text-primary">{page}</span> /{" "}
                {totalPages}
              </span>

              <Button
                variant="outline"
                size="sm"
                disabled={page >= totalPages}
                onClick={() => goToPage(page + 1)}
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>
          )}
        </div>
      )}

      <AlertDialog
        visible={confirmClearOpen}
        onVisibleChange={setConfirmClearOpen}
        message="Xóa toàn bộ lịch sử xem tin?"
        description="Hành động này sẽ xóa toàn bộ danh sách các phòng bạn đã xem gần đây và không thể hoàn tác."
        confirmText="Xóa lịch sử"
        cancelText="Hủy"
        onConfirm={handleConfirmClear}
      />
    </div>
  );
}
