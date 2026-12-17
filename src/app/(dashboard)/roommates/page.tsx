import { Suspense } from "react";
import type { Metadata } from "next";

import RoommatesPage from "@/features/roommates/components/listing/RoommatesPage";
import RoommatesPageSkeleton from "@/features/roommates/components/listing/RoommatesPageSkeleton";

export const metadata: Metadata = {
  title: "Tìm roommate | Coroom",
  description:
    "Khám phá danh sách bạn cùng phòng đề xuất được xếp hạng theo điểm tương hợp trên Coroom.",
};

export default function RoommateRoute() {
  return (
    <Suspense fallback={<RoommatesPageSkeleton />}>
      <RoommatesPage />
    </Suspense>
  );
}
