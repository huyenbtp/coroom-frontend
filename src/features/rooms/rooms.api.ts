import axios from "@/lib/api/axios";
import type {
  CreateRoomInput,
  DeleteRoomResponse,
  MyPostDetail,
  PaginatedMyPosts,
  PaginatedRooms,
  Room,
  RoomDetail,
  RoomQuery,
  UpdateRoomInput,
  UpdateRoomRentedInput,
  UpdateRoomStatusInput,
} from "./rooms.types";

export function buildRoomApiParams(
  query?: RoomQuery,
): Record<string, string | number | boolean> {
  const params: Record<string, string | number | boolean> = {};
  if (!query) return params;

  if (query.q?.trim()) params.q = query.q.trim();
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

const roomApi = {
  // Public: tìm phòng ACTIVE đã được APPROVED
  list: (params?: RoomQuery) =>
    axios.get<PaginatedRooms, PaginatedRooms>("/rooms", {
      params: buildRoomApiParams(params),
    }),

  // Landlord: phòng do tôi đăng
  getMine: (params?: RoomQuery) =>
    axios.get<PaginatedMyPosts, PaginatedMyPosts>("/rooms/mine", {
      params: buildRoomApiParams(params),
    }),

  // Public: chi tiết phòng theo publicId
  getPublicRoomDetail: (publicId: string) =>
    axios.get<RoomDetail, RoomDetail>(`/rooms/${publicId}`),

  // Landlord only: chi tiết tin đăng của bản thân theo publicId
  getMyPostDetail: (publicId: string) =>
    axios.get<MyPostDetail, MyPostDetail>(`/rooms/mine/${publicId}`),

  // Landlord: tạo tin
  create: (payload: CreateRoomInput) =>
    axios.post<Room, Room>(`/rooms`, payload),

  // Landlord: sửa tin (đưa về PENDING để admin duyệt lại)
  update: (id: string, payload: UpdateRoomInput) =>
    axios.patch<Room, Room>(`/rooms/${id}`, payload),

  // Landlord: ẩn / hiện phòng đã được duyệt (ACTIVE | HIDDEN)
  updateStatus: (id: string, payload: UpdateRoomStatusInput) =>
    axios.patch<Room, Room>(`/rooms/${id}/status`, payload),

  // Landlord: đánh dấu đã thuê / chưa thuê (độc lập với status)
  updateRented: (id: string, payload: UpdateRoomRentedInput) =>
    axios.patch<Room, Room>(`/rooms/${id}/rented`, payload),

  // Landlord: xóa tin
  remove: (id: string) =>
    axios.delete<DeleteRoomResponse, DeleteRoomResponse>(
      `/rooms/${id}`
    ),
};

export default roomApi;
