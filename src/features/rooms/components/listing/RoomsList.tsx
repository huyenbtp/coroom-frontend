"use client"

import RoomCard from "./RoomCard";
import { Room } from "../../rooms.types";
import { cn } from "cn";

interface RoomsListProps {
  data: Room[];
  type?: "default" | "grid";
  className?: string;
}

export default function RoomsList({
  data,
  type = "default",
  className = ""
}: RoomsListProps) {
  return (
    <div
      className={cn(
        "mb-8 flex flex-col gap-5",
        type === "grid" && "grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5",
        className
      )}
    >
      {data.map((room) => (
        <RoomCard
          key={room.id}
          data={room}
          size={type === "grid" ? "md" : "lg"}
        />
      ))}
    </div>
  );
}
