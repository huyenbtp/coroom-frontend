import axios from "@/lib/api/axios";
import type { ModerateRoomInput } from "@/features/rooms/rooms.types";
import type {
  AdminRoomDetail,
  AdminRoomItem,
  AdminRoomQuery,
  AdminUser,
  AdminUserQuery,
  PaginatedAdminRooms,
  PaginatedAdminUsers,
} from "./admin.types";

/**
 * Chỉ gửi các query param hợp lệ với QueryRoomDto ở backend
 * (backend bật forbidNonWhitelisted: true).
 */
export function buildAdminRoomApiParams(
  query: Partial<AdminRoomQuery>,
): Record<string, string | number | boolean> {
  const params: Record<string, string | number | boolean> = {};

  if (query.q?.trim()) params.q = query.q.trim();
  if (query.landlordId) params.landlordId = query.landlordId;
  if (query.type) params.type = query.type;
  if (query.city?.trim()) params.city = query.city.trim();
  if (query.district?.trim()) params.district = query.district.trim();
  if (query.minPrice !== undefined) params.minPrice = query.minPrice;
  if (query.maxPrice !== undefined) params.maxPrice = query.maxPrice;
  if (query.minArea !== undefined) params.minArea = query.minArea;
  if (query.maxArea !== undefined) params.maxArea = query.maxArea;
  if (query.occupants !== undefined) params.occupants = query.occupants;
  if (query.allowSmoking !== undefined) params.allowSmoking = query.allowSmoking;
  if (query.allowPets !== undefined) params.allowPets = query.allowPets;
  if (query.amenityIds && query.amenityIds.length > 0) {
    params.amenityIds = query.amenityIds.join(",");
  }
  if (query.approvalStatus) params.approvalStatus = query.approvalStatus;
  if (query.status) params.status = query.status;
  if (query.page !== undefined) params.page = query.page;
  if (query.limit !== undefined) params.limit = Math.min(query.limit, 20);
  if (query.sort) params.sort = query.sort;

  return params;
}

/**
 * Chỉ gửi các query param hợp lệ với QueryUserDto ở backend.
 */
export function buildAdminUserApiParams(
  query?: AdminUserQuery,
): Record<string, string | number> {
  const params: Record<string, string | number> = {};
  if (!query) return params;

  if (query.q?.trim()) params.q = query.q.trim();
  if (query.role) params.role = query.role;
  if (query.page !== undefined) params.page = query.page;
  if (query.limit !== undefined) params.limit = Math.min(query.limit, 100);

  return params;
}

const adminApi = {
  getRooms: (query: Partial<AdminRoomQuery>) =>
    axios.get<PaginatedAdminRooms, PaginatedAdminRooms>("/rooms/admin", {
      params: buildAdminRoomApiParams(query),
    }),

  getRoomDetail: (publicId: string) =>
    axios.get<AdminRoomDetail, AdminRoomDetail>(`/rooms/admin/${publicId}`),

  moderateRoom: (id: string, payload: ModerateRoomInput) =>
    axios.patch<AdminRoomItem, AdminRoomItem>(`/rooms/${id}/moderate`, payload),

  getUsers: (query?: AdminUserQuery) =>
    axios.get<PaginatedAdminUsers, PaginatedAdminUsers>("/users", {
      params: buildAdminUserApiParams(query),
    }),

  getUserById: (id: string) =>
    axios.get<AdminUser, AdminUser>(`/users/${id}`),
};

export default adminApi;
