"use client"

import { RoommateCard } from "./RoommateCard";
import { Roommate } from "../../roommates.types";
import { cn } from "cn";

interface RoommatesListProps {
  data: Roommate[];
  type?: "default" | "grid";
  className?: string;
}

export function RoommatesList({
  data,
  type = "default",
  className = ""
}: RoommatesListProps) {
  return (
    <div
      className={cn(
        "mb-8 flex flex-col gap-5",
        type === "grid" && "grid sm:grid-cols-2 lg:grid-cols-3 ",
        className
      )}
    >
      {data.map((roommate) => (
        <RoommateCard
          key={roommate.id}
          data={roommate}
          size={type === "grid" ? "sm" : "lg"}
        />
      ))}
    </div>
  );
}
