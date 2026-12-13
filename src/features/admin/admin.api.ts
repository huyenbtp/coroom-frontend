import axios from "@/lib/api/axios";
import type {
  AdminRoomQuery,
  AdminUser,
  PaginatedAdminRooms,
} from "./admin.types";

export type AdminRoomApiParams = Omit<AdminRoomQuery, "q" | "amenityIds"> & {
  amenityIds?: string;
};

/**
 * Chỉ gửi các query param hợp lệ với QueryRoomDto ở backend
 * (backend bật forbidNonWhitelisted: true).
 */
export function buildAdminRoomApiParams(
  query: Partial<AdminRoomQuery>,
): Record<string, string | number | boolean> {
  const params: Record<string, string | number | boolean> = {};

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
  if (query.status) params.status = query.status;
  if (query.page !== undefined) params.page = query.page;
  if (query.limit !== undefined) params.limit = Math.min(query.limit, 20);
  if (query.sort) params.sort = query.sort;

  return params;
}

const adminApi = {
  getRooms: (query: Partial<AdminRoomQuery>) =>
    axios.get<PaginatedAdminRooms, PaginatedAdminRooms>("/rooms/admin", {
      params: buildAdminRoomApiParams(query),
    }),

  getUsers: () =>
    axios.get<AdminUser[], AdminUser[]>("/users"),
};

export default adminApi;
