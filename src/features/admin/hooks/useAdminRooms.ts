"use client";

import { useMemo } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import adminApi from "../admin.api";
import type {
  AdminRoomItem,
  AdminRoomQuery,
  AdminUser,
  PaginatedAdminRooms,
} from "../admin.types";

export const adminKeys = {
  all: ["admin"] as const,
  users: () => [...adminKeys.all, "users"] as const,
  rooms: () => [...adminKeys.all, "rooms"] as const,
  roomsList: (query: AdminRoomQuery) => [...adminKeys.rooms(), query] as const,
};

function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();
}

function matchesKeyword(
  room: AdminRoomItem,
  normalizedKeyword: string,
  usersById: Record<string, AdminUser>,
): boolean {
  const poster = usersById[room.landlordId];
  const searchableParts = [
    room.id,
    room.title,
    room.address,
    room.ward ?? "",
    room.district ?? "",
    room.city,
    poster?.fullName ?? "",
    poster?.email ?? "",
    poster?.phone ?? "",
  ];

  return searchableParts.some((part) =>
    normalizeText(part).includes(normalizedKeyword),
  );
}

export function useAdminUsers() {
  const query = useQuery({
    queryKey: adminKeys.users(),
    queryFn: () => adminApi.getUsers(),
    staleTime: 60 * 1000,
  });

  const users = useMemo(() => query.data ?? [], [query.data]);

  const usersById = useMemo(() => {
    const map: Record<string, AdminUser> = {};
    for (const user of users) {
      map[user.id] = user;
    }
    return map;
  }, [users]);

  const landlords = useMemo(
    () => users.filter((u) => u.role === "LANDLORD"),
    [users],
  );

  return {
    ...query,
    users,
    usersById,
    landlords,
  };
}

const MAX_KEYWORD_SCAN_PAGES = 15;
const BACKEND_MAX_LIMIT = 20;

export function useAdminRooms(
  query: AdminRoomQuery,
  usersById: Record<string, AdminUser>,
) {
  const keyword = query.q?.trim() ?? "";
  const hasUsersMap = Object.keys(usersById).length > 0;

  return useQuery<PaginatedAdminRooms>({
    queryKey: [...adminKeys.roomsList(query), keyword ? hasUsersMap : false],
    queryFn: async () => {
      // Không có từ khóa: phân trang trực tiếp trên server
      if (!keyword) {
        return adminApi.getRooms(query);
      }

      // Backend không hỗ trợ tham số tìm kiếm từ khóa (forbidNonWhitelisted: true),
      // nên gom kết quả đã lọc theo bộ lọc server rồi lọc từ khóa & phân trang phía client.
      const baseQuery: AdminRoomQuery = {
        ...query,
        page: 1,
        limit: BACKEND_MAX_LIMIT,
      };

      const firstPage = await adminApi.getRooms(baseQuery);
      const allRooms: AdminRoomItem[] = [...firstPage.data];
      const totalPagesToFetch = Math.min(
        firstPage.meta.totalPages,
        MAX_KEYWORD_SCAN_PAGES,
      );

      if (totalPagesToFetch > 1) {
        const restPages = await Promise.all(
          Array.from({ length: totalPagesToFetch - 1 }, (_, idx) =>
            adminApi.getRooms({ ...baseQuery, page: idx + 2 }),
          ),
        );
        for (const res of restPages) {
          allRooms.push(...res.data);
        }
      }

      const normalizedKeyword = normalizeText(keyword);
      const filtered = allRooms.filter((room) =>
        matchesKeyword(room, normalizedKeyword, usersById),
      );

      const safeLimit = Math.min(Math.max(query.limit, 1), BACKEND_MAX_LIMIT);
      const total = filtered.length;
      const totalPages = Math.max(1, Math.ceil(total / safeLimit));
      const safePage = Math.min(Math.max(query.page, 1), totalPages);
      const start = (safePage - 1) * safeLimit;

      return {
        data: filtered.slice(start, start + safeLimit),
        meta: {
          page: safePage,
          limit: safeLimit,
          total,
          totalPages: total === 0 ? 0 : totalPages,
        },
      };
    },
    placeholderData: keepPreviousData,
  });
}
