"use client"

import { ArrowRight } from "lucide-react";
import { Roommate } from "../../roommates/roommates.types";
import { Button } from "@/components/ui/button";
import { RoommatesList } from "@/features/roommates/components/listing/RoommatesList";

const roommates: Roommate[] = [
  {
    id: "1",
    name: "Mai",
    occupation: "Sinh viên",
    preferences: ["Dậy sớm", "Nuôi mèo", "Gọn gàng"],
    avatarUrl: "https://picsum.photos/100?random=1",
    score: 95,
    connected: true,
  },
  {
    id: "2",
    name: "Hà",
    occupation: "Sinh viên",
    preferences: ["Thích nấu ăn", "Nuôi mèo", "Gọn gàng"],
    avatarUrl: "https://picsum.photos/100?random=2",
    score: 92,
    connected: false,
  },
  {
    id: "3",
    name: "Ánh",
    occupation: "Sinh viên",
    preferences: ["Dậy sớm", "Thích coi phim", "Gọn gàng"],
    score: 88,
    avatarUrl: "https://picsum.photos/100?random=3",
    connected: false,
  },
];

export default function SuggestedRoommatesSection() {
  return (
    <section className="flex flex-col pt-12 sm:pt-14">
      <div className="mb-8">
        <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          Roommate <span className="text-primary">hợp "vibe"</span> với bạn
        </h2>
      </div>

      <RoommatesList data={roommates} type="grid" />

      <Button
        variant="outline"
        className="py-5 px-24 self-center rounded-xl font-bold"
      >
        Xem thêm <ArrowRight size={16} />
      </Button>
    </section>
  );
}