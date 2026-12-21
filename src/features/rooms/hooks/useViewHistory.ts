"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import viewHistoryApi from "../api/viewHistory.api";
import type { ViewHistoryQuery } from "../types/viewHistory.types";

export const viewHistoryKeys = {
  all: ["room-view-history"] as const,
  list: (params?: ViewHistoryQuery) =>
    [...viewHistoryKeys.all, "list", params ?? {}] as const,
};

export function useViewHistory(
  params?: ViewHistoryQuery,
  options?: { enabled?: boolean },
) {
  return useQuery({
    queryKey: viewHistoryKeys.list(params),
    queryFn: () => viewHistoryApi.list(params),
    placeholderData: keepPreviousData,
    enabled: options?.enabled ?? true,
  });
}

export function useRecordRoomView() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (roomId: string) => viewHistoryApi.recordView(roomId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: viewHistoryKeys.all });
    },
  });
}

export function useClearViewHistory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => viewHistoryApi.clearAll(),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: viewHistoryKeys.all });
    },
  });
}
