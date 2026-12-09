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
  UpdateRoomStatusInput,
} from "./rooms.types";

const roomApi = {
  // Public: tìm phòng đã duyệt
  list: (params?: RoomQuery) =>
    axios.get<PaginatedRooms, PaginatedRooms>("/rooms", {
      params,
    }),

  // Landlord: phòng do tôi đăng
  getMine: (params?: RoomQuery) =>
    axios.get<PaginatedMyPosts, PaginatedMyPosts>("/rooms/mine", {
      params,
    }),

  // Public: chi tiết phòng
  getPublicRoomDetail: (id: string) =>
    axios.get<MyPostDetail, MyPostDetail>(`/rooms/${id}`),

  // Landlord only: chi tiết tin đăng của bản thân
  getMyPostDetail: (id: string) =>
    axios.get<MyPostDetail, MyPostDetail>(`/rooms/mine/${id}`),

  // Landlord: tạo tin
  create: (payload: CreateRoomInput) =>
    axios.post<Room, Room>(`/rooms`, payload),

  // Landlord: sửa tin
  update: (id: string, payload: UpdateRoomInput) =>
    axios.patch<Room, Room>(`/rooms/${id}`, payload),

  // Landlord: đổi trạng thái
  updateStatus: (id: string, payload: UpdateRoomStatusInput) =>
    axios.patch<Room, Room>(`/rooms/${id}/status`, payload),

  // Landlord: xóa tin
  remove: (id: string) =>
    axios.delete<DeleteRoomResponse, DeleteRoomResponse>(
      `/rooms/${id}`
    ),
};

export default roomApi;