import { Suspense } from "react";
import RoomDetailPage from "@/features/rooms/components/detail/RoomDetailPage";

export default function PublicRoomDetailRoute() {
  return (
    <Suspense>
      <RoomDetailPage />
    </Suspense>
  );
}
