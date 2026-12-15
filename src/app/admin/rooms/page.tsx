import { Suspense } from "react";
import { AdminRoomsPage } from "@/features/admin/components/rooms/list/AdminRoomsPage";

export default function Page() {
  return (
    <Suspense>
      <AdminRoomsPage />
    </Suspense>
  );
}
