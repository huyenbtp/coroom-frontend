import { Suspense } from "react";
import type { Metadata } from "next";
import ViewHistoryPage from "@/features/rooms/components/user/ViewHistoryPage";
import RoomGridSkeleton from "@/features/rooms/components/user/RoomGridSkeleton";

export const metadata: Metadata = {
  title: "Lịch sử xem tin | Coroom",
  description: "Xem lại các tin đăng phòng bạn đã truy cập gần đây trên Coroom.",
};

export default function UserViewHistoryRoute() {
  return (
    <Suspense fallback={<RoomGridSkeleton count={8} />}>
      <ViewHistoryPage />
    </Suspense>
  );
}
