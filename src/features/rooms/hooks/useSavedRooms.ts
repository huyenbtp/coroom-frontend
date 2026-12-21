"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import savedRoomsApi from "../api/savedRooms.api";
import type {
  SavedRoomsQuery,
  SaveRoomResponse,
  UnsaveRoomResponse,
} from "../types/savedRooms.types";
import { roomKeys } from "./useRooms";
import { viewHistoryKeys } from "./useViewHistory";

export const savedRoomKeys = {
  all: ["saved-rooms"] as const,
  list: (params?: SavedRoomsQuery) =>
    [...savedRoomKeys.all, "list", params ?? {}] as const,
};

export function useSavedRooms(
  params?: SavedRoomsQuery,
  options?: { enabled?: boolean },
) {
  return useQuery({
    queryKey: savedRoomKeys.list(params),
    queryFn: () => savedRoomsApi.list(params),
    placeholderData: keepPreviousData,
    enabled: options?.enabled ?? true,
  });
}

export function useToggleSaveRoom() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      roomId,
      isSaved,
    }: {
      roomId: string;
      isSaved: boolean;
    }): Promise<SaveRoomResponse | UnsaveRoomResponse> =>
      isSaved ? savedRoomsApi.unsave(roomId) : savedRoomsApi.save(roomId),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: savedRoomKeys.all }),
        queryClient.invalidateQueries({ queryKey: viewHistoryKeys.all }),
        queryClient.invalidateQueries({ queryKey: roomKeys.lists() }),
        queryClient.invalidateQueries({ queryKey: roomKeys.details() }),
      ]);
    },
  });
}
