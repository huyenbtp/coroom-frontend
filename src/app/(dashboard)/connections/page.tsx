import type { Metadata } from "next";

import ConnectionsPage from "@/features/connections/components/ConnectionsPage";

export const metadata: Metadata = {
  title: "Tất cả kết nối | Coroom",
  description:
    "Danh sách những bạn cùng phòng bạn đã kết nối thành công trên Coroom.",
};

export default function ConnectionsRoute() {
  return <ConnectionsPage />;
}
