"use client";

import { Suspense, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import AlertDialog from "@/components/shared/AlertDialog";
import { cn, updateQueryParams } from "@/lib/utils"
import { ChevronLeft, ChevronRight, Package, Plus } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { MyPost } from "@/features/rooms/rooms.types";
import MyPostCard from "@/features/rooms/components/MyPostCard";
import MyPostsFilter from "@/features/rooms/components/MyPostsFilter";

const rooms: MyPost[] = [
  { id: "1", title: "Phòng sáng, thoáng gần trung tâm", type: "BOARDING_HOUSE", district: "Bình Thạnh", city: "TP.HCM", area: 25, price: 3500000, cover: "https://picsum.photos/200/300", status: "APPROVED", createdAt: "2026-11-14T09:32:04", numberOfViews: 10, numberOfSaves: 2, numberOfContacts: 1 },
  { id: "2", title: "Phòng tiện nghi cho sinh viên", type: "BOARDING_HOUSE", district: "Thủ Đức", city: "TP.HCM", area: 22, price: 2800000, cover: "https://picsum.photos/200/300", status: "PENDING", createdAt: "2026-11-14T09:32:04", numberOfViews: 0, numberOfSaves: 0, numberOfContacts: 0 },
  { id: "3", title: "Studio riêng tư, nhiều ánh sáng", type: "APARTMENT", district: "Phú Nhuận", city: "TP.HCM", area: 30, price: 4500000, cover: "https://picsum.photos/200/300", status: "HIDDEN", createdAt: "2026-11-14T09:32:04", numberOfViews: 22, numberOfSaves: 5, numberOfContacts: 2 },
  { id: "4", title: "Phòng chia sẻ không gian sinh hoạt", type: "BOARDING_HOUSE", district: "Gò Vấp", city: "TP.HCM", area: 20, price: 2400000, cover: "https://picsum.photos/200/300", status: "REJECTED", createdAt: "2026-11-14T09:32:04", numberOfViews: 0, numberOfSaves: 0, numberOfContacts: 0 },
  { id: "5", title: "Phòng trọ có gác sạch sẽ", type: "BOARDING_HOUSE", district: "Thủ Đức", city: "TP.HCM", area: 20, price: 2400000, cover: "https://picsum.photos/200/300", status: "RENTED", createdAt: "2026-11-14T09:32:04", numberOfViews: 10, numberOfSaves: 2, numberOfContacts: 1 },
];


export default function MyPostsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoading, setLoading] = useState(false);

  const [data, setData] = useState<any[]>(rooms);
  const total = data.length;
  const totalPages = Math.ceil(total / 10);
  const rawPage = Number(searchParams.get("page"));
  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

  const [isAlertDialogOpen, setIsAlertDialogOpen] = useState(false);

  function goToPage(newPage: number) {
    const newQuery = updateQueryParams(searchParams, {
      page: newPage,
    });

    router.push(`?${newQuery}`);
  }

  return (
    <>
      <div className="flex flex-col sm:flex-row gap-4 justify-between sm:items-center pt-4">
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          Tin đăng của tôi
        </h1>
        <Button
          className="p-6 pl-5 gap-3"
          onClick={() => router.push("../new")}
        >
          <Plus className="size-5" />
          Đăng tin
        </Button>
      </div>

      <div className="flex border-b mt-5 overflow-x-auto scroll-fade-x  scrollbar-none">
        <MyPostsFilter />
      </div>

      <div className="flex-1 space-y-8 mt-8">
        {isLoading ? (
          <span>Đang tải..</span>
        ) : data.length === 0 ? (     //empty state
          <div className="flex flex-col gap-3 items-center justify-center text-center pt-20">
            <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
              Không tìm thấy tin đăng
            </h2>
            <p className="text-base text-accent-foreground sm:text-lg">
              Bạn hiện tại không có tin đăng nào cho trạng thái này
            </p>
            <Button
              className="mt-2 p-6 pl-5 gap-3"
              onClick={() => router.push("./new")}
            >
              <Plus className="size-5" />
              Đăng tin
            </Button>
          </div>
        ) : (
          <Suspense>
            <div>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {data.map((post) => (
                  <MyPostCard key={post.id} data={post} />
                ))}
              </div>

              <div className="flex justify-center items-center gap-4">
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
          </Suspense>
        )}
      </div>
    </>
  )
}