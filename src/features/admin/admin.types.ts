export type RegistrationRange = "7d" | "30d" | "12m";

export interface AdminStatItem {
  id: "users" | "active_rooms" | "pending_rooms" | "matched_roommates";
  label: string;
  value: number;
  badge: string;
  tone: "blue" | "lavender" | "mint" | "indigo";
}

export interface RegistrationPoint {
  label: string;
  count: number;
}

export interface UserRoleBreakdown {
  role: "SEEKER" | "LANDLORD";
  label: string;
  percentage: number;
  count: number;
  color: string;
}

export interface PendingRoomListing {
  id: string;
  publicId?: string;
  title: string;
  landlordName: string;
  province: string;
  price: number;
}

export interface AdminReportItem {
  id: string;
  title: string;
  reporterName: string;
  reporterAvatar?: string;
  createdAt: string;
}

export interface AdminUser {
  id: string;
  email: string;
  fullName: string;
  phone?: string | null;
  role: "ADMIN" | "LANDLORD" | "SEEKER";
  avatarUrl?: string | null;
  isVerified?: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface AdminUserQuery {
  q?: string;
  role?: "ADMIN" | "LANDLORD" | "SEEKER";
  page?: number;
  limit?: number;
}

export interface PaginatedAdminUsers {
  data: AdminUser[];
  meta: PaginationMeta;
}

import type {
  PaginationMeta,
  RoomApprovalStatus,
  RoomImage,
  RoomModerationLog,
  RoomSortBy,
  RoomStatus,
  RoomType,
  Amenity,
} from "@/features/rooms/rooms.types";

export interface AdminRoomItem {
  id: string;
  publicId: string;
  landlordId: string;
  posterNameSnapshot: string;
  posterAvatarSnapshot?: string | null;
  title: string;
  type: RoomType;
  description?: string | null;
  price: number | string;
  area: number;
  address: string;
  ward?: string | null;
  district?: string | null;
  city: string;
  latitude?: number | null;
  longitude?: number | null;
  maxOccupants?: number;
  allowSmoking?: boolean;
  allowPets?: boolean;
  images?: RoomImage[];
  approvalStatus: RoomApprovalStatus;
  status: RoomStatus;
  isRented: boolean;
  rejectionReason?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AdminRoomDetail extends AdminRoomItem {
  amenities?: Amenity[];
  moderationLogs?: RoomModerationLog[];
}

export interface PaginatedAdminRooms {
  data: AdminRoomItem[];
  meta: PaginationMeta;
}

export interface AdminRoomFilterValues {
  type?: RoomType;
  approvalStatus?: RoomApprovalStatus;
  city?: string;
  district?: string;
  minPrice?: number;
  maxPrice?: number;
  minArea?: number;
  maxArea?: number;
  occupants?: number;
  allowSmoking?: boolean;
  allowPets?: boolean;
  amenityIds?: string[];
  sort?: RoomSortBy;
}

export interface AdminRoomQuery extends AdminRoomFilterValues {
  q?: string;
  status?: RoomStatus;
  landlordId?: string;
  page: number;
  limit: number;
}
