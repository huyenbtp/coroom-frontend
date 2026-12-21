"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Bookmark, ChevronLeft, ChevronRight } from "lucide-react";
import EmptyState from "@/components/layout/state/EmptyState";
import ErrorState from "@/components/layout/state/ErrorState";
import { Button } from "@/components/ui/button";
import { extractApiErrorMessage, updateQueryParams } from "@/lib/utils";
import { useSavedRooms } from "../../hooks/useSavedRooms";
import RoomCard from "../listing/RoomCard";
import RoomGridSkeleton from "./RoomGridSkeleton";

const DEFAULT_PAGE_LIMIT = 12;

export default function SavedRoomsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const rawPage = Number(searchParams.get("page"));
  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

  const { data, isLoading, isFetching, isError, error, refetch } =
    useSavedRooms({
      page,
      limit: DEFAULT_PAGE_LIMIT,
    });

  const rooms = data?.data ?? [];
  const total = data?.meta.total ?? 0;
  const totalPages = data?.meta.totalPages ?? 0;

  const goToPage = (nextPage: number) => {
    const query = updateQueryParams(
      new URLSearchParams(searchParams.toString()),
      { page: nextPage <= 1 ? null : nextPage },
    );
    router.push(query ? `?${query}` : "/user/saved");
  };

  return (
    <div className="space-y-6 sm:space-y-10 pb-10">
      <div className="flex justify-between gap-4 items-center pb-4 sm:pb-6 border-b border-border-soft">
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          Phòng đã lưu
        </h1>
      </div>

      {isLoading ? (
        <RoomGridSkeleton count={8} />
      ) : isError ? (
        <ErrorState
          title="Không thể tải danh sách phòng đã lưu"
          description={extractApiErrorMessage(
            error,
            "Đã xảy ra lỗi khi tải phòng đã lưu. Vui lòng thử lại.",
          )}
          onRetry={() => refetch()}
        />
      ) : rooms.length === 0 ? (
        <EmptyState
          icon={<Bookmark className="size-10" />}
          title="Bạn chưa lưu phòng nào"
          description="Nhấn biểu tượng trái tim trên tin đăng để lưu và xem lại sau."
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
              <RoomCard
                key={room.id}
                data={room}
                size="md"
                onSaveToggled={(nextSaved) => {
                  if (!nextSaved && rooms.length === 1 && page > 1) {
                    goToPage(page - 1);
                  }
                }}
              />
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
    </div>
  );
}
