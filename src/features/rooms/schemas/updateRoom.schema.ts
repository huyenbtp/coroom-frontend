import {
  RoomType,
  type RoomDetail,
  type UpdateRoomInput,
} from "../rooms.types";
import { RoomFormValues } from "./createRoom.schema";

export function toUpdateRoomPayload(values: RoomFormValues): UpdateRoomInput {
  return {
    title: values.title.trim(),
    type: values.type,
    description: values.description?.trim() ?? "",
    price: values.price,
    area: values.area,
    address: values.address.trim(),
    ward: values.ward?.trim() ?? "",
    district: values.district?.trim() ?? "",
    city: values.city.trim(),
    latitude: values.latitude,
    longitude: values.longitude,
    maxOccupants: values.maxOccupants,
    allowSmoking: values.allowSmoking,
    allowPets: values.allowPets,
    // Backend quy ước: [] là xóa hết tiện nghi, undefined là giữ nguyên
    amenityIds: values.amenityIds ?? [],
  };
}

export function mapRoomDetailToFormValues(room: RoomDetail): RoomFormValues {
  return {
    title: room.title ?? "",
    type: room.type ?? RoomType.BOARDING_HOUSE,
    description: room.description ?? "",
    price:
      room.price !== null && room.price !== undefined
        ? Number(room.price)
        : (undefined as unknown as number),
    area:
      room.area !== null && room.area !== undefined
        ? Number(room.area)
        : (undefined as unknown as number),
    address: room.address ?? "",
    ward: room.ward ?? "",
    district: room.district ?? "",
    city: room.city ?? "",
    latitude:
      room.latitude !== null && room.latitude !== undefined
        ? Number(room.latitude)
        : undefined,
    longitude:
      room.longitude !== null && room.longitude !== undefined
        ? Number(room.longitude)
        : undefined,
    maxOccupants:
      room.maxOccupants !== null && room.maxOccupants !== undefined
        ? Number(room.maxOccupants)
        : 1,
    allowSmoking: Boolean(room.allowSmoking),
    allowPets: Boolean(room.allowPets),
    amenityIds: room.amenities?.map((item) => item.id) ?? [],
  };
}
