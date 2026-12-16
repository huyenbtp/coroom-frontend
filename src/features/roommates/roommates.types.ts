export interface Roommate {
  id: string;
  name: string;
  occupation: string;
  preferences: string[];
  avatarUrl?: string;
  score: number;
  connected: boolean;
}

export const Gender = {
  MALE: "MALE",
  FEMALE: "FEMALE",
  OTHER: "OTHER",
} as const;
export type Gender = (typeof Gender)[keyof typeof Gender];

export const GenderPreference = {
  MALE: "MALE",
  FEMALE: "FEMALE",
  ANY: "ANY",
} as const;
export type GenderPreference =
  (typeof GenderPreference)[keyof typeof GenderPreference];

export const SleepSchedule = {
  EARLY_BIRD: "EARLY_BIRD",
  NORMAL: "NORMAL",
  NIGHT_OWL: "NIGHT_OWL",
} as const;
export type SleepSchedule = (typeof SleepSchedule)[keyof typeof SleepSchedule];

export const PetType = {
  NONE: "NONE",
  CAT: "CAT",
  DOG: "DOG",
  OTHER: "OTHER",
} as const;
export type PetType = (typeof PetType)[keyof typeof PetType];

export interface RoommateProfile {
  id: string;
  userId: string;
  budgetMin: number;
  budgetMax: number;
  moveInDate: string | null;
  gender: Gender;
  genderPreference: GenderPreference;
  smoking: boolean;
  petFriendly: boolean;
  petType: PetType;
  cleanlinessLevel: number;
  sleepSchedule: SleepSchedule;
  provinceName: string;
  wardName: string;
  bio: string | null;
  isFinding: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateRoommateProfileInput {
  budgetMin: number;
  budgetMax: number;
  moveInDate?: string;
  gender: Gender;
  genderPreference?: GenderPreference;
  smoking?: boolean;
  petFriendly?: boolean;
  petType?: PetType;
  cleanlinessLevel?: number;
  sleepSchedule?: SleepSchedule;
  provinceName: string;
  wardName: string;
  bio?: string;
  isFinding?: boolean;
}

export type UpdateRoommateProfileInput = Partial<CreateRoommateProfileInput>;

export interface DeleteRoommateProfileResponse {
  message: string;
}

export interface RoommateProfileQuery {
  provinceName?: string;
  wardName?: string;
  budgetMin?: number;
  budgetMax?: number;
  gender?: Gender;
  genderPreference?: GenderPreference;
  smoking?: boolean;
  petFriendly?: boolean;
  petType?: PetType;
  cleanlinessLevel?: number;
  sleepSchedule?: SleepSchedule;
  isFinding?: boolean;
  page?: number;
  limit?: number;
}

export interface PaginatedRoommateProfiles {
  data: RoommateProfile[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
