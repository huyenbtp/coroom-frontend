import axios from "@/lib/api/axios";
import type {
  MyPostDetail,
  PaginatedMyPosts,
  PaginatedRooms,
  Room,
  RoomQuery,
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

};

export default roomApi;