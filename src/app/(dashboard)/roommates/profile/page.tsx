import type { Metadata } from "next";
import RoommateProfilePage from "@/features/roommates/components/profile/RoommateProfilePage";

export const metadata: Metadata = {
  title: "Hồ sơ roommate | Coroom",
  description:
    "Tạo hoặc chỉnh sửa hồ sơ tìm bạn cùng phòng của bạn trên Coroom.",
};

export default function RoommateProfileRoute() {
  return <RoommateProfilePage />;
}
