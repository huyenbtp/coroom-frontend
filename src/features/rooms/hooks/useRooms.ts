"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import roomApi from "../rooms.api";

import type { RoomQuery } from "../rooms.types";

export const roomKeys = {
  all: ["rooms"] as const,
  lists: () => [...roomKeys.all, "list"] as const,
  list: (params?: RoomQuery) => [...roomKeys.lists(), params ?? {}] as const,
  mine: (params?: RoomQuery) => [...roomKeys.all, "mine", params ?? {}] as const,
  details: () => [...roomKeys.all, "detail"] as const,
  detail: (publicId: string) => [...roomKeys.details(), publicId] as const,
  detailMyPost: (publicId: string) =>
    [...roomKeys.details(), "mine", publicId] as const,
};

export function useRooms(
  params?: RoomQuery,
  options?: { enabled?: boolean },
) {
  return useQuery({
    queryKey: roomKeys.list(params),
    queryFn: () => roomApi.list(params),
    placeholderData: keepPreviousData, // giữ dữ liệu cũ khi đổi trang
    enabled: options?.enabled ?? true,
  });
}

export function useMyRooms(params?: RoomQuery) {
  return useQuery({
    queryKey: roomKeys.mine(params),
    queryFn: () => roomApi.getMine(params),
    placeholderData: keepPreviousData,
  });
}

export function useRoom(publicId: string) {
  return useQuery({
    queryKey: roomKeys.detail(publicId),
    queryFn: () => roomApi.getPublicRoomDetail(publicId),
    enabled: !!publicId,
  });
}

export function useMyPostDetail(publicId: string) {
  return useQuery({
    queryKey: roomKeys.detailMyPost(publicId),
    queryFn: () => roomApi.getMyPostDetail(publicId),
    enabled: !!publicId,
  });
}
