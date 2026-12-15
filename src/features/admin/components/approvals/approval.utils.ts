import dayjs from "dayjs";
import type { RoomImage } from "@/features/rooms/rooms.types";

export function getOrderedRoomImages(
  images?: RoomImage[] | null,
): RoomImage[] {
  if (!Array.isArray(images) || images.length === 0) return [];
  const covers = images.filter((img) => img.isCover);
  const others = images.filter((img) => !img.isCover);
  return [...covers, ...others];
}

export function getCoverImageUrl(images?: RoomImage[] | null): string {
  const ordered = getOrderedRoomImages(images);
  return ordered[0]?.imageUrl ?? "";
}

export function formatWaitingTime(createdAt: string): string {
  const created = dayjs(createdAt);
  if (!created.isValid()) return "";

  const diffMinutes = Math.max(0, dayjs().diff(created, "minute"));
  if (diffMinutes < 1) return "Vừa gửi";
  if (diffMinutes < 60) return `Đã chờ ${diffMinutes} phút`;

  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `Đã chờ ${diffHours} giờ`;

  const diffDays = Math.floor(diffHours / 24);
  return `Đã chờ ${diffDays} ngày`;
}

export function isWaitingLong(createdAt: string): boolean {
  const created = dayjs(createdAt);
  if (!created.isValid()) return false;
  return dayjs().diff(created, "hour") >= 24;
}
