"use client";

import { useEffect, useRef } from "react";
import dayjs from "dayjs";
import { Camera, Clock, MapPin } from "lucide-react";
import { ImageWithFallback } from "@/components/shared/ImageWithFallback";
import { cn, formatPrice, formatShortLocation } from "@/lib/utils";
import type { AdminRoomItem } from "../../admin.types";
import {
  formatWaitingTime,
  getCoverImageUrl,
  isWaitingLong,
} from "./approval.utils";

interface ApprovalRoomCardProps {
  room: AdminRoomItem;
  isSelected?: boolean;
  onSelect: (room: AdminRoomItem) => void;
}

export function ApprovalRoomCard({
  room,
  isSelected = false,
  onSelect,
}: ApprovalRoomCardProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isSelected) {
      buttonRef.current?.scrollIntoView({
        block: "nearest",
        behavior: "smooth",
      });
    }
  }, [isSelected]);

  const coverUrl = getCoverImageUrl(room.images);
  const imageCount = room.images?.length ?? 0;
  const location = formatShortLocation(room.district, room.city);
  const waitingLabel = formatWaitingTime(room.createdAt);
  const waitingLong = isWaitingLong(room.createdAt);

  return (
    <button
      ref={buttonRef}
      type="button"
      aria-pressed={isSelected}
      onClick={() => onSelect(room)}
      className={cn(
        "group relative flex w-full cursor-pointer items-start gap-3 rounded-2xl border p-3 text-left transition-all outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
        isSelected
          ? "border-primary bg-primary/[0.06] ring-1 ring-primary/25 shadow-xs"
          : "border-border-soft bg-card hover:border-primary/40 hover:bg-muted/40",
      )}
    >
      {isSelected && (
        <span
          aria-hidden="true"
          className="absolute top-3 bottom-3 left-0 w-1 rounded-r-full bg-primary"
        />
      )}

      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-border-soft/70">
        <ImageWithFallback
          src={coverUrl}
          alt={room.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {imageCount > 0 && (
          <span className="absolute right-1 bottom-1 inline-flex items-center gap-0.5 rounded-md bg-foreground/75 px-1.5 py-0.5 text-[10px] font-bold text-white">
            <Camera className="size-2.5" />
            {imageCount}
          </span>
        )}
      </div>

      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-center justify-between gap-1.5">
          <span className="text-[11px] font-bold tracking-tight text-muted-foreground">
            #{room.publicId}
          </span>
          {waitingLabel && (
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold",
                waitingLong
                  ? "bg-amber-100 text-amber-800"
                  : "bg-secondary text-primary",
              )}
            >
              <Clock className="size-2.5" />
              {waitingLabel}
            </span>
          )}
        </div>

        <h3 className="line-clamp-2 text-sm leading-snug font-bold text-foreground">
          {room.title}
        </h3>

        <div className="flex flex-wrap items-baseline gap-1.5 text-xs">
          <span className="font-extrabold text-success1">
            {formatPrice(room.price)}
          </span>
          <span className="text-border">•</span>
          <span className="font-semibold text-foreground">{room.area} m²</span>
        </div>

        {location && (
          <p className="flex items-center gap-1 truncate text-[11px] text-muted-foreground">
            <MapPin className="size-3 shrink-0" />
            <span className="truncate">{location}</span>
          </p>
        )}

        <div className="flex items-center justify-between gap-2 pt-0.5 text-[11px] text-muted-foreground">
          <span className="truncate font-medium text-accent-foreground">
            {room.posterNameSnapshot}
          </span>
          <span className="shrink-0">
            {dayjs(room.createdAt).format("DD/MM - HH:mm")}
          </span>
        </div>
      </div>
    </button>
  );
}
