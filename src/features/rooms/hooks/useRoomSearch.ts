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

const toBoolean = (value: string | null): boolean | undefined => {
  if (value === "true") return true;
  if (value === "false") return false;
  return undefined;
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
  const rawAmenities = params.get("amenityIds");
  const amenityIds = rawAmenities
    ? rawAmenities
        .split(",")
        .map((id) => id.trim())
        .filter(Boolean)
    : undefined;

  return {
    q: toText(params.get("q")),
    type: toEnum(params.get("type"), Object.values(RoomType)),
    city: toText(params.get("city")),
    district: toText(params.get("district")),
    minPrice: toNumber(params.get("minPrice")),
    maxPrice: toNumber(params.get("maxPrice")),
    minArea: toNumber(params.get("minArea")),
    maxArea: toNumber(params.get("maxArea")),
    occupants: toNumber(params.get("occupants")),
    allowSmoking: toBoolean(params.get("allowSmoking")),
    allowPets: toBoolean(params.get("allowPets")),
    amenityIds: amenityIds && amenityIds.length > 0 ? amenityIds : undefined,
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