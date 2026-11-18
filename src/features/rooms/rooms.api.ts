import axios from "@/lib/api/axios";
import type {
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
    axios.get<PaginatedRooms, PaginatedRooms>("/rooms/mine", {
      params,
    }),

  // Public: chi tiết phòng
  getDetail: (id: string) =>
    axios.get<Room, Room>(`/rooms/${id}`),

};

export default roomApi;