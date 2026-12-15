"use client";

import {
  keepPreviousData,
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
  type InfiniteData,
} from "@tanstack/react-query";
import {
  RoomApprovalStatus,
  RoomSortBy,
  type ModerateRoomInput,
} from "@/features/rooms/rooms.types";
import { roomKeys } from "@/features/rooms/hooks/useRooms";
import adminApi from "../admin.api";
import type {
  AdminRoomQuery,
  AdminUser,
  AdminUserQuery,
  PaginatedAdminRooms,
  PaginatedAdminUsers,
} from "../admin.types";

export const adminKeys = {
  all: ["admin"] as const,
  users: () => [...adminKeys.all, "users"] as const,
  usersList: (query?: AdminUserQuery) =>
    [...adminKeys.users(), "list", query ?? {}] as const,
  userDetail: (id: string) => [...adminKeys.users(), "detail", id] as const,
  rooms: () => [...adminKeys.all, "rooms"] as const,
  roomsList: (query: AdminRoomQuery) => [...adminKeys.rooms(), query] as const,
  pendingRooms: (q?: string) =>
    [...adminKeys.rooms(), "pending", q ?? ""] as const,
  roomDetail: (publicId: string) =>
    [...adminKeys.rooms(), "detail", publicId] as const,
};

export function useAdminUsers(query?: AdminUserQuery) {
  return useQuery<PaginatedAdminUsers>({
    queryKey: adminKeys.usersList(query),
    queryFn: () => adminApi.getUsers(query),
    placeholderData: keepPreviousData,
    staleTime: 60 * 1000,
  });
}

export function useAdminUserById(id?: string) {
  return useQuery<AdminUser>({
    queryKey: adminKeys.userDetail(id ?? ""),
    queryFn: () => adminApi.getUserById(id!),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
}

export function useAdminRooms(query: AdminRoomQuery) {
  return useQuery<PaginatedAdminRooms>({
    queryKey: adminKeys.roomsList(query),
    queryFn: () => adminApi.getRooms(query),
    placeholderData: keepPreviousData,
  });
}

export function useAdminPendingRooms(q?: string, limit = 10) {
  const trimmedQ = q?.trim() || undefined;

  return useInfiniteQuery<
    PaginatedAdminRooms,
    Error,
    InfiniteData<PaginatedAdminRooms, number>,
    ReturnType<typeof adminKeys.pendingRooms>,
    number
  >({
    queryKey: adminKeys.pendingRooms(trimmedQ),
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      adminApi.getRooms({
        approvalStatus: RoomApprovalStatus.PENDING,
        sort: RoomSortBy.OLDEST,
        q: trimmedQ,
        page: pageParam,
        limit,
      }),
    getNextPageParam: (lastPage) =>
      lastPage.meta.page < lastPage.meta.totalPages
        ? lastPage.meta.page + 1
        : undefined,
  });
}

export function useAdminRoomDetail(publicId: string) {
  return useQuery({
    queryKey: adminKeys.roomDetail(publicId),
    queryFn: () => adminApi.getRoomDetail(publicId),
    enabled: !!publicId,
  });
}

export function useModerateRoom() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: ModerateRoomInput }) =>
      adminApi.moderateRoom(id, input),
    onSuccess: (_data, variables) => {
      queryClient.setQueriesData<InfiniteData<PaginatedAdminRooms>>(
        { queryKey: [...adminKeys.rooms(), "pending"] },
        (old) => {
          if (!old) return old;
          let removed = false;
          const pages = old.pages.map((page) => {
            const filtered = page.data.filter(
              (item) => item.id !== variables.id,
            );
            if (filtered.length !== page.data.length) {
              removed = true;
            }
            return { ...page, data: filtered };
          });
          if (!removed) return old;

          return {
            ...old,
            pages: pages.map((page) => ({
              ...page,
              meta: {
                ...page.meta,
                total: Math.max(0, page.meta.total - 1),
              },
            })),
          };
        },
      );

      queryClient.invalidateQueries({ queryKey: adminKeys.rooms() });
      queryClient.invalidateQueries({ queryKey: roomKeys.all });
    },
  });
}
