import type { PaginationMeta, Room } from "../rooms.types";

export interface SavedRoomItem extends Room {
  isSaved: true;
  savedAt: string;
}

export type SavedRoomsQuery = {
  page?: number;
  limit?: number;
};

export type PaginatedSavedRooms = {
  data: SavedRoomItem[];
  meta: PaginationMeta;
};

export type SaveRoomResponse = {
  roomId: string;
  isSaved: true;
  savedAt: string;
};

export type UnsaveRoomResponse = {
  roomId: string;
  isSaved: false;
  message: string;
};
