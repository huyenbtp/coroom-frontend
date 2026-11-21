"use client"

import MyPostDetailPage from "@/features/rooms/components/detail/MyPostDetailPage";
import { Suspense } from "react";

export default function MyPostDetailRoute() {

  return (
    <>
      <Suspense>
        <MyPostDetailPage />
      </Suspense>
    </>
  );
}