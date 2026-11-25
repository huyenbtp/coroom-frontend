import { LucideIcon } from "lucide-react";

export interface Room {
  id: string;
  title: string;
  type?: RoomType;
  price: number;
  area?: number;
  district: string;
  city: string;
  cover?: string;
  status?: RoomStatus;
  createdAt?: string;
  landlordName?: string;
  landlordAvatarUrl?: string;
  isSaved?: boolean;
}

export interface MyPost {
  id: string;
  title: string;
  type: RoomType;
  price: number;
  area: number;
  district: string;
  city: string;
  cover?: string;
  status: RoomStatus;
  createdAt: string;
  numberOfViews?: number;
  numberOfSaves?: number;
  numberOfContacts?: number;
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

export type RoomQuery = {
  type?: RoomType;
  city?: string;
  district?: string;
  minPrice?: number;
  maxPrice?: number;
  minArea?: number;
  maxArea?: number;
  status?: RoomStatus;
  page?: number;
  limit?: number;
  sort?: RoomSortBy;
};

export const RoomType = {
  BOARDING_HOUSE: "BOARDING_HOUSE",
  APARTMENT: "APARTMENT",
  DORMITORY: "DORMITORY",
  WHOLE_HOUSE: "WHOLE_HOUSE",
} as const;

export type RoomType = (typeof RoomType)[keyof typeof RoomType];

export const RoomStatus = {
  PENDING: "PENDING",
  APPROVED: "APPROVED",
  REJECTED: "REJECTED",
  RENTED: "RENTED",
  HIDDEN: "HIDDEN",
} as const;

export type RoomStatus = (typeof RoomStatus)[keyof typeof RoomStatus];

export const RoomSortBy = {
  RELEVANCE: "relevance",
  NEWEST: "newest",
  PRICE_ASC: "price_asc",
  PRICE_DESC: "price_desc",
} as const;

export type RoomSortBy = (typeof RoomSortBy)[keyof typeof RoomSortBy];

export interface RoomDetail {
  id: string;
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

  status: RoomStatus;
  createdAt: string;

  isSaved?: boolean;
}

export interface MyPostDetail {
  id: string;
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

  status: RoomStatus;
  createdAt: string;

  numberOfViews?: number;
  numberOfSaves?: number;
  numberOfContacts?: number;
  views?: number[];
}

export interface RoomImage {
  id: string;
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
  status: Exclude<RoomStatus, "PENDING">;
};

export type DeleteRoomResponse = {
  message: string;
};