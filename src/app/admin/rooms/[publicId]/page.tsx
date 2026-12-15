import { Suspense } from "react";
import { AdminRoomDetailPage } from "@/features/admin/components/rooms/detail/AdminRoomDetailPage";

export default function Page() {
  return (
    <Suspense>
      <AdminRoomDetailPage />
    </Suspense>
  );
}
