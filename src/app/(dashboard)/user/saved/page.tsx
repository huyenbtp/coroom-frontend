import { Suspense } from "react";
import type { Metadata } from "next";
import SavedRoomsPage from "@/features/rooms/components/user/SavedRoomsPage";
import RoomGridSkeleton from "@/features/rooms/components/user/RoomGridSkeleton";

export const metadata: Metadata = {
  title: "Phòng đã lưu | Coroom",
  description: "Xem lại danh sách các tin đăng phòng bạn đã lưu trên Coroom.",
};

export default function UserSavedRoomsRoute() {
  return (
    <Suspense fallback={<RoomGridSkeleton count={8} />}>
      <SavedRoomsPage />
    </Suspense>
  );
}
