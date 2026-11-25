"use client";

import { Suspense, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import AlertDialog from "@/components/shared/AlertDialog";
import { updateQueryParams } from "@/lib/utils"
import { ChevronLeft, ChevronRight, Package, Plus } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import MyPostCard from "@/features/rooms/components/listing/MyPostCard";
import MyPostsFilter from "@/features/rooms/components/listing/MyPostsFilter";
import { useMyPostSearch } from "@/features/rooms/hooks/useRoomSearch";

function MyPostsResult() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const { data, isLoading, isFetching } = useMyPostSearch();
  const posts = data?.data ?? [];
  const total = data?.meta.total ?? 0;

  const totalPages = Math.ceil(total / 10);
  const rawPage = Number(searchParams.get("page"));
  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

  const goToPage = (newPage: number) => {
    const newQuery = updateQueryParams(searchParams, {
      page: newPage,
    });

    router.push(`?${newQuery}`);
  }

  return (
    <>
      {isLoading ? (
        <span>Đang tải..</span>
      ) : posts.length === 0 ? (     //empty state
        <div className="flex flex-col gap-3 items-center justify-center text-center pt-20">
          <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
            Không tìm thấy tin đăng
          </h2>
          <p className="text-base text-accent-foreground sm:text-lg">
            Bạn hiện tại không có tin đăng nào cho trạng thái này
          </p>
          <Button
            className="mt-2 p-6 pl-5 gap-3"
            onClick={() => router.push("my-posts/new")}
          >
            <Plus className="size-5" />
            Đăng tin
          </Button>
        </div>
      ) : (
        <div className={isFetching ? "opacity-60 transition-opacity" : ""}>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {posts.map((post) => (
              <MyPostCard key={post.id} data={post} />
            ))}
          </div>

          <div className="mt-8 flex justify-center items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              disabled={page <= 1}
              onClick={() => goToPage(page - 1)}
            >
              <ChevronLeft />
            </Button>

            <span className="font-medium text-primary">{page}</span> / {totalPages}

            <Button
              variant="outline"
              size="sm"
              disabled={page >= totalPages}
              onClick={() => goToPage(page + 1)}
            >
              <ChevronRight />
            </Button>
          </div>
        </div>
      )}
    </>
  )
}

export default function MyPostsPage() {
  const router = useRouter();

  const [isAlertDialogOpen, setIsAlertDialogOpen] = useState(false);

  return (
    <>
      <div className="flex flex-col sm:flex-row gap-4 justify-between sm:items-center pt-4">
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          Tin đăng của tôi
        </h1>
        <Button
          className="p-6 pl-5 gap-3"
            onClick={() => router.push("my-posts/new")}
        >
          <Plus className="size-5" />
          Đăng tin
        </Button>
      </div>

      <Suspense>
        <div className="flex border-b mt-5 overflow-x-auto scroll-fade-x  scrollbar-none">
          <MyPostsFilter />
        </div>

        <div className="flex-1 my-8">
          <MyPostsResult />
        </div>
      </Suspense>
    </>
  )
}