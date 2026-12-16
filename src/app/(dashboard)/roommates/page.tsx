import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tìm roommate | Coroom",
  description:
    "Tìm bạn cùng phòng của bạn trên Coroom.",
};

export default function RoommateRoute() {
  return (
    <Link href={"/roommates/profile"}>
      Hồ sơ
    </Link>
  );
}
