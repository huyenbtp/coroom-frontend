"use client"

import { ArrowRight } from "lucide-react";
import { Room } from "../../rooms/rooms.types";
import { Button } from "@/components/ui/button";
import RoomsList from "@/features/rooms/components/listing/RoomsList";

const rooms: Room[] = [
  { id: "1", publicId: "000001", title: "Phòng sáng, thoáng gần trung tâm", type: "BOARDING_HOUSE", district: "Bình Thạnh", city: "TP.HCM", area: 25, price: 3500000, cover: "https://picsum.photos/200/300", approvalStatus: "APPROVED", status: "ACTIVE", isRented: false, createdAt: "2026-11-14T09:32:04", posterNameSnapshot: "Phương", posterAvatarSnapshot: "https://picsum.photos/100", isSaved: false, },
  { id: "2", publicId: "000002", title: "Phòng tiện nghi cho sinh viên", type: "BOARDING_HOUSE", district: "Thủ Đức", city: "TP.HCM", area: 22, price: 2800000, cover: "https://picsum.photos/200/300", approvalStatus: "APPROVED", status: "ACTIVE", isRented: false, createdAt: "2026-11-14T09:32:04", posterNameSnapshot: "Lan", isSaved: true, },
  { id: "3", publicId: "000003", title: "Studio riêng tư, nhiều ánh sáng", type: "APARTMENT", district: "Phú Nhuận", city: "TP.HCM", area: 30, price: 4500000, cover: "https://picsum.photos/200/300", approvalStatus: "APPROVED", status: "ACTIVE", isRented: false, createdAt: "2026-11-14T09:32:04", posterNameSnapshot: "Hùng", isSaved: false, },
  { id: "4", publicId: "000004", title: "Phòng chia sẻ không gian sinh hoạt", type: "BOARDING_HOUSE", district: "Gò Vấp", city: "TP.HCM", area: 20, price: 2400000, cover: "https://picsum.photos/200/300", approvalStatus: "APPROVED", status: "ACTIVE", isRented: true, createdAt: "2026-11-14T09:32:04", posterNameSnapshot: "Mai", isSaved: false, },
  { id: "5", publicId: "000005", title: "Phòng trọ có gác sạch sẽ", type: "BOARDING_HOUSE", district: "Thủ Đức", city: "TP.HCM", area: 20, price: 2400000, cover: "https://picsum.photos/200/300", approvalStatus: "APPROVED", status: "ACTIVE", isRented: false, createdAt: "2026-11-14T09:32:04", posterNameSnapshot: "Thanh", isSaved: false, },
];

export default function RecommendedRoomsSection() {
  return (
    <section className="flex flex-col pt-12 sm:pt-14">
      <div className="mb-8">
        <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          Phòng đề xuất cho bạn
        </h2>
      </div>

      <RoomsList data={rooms} type="grid" />

      <Button
        variant="outline"
        className="py-5 px-24 self-center rounded-xl font-bold"
      >
        Xem thêm <ArrowRight size={16} />
      </Button>
    </section>
  );
}
