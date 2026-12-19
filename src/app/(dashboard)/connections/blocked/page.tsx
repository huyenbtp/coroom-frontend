import type { Metadata } from "next";

import BlockedPage from "@/features/connections/components/BlockedPage";

export const metadata: Metadata = {
  title: "Đã chặn | Coroom",
  description: "Quản lý danh sách người dùng bạn đã chặn trên Coroom.",
};

export default function BlockeRoute() {
  return <BlockedPage />;
}
