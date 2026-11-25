import { z } from "zod";
import { RoomType, type CreateRoomInput } from "../rooms.types";

export const ROOM_TYPE_VALUES = [
  RoomType.BOARDING_HOUSE,
  RoomType.APARTMENT,
  RoomType.DORMITORY,
  RoomType.WHOLE_HOUSE,
] as const;

export const MAX_TITLE_LENGTH = 200;
export const MIN_MAX_OCCUPANTS = 1;
export const MAX_MAX_OCCUPANTS = 20;
export const MAX_AMENITIES_COUNT = 20;

const hasMaxTwoDecimals = (value: number) =>
  Number.isFinite(value) && Number(value.toFixed(2)) === value;

export const roomFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập tiêu đề tin đăng")
    .max(MAX_TITLE_LENGTH, `Tiêu đề tối đa ${MAX_TITLE_LENGTH} ký tự`),

  type: z.enum(ROOM_TYPE_VALUES, {
    error: "Vui lòng chọn loại hình phòng",
  }),

  description: z.string().trim().optional(),

  price: z
    .number({ error: "Vui lòng nhập giá thuê" })
    .refine((val) => Number.isFinite(val), "Giá thuê không hợp lệ")
    .min(0, "Giá thuê không được nhỏ hơn 0")
    .refine(hasMaxTwoDecimals, "Giá thuê tối đa 2 chữ số thập phân"),

  area: z
    .number({ error: "Vui lòng nhập diện tích" })
    .refine((val) => Number.isFinite(val), "Diện tích không hợp lệ")
    .min(0, "Diện tích không được nhỏ hơn 0"),

  address: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập địa chỉ cụ thể"),

  ward: z.string().trim().optional(),

  district: z.string().trim().optional(),

  city: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập tỉnh/thành phố"),

  latitude: z
    .number({ error: "Vĩ độ phải là số hợp lệ" })
    .refine((val) => Number.isFinite(val), "Vĩ độ không hợp lệ")
    .min(-90, "Vĩ độ phải nằm trong khoảng -90 đến 90")
    .max(90, "Vĩ độ phải nằm trong khoảng -90 đến 90")
    .optional(),

  longitude: z
    .number({ error: "Kinh độ phải là số hợp lệ" })
    .refine((val) => Number.isFinite(val), "Kinh độ không hợp lệ")
    .min(-180, "Kinh độ phải nằm trong khoảng -180 đến 180")
    .max(180, "Kinh độ phải nằm trong khoảng -180 đến 180")
    .optional(),

  maxOccupants: z
    .number({ error: "Số người tối đa phải là số nguyên" })
    .int("Số người tối đa phải là số nguyên")
    .min(MIN_MAX_OCCUPANTS, `Số người tối đa tối thiểu là ${MIN_MAX_OCCUPANTS}`)
    .max(MAX_MAX_OCCUPANTS, `Số người tối đa không quá ${MAX_MAX_OCCUPANTS}`)
    .optional(),

  allowSmoking: z.boolean().optional(),

  allowPets: z.boolean().optional(),

  amenityIds: z
    .array(z.uuid("ID tiện nghi không hợp lệ"))
    .max(MAX_AMENITIES_COUNT, `Chỉ được chọn tối đa ${MAX_AMENITIES_COUNT} tiện nghi`)
    .refine(
      (ids) => new Set(ids).size === ids.length,
      "Danh sách tiện nghi không được trùng lặp"
    )
    .optional(),
});

export const createRoomSchema = roomFormSchema;

export type RoomFormValues = z.infer<typeof roomFormSchema>;
export type CreateRoomFormValues = RoomFormValues;

export function toCreateRoomPayload(values: RoomFormValues): CreateRoomInput {
  const cleanOptionalString = (val?: string) => {
    const trimmed = val?.trim();
    return trimmed ? trimmed : undefined;
  };

  return {
    title: values.title.trim(),
    type: values.type,
    description: cleanOptionalString(values.description),
    price: values.price,
    area: values.area,
    address: values.address.trim(),
    ward: cleanOptionalString(values.ward),
    district: cleanOptionalString(values.district),
    city: values.city.trim(),
    latitude: values.latitude,
    longitude: values.longitude,
    maxOccupants: values.maxOccupants,
    allowSmoking: values.allowSmoking,
    allowPets: values.allowPets,
    amenityIds:
      values.amenityIds && values.amenityIds.length > 0
        ? values.amenityIds
        : undefined,
  };
}
