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
  detail: (id: string) => [...roomKeys.details(), id] as const,
  detailMyPost: (id: string) => [...roomKeys.details(), "mine", id] as const,
};

export function useRooms(params?: RoomQuery) {
  return useQuery({
    queryKey: roomKeys.list(params),
    queryFn: () => roomApi.list(params),
    placeholderData: keepPreviousData, // giữ dữ liệu cũ khi đổi trang
  });
}

export function useMyRooms(params?: RoomQuery) {
  return useQuery({
    queryKey: roomKeys.mine(params),
    queryFn: () => roomApi.getMine(params),
    placeholderData: keepPreviousData,
  });
}

export function useRoom(id: string) {
  return useQuery({
    queryKey: roomKeys.detail(id),
    queryFn: () => roomApi.getPublicRoomDetail(id),
    enabled: !!id,
  });
}

export function useMyPostDetail(id: string) {
  return useQuery({
    queryKey: roomKeys.detailMyPost(id),
    queryFn: () => roomApi.getMyPostDetail(id),
    enabled: !!id,
  });
}