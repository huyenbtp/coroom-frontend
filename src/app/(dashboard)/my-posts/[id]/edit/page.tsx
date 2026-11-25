import EditRoomPage from "@/features/rooms/components/edit/EditRoomPage";
import { Suspense } from "react";

export default function EditRoomPostRoute() {
  return (
    <Suspense>
      <EditRoomPage />
    </Suspense>
  );
}
