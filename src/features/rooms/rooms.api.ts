import axios from "@/lib/api/axios";
import type {
  CreateRoomInput,
  DeleteRoomResponse,
  MyPostDetail,
  PaginatedMyPosts,
  PaginatedRooms,
  Room,
  RoomQuery,
  UpdateRoomInput,
  UpdateRoomRentedInput,
  UpdateRoomStatusInput,
} from "./rooms.types";

const roomApi = {
  // Public: tìm phòng ACTIVE đã được APPROVED
  list: (params?: RoomQuery) =>
    axios.get<PaginatedRooms, PaginatedRooms>("/rooms", {
      params,
    }),

  // Landlord: phòng do tôi đăng
  getMine: (params?: RoomQuery) =>
    axios.get<PaginatedMyPosts, PaginatedMyPosts>("/rooms/mine", {
      params,
    }),

  // Public: chi tiết phòng theo publicId
  getPublicRoomDetail: (publicId: string) =>
    axios.get<MyPostDetail, MyPostDetail>(`/rooms/${publicId}`),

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
