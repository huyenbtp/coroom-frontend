import axios from "@/lib/api/axios";
import type {
  ClearViewHistoryResponse,
  PaginatedRoomViewHistory,
  RecordRoomViewResponse,
  ViewHistoryQuery,
} from "../types/viewHistory.types";

const MAX_PAGE_LIMIT = 20;

function buildPaginationParams(
  query?: ViewHistoryQuery,
): Record<string, number> {
  const params: Record<string, number> = {};
  if (!query) return params;

  if (query.page !== undefined) params.page = query.page;
  if (query.limit !== undefined) {
    params.limit = Math.min(query.limit, MAX_PAGE_LIMIT);
  }

  return params;
}

const viewHistoryApi = {
  list: (params?: ViewHistoryQuery) =>
    axios.get<PaginatedRoomViewHistory, PaginatedRoomViewHistory>(
      "/rooms/view-history",
      {
        params: buildPaginationParams(params),
      },
    ),

  recordView: (roomId: string) =>
    axios.post<RecordRoomViewResponse, RecordRoomViewResponse>(
      `/rooms/${roomId}/view`,
    ),

  clearAll: () =>
    axios.delete<ClearViewHistoryResponse, ClearViewHistoryResponse>(
      "/rooms/view-history",
    ),
};

export default viewHistoryApi;
