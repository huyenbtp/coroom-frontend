import { Suspense } from "react";
import { AdminRoomsPage } from "@/features/admin/components/rooms/AdminRoomsPage";

export default function Page() {
  return (
    <Suspense>
      <AdminRoomsPage />
    </Suspense>
  );
}
