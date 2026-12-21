import axios from "@/lib/api/axios";
import type {
  PaginatedSavedRooms,
  SavedRoomsQuery,
  SaveRoomResponse,
  UnsaveRoomResponse,
} from "../types/savedRooms.types";

const MAX_PAGE_LIMIT = 20;

function buildPaginationParams(
  query?: SavedRoomsQuery,
): Record<string, number> {
  const params: Record<string, number> = {};
  if (!query) return params;

  if (query.page !== undefined) params.page = query.page;
  if (query.limit !== undefined) {
    params.limit = Math.min(query.limit, MAX_PAGE_LIMIT);
  }

  return params;
}

const savedRoomsApi = {
  list: (params?: SavedRoomsQuery) =>
    axios.get<PaginatedSavedRooms, PaginatedSavedRooms>("/rooms/saved", {
      params: buildPaginationParams(params),
    }),

  save: (roomId: string) =>
    axios.post<SaveRoomResponse, SaveRoomResponse>(`/rooms/${roomId}/save`),

  unsave: (roomId: string) =>
    axios.delete<UnsaveRoomResponse, UnsaveRoomResponse>(
      `/rooms/${roomId}/save`,
    ),
};

export default savedRoomsApi;
