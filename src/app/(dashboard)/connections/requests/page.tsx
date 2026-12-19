import type { Metadata } from "next";

import ConnectionRequestsPage from "@/features/connections/components/ConnectionRequestsPage";

export const metadata: Metadata = {
  title: "Lời mời kết nối | Coroom",
  description:
    "Quản lý lời mời kết nối bạn cùng phòng đã nhận và đã gửi trên Coroom.",
};

export default function ConnectionRequestsRoute() {
  return <ConnectionRequestsPage />;
}
