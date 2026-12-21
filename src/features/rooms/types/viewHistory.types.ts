import type { PaginationMeta, Room } from "../rooms.types";

export interface RoomViewHistoryItem extends Room {
  isSaved: boolean;
  viewedAt: string;
  viewCount: number;
}

export type ViewHistoryQuery = {
  page?: number;
  limit?: number;
};

export type PaginatedRoomViewHistory = {
  data: RoomViewHistoryItem[];
  meta: PaginationMeta;
};

export type RecordRoomViewResponse = {
  roomId: string;
  viewedAt: string;
  viewCount: number;
};

export type ClearViewHistoryResponse = {
  deletedCount: number;
  message: string;
};
