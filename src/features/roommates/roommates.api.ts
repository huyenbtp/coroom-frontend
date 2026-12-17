import axios from "@/lib/api/axios";
import { ApiError } from "@/lib/api/api-error";
import type {
  CreateRoommateProfileInput,
  DeleteRoommateProfileResponse,
  MatchCompatibilityResponse,
  MatchRecommendationsQuery,
  PaginatedMatchRecommendations,
  PaginatedRoommateProfiles,
  RoommateProfile,
  RoommateProfileQuery,
  UpdateRoommateProfileInput,
} from "./roommates.types";

/**
 * api-gateway hiện bọc lỗi từ matching-service qua BadGatewayException (502)
 * với body `{ statusCode: 404, message: "Roommate profile not found" }`.
 * Helper này xử lý cả trường hợp 404 trực tiếp lẫn 502 bọc 404.
 */
export function isRoommateProfileNotFoundError(error: unknown): boolean {
  if (!(error instanceof ApiError)) return false;
  if (error.status === 404) return true;
  if (
    error.status === 502 &&
    error.message.toLowerCase().includes("roommate profile not found")
  ) {
    return true;
  }
  return false;
}

const roommateProfileApi = {
  // Public: danh sách hồ sơ tìm bạn cùng phòng
  list: (params?: RoommateProfileQuery) =>
    axios.get<PaginatedRoommateProfiles, PaginatedRoommateProfiles>(
      "/matching/roommate-profiles",
      { params }
    ),

  // Public: xem chi tiết hồ sơ theo id
  getById: (id: string) =>
    axios.get<RoommateProfile, RoommateProfile>(
      `/matching/roommate-profiles/${id}`
    ),

  // SEEKER: lấy hồ sơ roommate của chính mình
  getMine: () =>
    axios.get<RoommateProfile, RoommateProfile>(
      "/matching/roommate-profiles/me"
    ),

  // SEEKER: tạo hồ sơ roommate mới
  create: (payload: CreateRoommateProfileInput) =>
    axios.post<RoommateProfile, RoommateProfile>(
      "/matching/roommate-profiles",
      payload
    ),

  // SEEKER: cập nhật hồ sơ roommate của chính mình
  updateMine: (payload: UpdateRoommateProfileInput) =>
    axios.patch<RoommateProfile, RoommateProfile>(
      "/matching/roommate-profiles/me",
      payload
    ),

  // SEEKER: xóa hồ sơ roommate của chính mình
  removeMine: () =>
    axios.delete<DeleteRoommateProfileResponse, DeleteRoommateProfileResponse>(
      "/matching/roommate-profiles/me"
    ),

  // SEEKER: danh sách roommate đề xuất xếp theo điểm matching score cao nhất
  getRecommendations: (params?: MatchRecommendationsQuery) =>
    axios.get<PaginatedMatchRecommendations, PaginatedMatchRecommendations>(
      "/matching/recommendations",
      { params }
    ),

  // SEEKER: xem chi tiết độ tương hợp 1-1 với một hồ sơ
  getCompatibility: (profileId: string) =>
    axios.get<MatchCompatibilityResponse, MatchCompatibilityResponse>(
      `/matching/compatibility/${profileId}`
    ),
};

export default roommateProfileApi;
