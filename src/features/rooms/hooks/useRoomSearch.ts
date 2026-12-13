"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { useRooms, useMyRooms } from "./useRooms";
import {
  RoomApprovalStatus,
  RoomSortBy,
  RoomStatus,
  RoomType,
  type RoomQuery,
} from "../rooms.types";

const toNumber = (value: string | null): number | undefined => {
  if (!value) return undefined;
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
};

const toText = (value: string | null): string | undefined => {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
};

const toEnum = <T extends string>(
  value: string | null,
  allowed: readonly T[],
): T | undefined =>
  value && (allowed as readonly string[]).includes(value)
    ? (value as T)
    : undefined;

export function parseRoomQuery(params: URLSearchParams): RoomQuery {
  return {
    q: toText(params.get("q")),
    type: toEnum(params.get("type"), Object.values(RoomType)),
    city: toText(params.get("city")),
    district: toText(params.get("district")),
    minPrice: toNumber(params.get("minPrice")),
    maxPrice: toNumber(params.get("maxPrice")),
    minArea: toNumber(params.get("minArea")),
    maxArea: toNumber(params.get("maxArea")),
    approvalStatus: toEnum(
      params.get("approvalStatus"),
      Object.values(RoomApprovalStatus),
    ),
    status: toEnum(params.get("status"), Object.values(RoomStatus)),
    page: toNumber(params.get("page")) ?? 1,
    limit: toNumber(params.get("limit")) ?? 10,
    sort: toEnum(params.get("sort"), Object.values(RoomSortBy)) ?? RoomSortBy.RELEVANCE,
  };
}

export function useRoomSearch() {
  const searchParams = useSearchParams();

  // Chuỗi query là key để React Query nhận biết khi URL đổi
  const query = useMemo(
    () => parseRoomQuery(new URLSearchParams(searchParams.toString())),
    [searchParams],
  );

  return useRooms(query);
}

export function useMyPostSearch() {
  const searchParams = useSearchParams();

  // Chuỗi query là key để React Query nhận biết khi URL đổi
  const query = useMemo(
    () => parseRoomQuery(new URLSearchParams(searchParams.toString())),
    [searchParams],
  );

  return useMyRooms(query);
}