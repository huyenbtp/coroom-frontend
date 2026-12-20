import { z } from "zod";
import {
  Gender,
  GenderPreference,
  PetType,
  SleepSchedule,
  type CreateRoommateProfileInput,
  type RoommateProfile,
  type UpdateRoommateProfileInput,
} from "../roommates.types";

export const GENDER_VALUES = [
  Gender.MALE,
  Gender.FEMALE,
  Gender.OTHER,
] as const;

export const GENDER_PREFERENCE_VALUES = [
  GenderPreference.ANY,
  GenderPreference.MALE,
  GenderPreference.FEMALE,
] as const;

export const SLEEP_SCHEDULE_VALUES = [
  SleepSchedule.EARLY_BIRD,
  SleepSchedule.NORMAL,
  SleepSchedule.NIGHT_OWL,
] as const;

export const PET_TYPE_VALUES = [
  PetType.NONE,
  PetType.CAT,
  PetType.DOG,
  PetType.OTHER,
] as const;

export const MAX_LOCATION_LENGTH = 100;
export const MAX_BIO_LENGTH = 1000;
export const MIN_SCALE_LEVEL = 1;
export const MAX_SCALE_LEVEL = 5;

const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export const roommateProfileFormSchema = z
  .object({
    budgetMin: z
      .number({ error: "Vui lòng nhập ngân sách tối thiểu" })
      .refine((val) => Number.isFinite(val), "Ngân sách tối thiểu không hợp lệ")
      .int("Ngân sách tối thiểu phải là số nguyên")
      .min(0, "Ngân sách tối thiểu không được nhỏ hơn 0"),

    budgetMax: z
      .number({ error: "Vui lòng nhập ngân sách tối đa" })
      .refine((val) => Number.isFinite(val), "Ngân sách tối đa không hợp lệ")
      .int("Ngân sách tối đa phải là số nguyên")
      .min(0, "Ngân sách tối đa không được nhỏ hơn 0"),

    moveInDate: z
      .string()
      .trim()
      .refine(
        (val) => val === "" || ISO_DATE_REGEX.test(val),
        "Ngày dự kiến chuyển vào không hợp lệ"
      )
      .optional(),

    gender: z.enum(GENDER_VALUES, {
      error: "Vui lòng chọn giới tính của bạn",
    }),

    genderPreference: z.enum(GENDER_PREFERENCE_VALUES),

    smoking: z.boolean(),

    acceptsSmoking: z.boolean(),

    petFriendly: z.boolean(),

    petType: z.enum(PET_TYPE_VALUES),

    cleanlinessLevel: z
      .number({ error: "Vui lòng chọn mức độ gọn gàng" })
      .int("Mức độ gọn gàng phải là số nguyên")
      .min(MIN_SCALE_LEVEL, "Mức độ gọn gàng từ 1 đến 5")
      .max(MAX_SCALE_LEVEL, "Mức độ gọn gàng từ 1 đến 5"),

    cooks: z.boolean(),

    guestFrequency: z
      .number({ error: "Vui lòng chọn tần suất tiếp khách" })
      .int("Tần suất tiếp khách phải là số nguyên")
      .min(MIN_SCALE_LEVEL, "Tần suất tiếp khách từ 1 đến 5")
      .max(MAX_SCALE_LEVEL, "Tần suất tiếp khách từ 1 đến 5"),

    socialLevel: z
      .number({ error: "Vui lòng chọn mức độ giao tiếp" })
      .int("Mức độ giao tiếp phải là số nguyên")
      .min(MIN_SCALE_LEVEL, "Mức độ giao tiếp từ 1 đến 5")
      .max(MAX_SCALE_LEVEL, "Mức độ giao tiếp từ 1 đến 5"),

    noiseTolerance: z
      .number({ error: "Vui lòng chọn mức chịu tiếng ồn" })
      .int("Mức chịu tiếng ồn phải là số nguyên")
      .min(MIN_SCALE_LEVEL, "Mức chịu tiếng ồn từ 1 đến 5")
      .max(MAX_SCALE_LEVEL, "Mức chịu tiếng ồn từ 1 đến 5"),

    sleepSchedule: z.enum(SLEEP_SCHEDULE_VALUES),

    provinceName: z
      .string()
      .trim()
      .min(1, "Vui lòng nhập tỉnh / thành phố mong muốn")
      .max(
        MAX_LOCATION_LENGTH,
        `Tỉnh / thành phố tối đa ${MAX_LOCATION_LENGTH} ký tự`
      ),

    wardName: z
      .string()
      .trim()
      .min(1, "Vui lòng nhập phường / xã mong muốn")
      .max(
        MAX_LOCATION_LENGTH,
        `Phường / xã tối đa ${MAX_LOCATION_LENGTH} ký tự`
      ),

    bio: z
      .string()
      .trim()
      .max(MAX_BIO_LENGTH, `Giới thiệu bản thân tối đa ${MAX_BIO_LENGTH} ký tự`)
      .optional(),

    isFinding: z.boolean(),
  })
  .superRefine((data, ctx) => {
    if (
      Number.isFinite(data.budgetMin) &&
      Number.isFinite(data.budgetMax) &&
      data.budgetMin > data.budgetMax
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["budgetMax"],
        message: "Ngân sách tối đa phải lớn hơn hoặc bằng ngân sách tối thiểu",
      });
    }
  });

export type RoommateProfileFormValues = z.infer<
  typeof roommateProfileFormSchema
>;

export const DEFAULT_ROOMMATE_PROFILE_VALUES: RoommateProfileFormValues = {
  budgetMin: 2000000,
  budgetMax: 4000000,
  moveInDate: "",
  gender: Gender.MALE,
  genderPreference: GenderPreference.ANY,
  smoking: false,
  acceptsSmoking: false,
  petFriendly: false,
  petType: PetType.NONE,
  cleanlinessLevel: 3,
  cooks: false,
  guestFrequency: 3,
  socialLevel: 3,
  noiseTolerance: 3,
  sleepSchedule: SleepSchedule.NORMAL,
  provinceName: "",
  wardName: "",
  bio: "",
  isFinding: true,
};

function formatDateInputValue(isoDate?: string | null): string {
  if (!isoDate) return "";
  const matched = isoDate.match(/^(\d{4}-\d{2}-\d{2})/);
  return matched ? matched[1] : "";
}

export function mapProfileToFormValues(
  profile: RoommateProfile
): RoommateProfileFormValues {
  return {
    budgetMin: profile.budgetMin,
    budgetMax: profile.budgetMax,
    moveInDate: formatDateInputValue(profile.moveInDate),
    gender: profile.gender,
    genderPreference: profile.genderPreference,
    smoking: profile.smoking,
    acceptsSmoking: profile.acceptsSmoking,
    petFriendly: profile.petFriendly,
    petType: profile.petType,
    cleanlinessLevel: profile.cleanlinessLevel,
    cooks: profile.cooks ?? false,
    guestFrequency: profile.guestFrequency,
    socialLevel: profile.socialLevel,
    noiseTolerance: profile.noiseTolerance,
    sleepSchedule: profile.sleepSchedule,
    provinceName: profile.provinceName,
    wardName: profile.wardName,
    bio: profile.bio ?? "",
    isFinding: profile.isFinding,
  };
}

function toIsoDateString(dateValue?: string): string | undefined {
  const trimmed = dateValue?.trim();
  if (!trimmed) return undefined;
  return `${trimmed}T00:00:00.000Z`;
}

export function toCreateRoommateProfilePayload(
  values: RoommateProfileFormValues
): CreateRoommateProfileInput {
  const moveInDate = toIsoDateString(values.moveInDate);
  const bio = values.bio?.trim();

  return {
    budgetMin: Math.round(values.budgetMin),
    budgetMax: Math.round(values.budgetMax),
    ...(moveInDate ? { moveInDate } : {}),
    gender: values.gender,
    genderPreference: values.genderPreference,
    smoking: values.smoking,
    acceptsSmoking: values.acceptsSmoking,
    petFriendly: values.petFriendly,
    petType: values.petType,
    cleanlinessLevel: values.cleanlinessLevel,
    cooks: values.cooks,
    guestFrequency: values.guestFrequency,
    socialLevel: values.socialLevel,
    noiseTolerance: values.noiseTolerance,
    sleepSchedule: values.sleepSchedule,
    provinceName: values.provinceName.trim(),
    wardName: values.wardName.trim(),
    ...(bio ? { bio } : {}),
    isFinding: values.isFinding,
  };
}

export function toUpdateRoommateProfilePayload(
  values: RoommateProfileFormValues
): UpdateRoommateProfileInput {
  const moveInDate = toIsoDateString(values.moveInDate);

  return {
    budgetMin: Math.round(values.budgetMin),
    budgetMax: Math.round(values.budgetMax),
    ...(moveInDate ? { moveInDate } : {}),
    gender: values.gender,
    genderPreference: values.genderPreference,
    smoking: values.smoking,
    acceptsSmoking: values.acceptsSmoking,
    petFriendly: values.petFriendly,
    petType: values.petType,
    cleanlinessLevel: values.cleanlinessLevel,
    cooks: values.cooks,
    guestFrequency: values.guestFrequency,
    socialLevel: values.socialLevel,
    noiseTolerance: values.noiseTolerance,
    sleepSchedule: values.sleepSchedule,
    provinceName: values.provinceName.trim(),
    wardName: values.wardName.trim(),
    bio: values.bio?.trim() ?? "",
    isFinding: values.isFinding,
  };
}
