export const RoomType = {
  BOARDING_HOUSE: "BOARDING_HOUSE",
  APARTMENT: "APARTMENT",
  DORMITORY: "DORMITORY",
  WHOLE_HOUSE: "WHOLE_HOUSE",
} as const;

export type RoomType = (typeof RoomType)[keyof typeof RoomType];

export const RoomApprovalStatus = {
  PENDING: "PENDING",
  APPROVED: "APPROVED",
  REJECTED: "REJECTED",
} as const;

export type RoomApprovalStatus =
  (typeof RoomApprovalStatus)[keyof typeof RoomApprovalStatus];

export const RoomStatus = {
  PENDING: "PENDING",
  ACTIVE: "ACTIVE",
  HIDDEN: "HIDDEN",
  REJECTED: "REJECTED",
} as const;

export type RoomStatus = (typeof RoomStatus)[keyof typeof RoomStatus];

export const ModerationStatus = {
  APPROVED: "APPROVED",
  REJECTED: "REJECTED",
} as const;

export type ModerationStatus =
  (typeof ModerationStatus)[keyof typeof ModerationStatus];

export const RoomSortBy = {
  RELEVANCE: "relevance",
  NEWEST: "newest",
  OLDEST: "oldest",
  PRICE_ASC: "price_asc",
  PRICE_DESC: "price_desc",
} as const;

export type RoomSortBy = (typeof RoomSortBy)[keyof typeof RoomSortBy];

export interface Room {
  id: string;
  publicId: string;
  title: string;
  description?: string;
  type?: RoomType;
  price: number;
  area?: number;
  district: string;
  city: string;
  cover?: string;
  approvalStatus?: RoomApprovalStatus;
  status?: RoomStatus;
  isRented?: boolean;
  createdAt?: string;
  posterNameSnapshot?: string;
  posterAvatarSnapshot?: string;
  isSaved?: boolean;
}

export interface MyPost {
  id: string;
  publicId: string;
  title: string;
  type: RoomType;
  price: number;
  area: number;
  district: string;
  city: string;
  cover?: string;
  approvalStatus: RoomApprovalStatus;
  status: RoomStatus;
  isRented: boolean;
  rejectionReason?: string | null;
  createdAt: string;
}

export type PaginationMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type PaginatedRooms = {
  data: Room[];
  meta: PaginationMeta;
};

export type PaginatedMyPosts = {
  data: MyPost[];
  meta: PaginationMeta;
};

export interface RoomFilterValues {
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

export type RoomQuery = RoomFilterValues & {
  q?: string;
  status?: RoomStatus;
  page?: number;
  limit?: number;
};

export interface RoomModerationLog {
  id: string;
  roomId: string;
  adminId: string;
  status: ModerationStatus;
  reason?: string | null;
  createdAt: string;
}

export interface RoomDetail {
  id: string;
  publicId: string;
  landlordId?: string;
  posterNameSnapshot?: string;
  posterAvatarSnapshot?: string | null;
  title: string;
  type: RoomType;
  description: string;
  price: number;
  area: number;
  address: string;
  ward?: string;
  district?: string | null;
  city: string;
  latitude?: number;
  longitude?: number;

  maxOccupants: number;
  allowSmoking: boolean;
  allowPets: boolean;

  images?: RoomImage[];
  amenities?: Amenity[];

  approvalStatus?: RoomApprovalStatus;
  status: RoomStatus;
  isRented?: boolean;
  createdAt: string;
  updatedAt?: string;

  isSaved?: boolean;
}

export interface MyPostDetail {
  id: string;
  publicId: string;
  title: string;
  type: RoomType;
  description: string;
  price: number;
  area: number;
  address: string;
  ward?: string;
  district: string;
  city: string;
  latitude?: number;
  longitude?: number;

  maxOccupants: number;
  allowSmoking: boolean;
  allowPets: boolean;

  images?: RoomImage[];
  amenities?: Amenity[];

  approvalStatus: RoomApprovalStatus;
  status: RoomStatus;
  isRented: boolean;
  rejectionReason?: string | null;
  moderationLogs?: RoomModerationLog[];
  createdAt: string;

  numberOfViews?: number;
  numberOfSaves?: number;
  numberOfContacts?: number;
  views?: number[];
}

export interface RoomImage {
  id: string;
  roomId?: string;
  imageUrl: string;
  isCover: boolean;
}

export interface Amenity {
  id: string;
  name: string;
  icon: string;
}

export type CreateRoomInput = {
  title: string;
  type: RoomType;
  description?: string;
  price: number;
  area: number;
  address: string;
  ward?: string;
  district?: string;
  city: string;
  latitude?: number;
  longitude?: number;
  maxOccupants?: number;
  allowSmoking?: boolean;
  allowPets?: boolean;
  amenityIds?: string[];
};

export type UpdateRoomInput = Partial<CreateRoomInput>;

export type UpdateRoomStatusInput = {
  status: Extract<RoomStatus, "ACTIVE" | "HIDDEN">;
};

export type UpdateRoomRentedInput = {
  isRented: boolean;
};

export type ModerateRoomInput = {
  status: ModerationStatus;
  reason?: string;
};

export type DeleteRoomResponse = {
  message: string;
};
