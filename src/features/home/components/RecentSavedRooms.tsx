"use client"

import { ArrowRight } from "lucide-react";
import { Room } from "../../rooms/rooms.types";
import { Button } from "@/components/ui/button";
import RoomCard from "@/features/rooms/components/listing/RoomCard";

const rooms: Room[] = [
  { id: "1", publicId: "000001", title: "Phòng sáng, thoáng gần trung tâm", type: "BOARDING_HOUSE", district: "Bình Thạnh", city: "TP.HCM", area: 25, price: 3500000, cover: "https://picsum.photos/200/300", approvalStatus: "APPROVED", status: "ACTIVE", isRented: true, createdAt: "2026-11-14T09:32:04", posterNameSnapshot: "Phương", posterAvatarSnapshot: "https://picsum.photos/100", isSaved: false, },
  { id: "2", publicId: "000002", title: "Phòng tiện nghi cho sinh viên", type: "BOARDING_HOUSE", district: "Thủ Đức", city: "TP.HCM", area: 22, price: 2800000, cover: "https://picsum.photos/200/300", approvalStatus: "APPROVED", status: "ACTIVE", isRented: false, createdAt: "2026-11-14T09:32:04", posterNameSnapshot: "Lan", isSaved: true, },
];

export default function RecentSavedRoomsSection() {
  return (
    <section className="flex flex-col py-12 sm:py-14">
      <div className="mb-8">
        <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          Phòng đã lưu gần đây
        </h2>
      </div>

      <div className="mb-8 gap-5 grid sm:grid-cols-2 lg:grid-cols-3">
        {rooms.map((room) => (
          <RoomCard
            key={room.id}
            data={room}
            size="sm"
          />
        ))}
      </div>

      <Button
        variant="outline"
        className="py-5 px-24 self-center rounded-xl font-bold"
      >
        Xem tất cả <ArrowRight size={16} />
      </Button>
    </section>
  );
}
