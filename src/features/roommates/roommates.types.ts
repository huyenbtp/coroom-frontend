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

export interface RoommateProfileUser {
  id?: string;
  fullName?: string;
  avatarUrl?: string | null;
}

export interface RoommateProfile {
  id: string;
  userId: string;
  budgetMin: number;
  budgetMax: number;
  moveInDate: string | null;
  gender: Gender;
  genderPreference: GenderPreference;
  smoking: boolean;
  acceptsSmoking: boolean;
  petFriendly: boolean;
  petType: PetType;
  cleanlinessLevel: number;
  cooks: boolean;
  guestFrequency: number;
  socialLevel: number;
  noiseTolerance: number;
  sleepSchedule: SleepSchedule;
  provinceName: string;
  wardName: string;
  bio: string | null;
  isFinding: boolean;
  createdAt: string;
  updatedAt: string;
  user?: RoommateProfileUser;
}

export interface CreateRoommateProfileInput {
  budgetMin: number;
  budgetMax: number;
  moveInDate?: string;
  gender: Gender;
  genderPreference?: GenderPreference;
  smoking?: boolean;
  acceptsSmoking?: boolean;
  petFriendly?: boolean;
  petType?: PetType;
  cleanlinessLevel?: number;
  cooks?: boolean;
  guestFrequency?: number;
  socialLevel?: number;
  noiseTolerance?: number;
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

export type DealbreakerCode =
  | "SAME_USER"
  | "NOT_FINDING"
  | "DIFFERENT_LOCATION"
  | "GENDER_MISMATCH"
  | "SMOKING_INCOMPATIBLE"
  | "PET_INCOMPATIBLE"
  | "BUDGET_OUT_OF_RANGE";

export type MatchHighlightCode =
  | "BUDGET_OVERLAP"
  | "SIMILAR_CLEANLINESS"
  | "SAME_SLEEP_SCHEDULE"
  | "COMPATIBLE_NOISE"
  | "COMPATIBLE_GUESTS"
  | "SIMILAR_SOCIAL_LEVEL"
  | "NON_SMOKING_MATCH"
  | "PET_FRIENDLY_MATCH"
  | "BOTH_COOK";

export interface MatchBreakdown {
  budget: number;
  cleanliness: number;
  sleepSchedule: number;
  noiseTolerance: number;
  guestFrequency: number;
  socialLevel: number;
  smoking: number;
  pet: number;
  cooking: number;
}

export interface RankedMatchItem {
  profile: RoommateProfile;
  score: number;
  matchedHighlights: MatchHighlightCode[];
  updatedAt: string;
}

export interface MatchRecommendationsQuery {
  page?: number;
  limit?: number;
  minScore?: number;
  strictBudget?: boolean;
}

export interface PaginatedMatchRecommendations {
  data: RankedMatchItem[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface MatchCompatibilityResponse {
  targetProfileId: string;
  targetUserId: string;
  isCompatible: boolean;
  failedDealbreakers: DealbreakerCode[];
  score: number;
  exactScore: number;
  breakdown: MatchBreakdown;
  matchedHighlights: MatchHighlightCode[];
}
