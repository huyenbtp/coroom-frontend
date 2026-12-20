import {
  Gender,
  GenderPreference,
  PetType,
  SleepSchedule,
  type DealbreakerCode,
  type MatchBreakdown,
  type MatchHighlightCode,
  type RoommateProfile,
} from "./roommates.types";
import { RoommateProfileFormValues } from "./schemas/roommateProfile.schema";

export const SUGGESTED_PROVINCES = [
  "TP. Hồ Chí Minh",
  "Hà Nội",
  "Đà Nẵng",
  "Cần Thơ",
  "Hải Phòng",
  "Huế",
  "Bình Dương",
  "Đồng Nai",
  "Khánh Hòa",
  "Lâm Đồng",
] as const;

export const QUICK_PROVINCES = [
  "TP. Hồ Chí Minh",
  "Hà Nội",
  "Đà Nẵng",
  "Cần Thơ",
] as const;

export const BUDGET_PRESETS = [
  { label: "500k - 1 triệu", min: 500000, max: 1000000 },
  { label: "1 - 2 triệu", min: 1000000, max: 2000000 },
  { label: "2 - 3 triệu", min: 2000000, max: 3000000 },
  { label: "3 - 5 triệu", min: 3000000, max: 5000000 },
  { label: "5 - 7 triệu", min: 5000000, max: 7000000 },
] as const;

export const GENDER_OPTIONS = [
  { value: Gender.MALE, label: "Nam", shortLabel: "Nam" },
  { value: Gender.FEMALE, label: "Nữ", shortLabel: "Nữ" },
  { value: Gender.OTHER, label: "Khác", shortLabel: "Khác" },
] as const;

export const GENDER_PREFERENCE_OPTIONS = [
  {
    value: GenderPreference.ANY,
    label: "Không yêu cầu",
    description: "Thoải mái ở cùng mọi giới tính",
  },
  {
    value: GenderPreference.MALE,
    label: "Ưu tiên Nam",
    description: "Mong muốn bạn cùng phòng là nam",
  },
  {
    value: GenderPreference.FEMALE,
    label: "Ưu tiên Nữ",
    description: "Mong muốn bạn cùng phòng là nữ",
  },
] as const;

export const SLEEP_SCHEDULE_OPTIONS = [
  {
    value: SleepSchedule.EARLY_BIRD,
    label: "Dậy sớm",
    subtitle: "Ngủ trước 23h",
    description: "Thích sự yên tĩnh buổi tối, sinh hoạt sớm",
  },
  {
    value: SleepSchedule.NORMAL,
    label: "Giờ giấc cân bằng",
    subtitle: "23h - 7h linh hoạt",
    description: "Lịch sinh hoạt phổ biến, dễ thích nghi",
  },
  {
    value: SleepSchedule.NIGHT_OWL,
    label: "Cú đêm",
    subtitle: "Thường thức sau 0h",
    description: "Thường xuyên làm việc hoặc học tập vào ban đêm",
  },
] as const;

export const PET_TYPE_OPTIONS = [
  { value: PetType.NONE, label: "Không nuôi" },
  { value: PetType.CAT, label: "Mèo" },
  { value: PetType.DOG, label: "Chó" },
  { value: PetType.OTHER, label: "Thú cưng khác" },
] as const;

export const CLEANLINESS_LEVELS = [
  { level: 1, label: "Thoải mái", description: "Không quá khắt khe chuyện dọn dẹp" },
  { level: 2, label: "Khá thoải mái", description: "Dọn dẹp khi cần thiết" },
  { level: 3, label: "Gọn gàng", description: "Giữ không gian chung ngăn nắp vừa phải" },
  { level: 4, label: "Rất ngăn nắp", description: "Dọn dẹp thường xuyên, sạch sẽ rõ ràng" },
  { level: 5, label: "Cực kỳ sạch sẽ", description: "Chỉn chu, luôn giữ phòng tinh tươm" },
] as const;

export const NOISE_TOLERANCE_LEVELS = [
  { level: 1, label: "Rất yên tĩnh", description: "Thích yên tĩnh tuyệt đối" },
  { level: 2, label: "Yên tĩnh", description: "Thích không gian yên tĩnh" },
  { level: 3, label: "Vừa phải", description: "Chịu ồn mức vừa phải" },
  { level: 4, label: "Khá thoải mái", description: "Khá thoải mái với âm thanh" },
  { level: 5, label: "Không ngại ồn", description: "Rất thoải mái, không ngại ồn" },
] as const;

export const GUEST_FREQUENCY_LEVELS = [
  { level: 1, label: "Không mời", description: "Hầu như không mời khách" },
  { level: 2, label: "Hiếm khi", description: "Hiếm khi có bạn ghé chơi" },
  { level: 3, label: "Thỉnh thoảng", description: "Thỉnh thoảng có bạn ghé" },
  { level: 4, label: "Thường xuyên", description: "Khá thường xuyên đón bạn" },
  { level: 5, label: "Hay tụ tập", description: "Rất thích tụ tập bạn bè" },
] as const;

export const SOCIAL_LEVEL_OPTIONS = [
  { level: 1, label: "Thích riêng tư", description: "Rất hướng nội, thích riêng tư" },
  { level: 2, label: "Khá kín đáo", description: "Khá kín đáo, tôn trọng không gian riêng" },
  { level: 3, label: "Cân bằng", description: "Hòa đồng, cân bằng riêng tư" },
  { level: 4, label: "Thân thiện", description: "Thân thiện, dễ trò chuyện" },
  { level: 5, label: "Rất hướng ngoại", description: "Rất hướng ngoại, thích kết nối" },
] as const;

export const BIO_PROMPT_SNIPPETS = [
  "Mình là sinh viên / nhân viên văn phòng, hòa đồng và tôn trọng không gian riêng tư.",
  "Thích nấu ăn tại nhà, chia sẻ chi phí sinh hoạt rõ ràng và sòng phẳng.",
  "Yêu thích sự yên tĩnh vào buổi tối, hạn chế đưa bạn về phòng quá khuya.",
] as const;

export function formatBudgetCompact(amount?: number): string {
  if (typeof amount !== "number" || !Number.isFinite(amount) || amount < 0) {
    return "—";
  }
  if (amount >= 1_000_000) {
    const millions = amount / 1_000_000;
    const formatted = Number.isInteger(millions)
      ? millions.toString()
      : millions.toFixed(1).replace(".", ",");
    return `${formatted} triệu`;
  }
  return `${amount.toLocaleString("vi-VN")} đ`;
}

export function formatBudgetRange(min?: number, max?: number): string {
  const hasMin = typeof min === "number" && Number.isFinite(min) && min >= 0;
  const hasMax = typeof max === "number" && Number.isFinite(max) && max >= 0;
  if (!hasMin && !hasMax) return "Chưa thiết lập ngân sách";
  if (hasMin && hasMax) {
    if (min === max) return `${formatBudgetCompact(min)}/tháng`;
    return `${formatBudgetCompact(min)} – ${formatBudgetCompact(max)}/tháng`;
  }
  if (hasMin) return `Từ ${formatBudgetCompact(min)}/tháng`;
  return `Đến ${formatBudgetCompact(max)}/tháng`;
}

export function formatVietnameseDate(dateStr?: string | null): string | null {
  if (!dateStr) return null;
  const matched = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!matched) return null;
  const [, year, month, day] = matched;
  return `${day}/${month}/${year}`;
}

export function getGenderLabel(value?: Gender): string {
  return GENDER_OPTIONS.find((item) => item.value === value)?.label ?? "Chưa chọn";
}

export function getGenderPreferenceLabel(value?: GenderPreference): string {
  return (
    GENDER_PREFERENCE_OPTIONS.find((item) => item.value === value)?.label ??
    "Không yêu cầu"
  );
}

export function getSleepScheduleLabel(value?: SleepSchedule): string {
  return (
    SLEEP_SCHEDULE_OPTIONS.find((item) => item.value === value)?.label ??
    "Giờ giấc cân bằng"
  );
}

export function getPetTypeLabel(value?: PetType): string {
  return PET_TYPE_OPTIONS.find((item) => item.value === value)?.label ?? "Không nuôi";
}

export function getCleanlinessInfo(level?: number) {
  return (
    CLEANLINESS_LEVELS.find((item) => item.level === level) ??
    CLEANLINESS_LEVELS[2]
  );
}

export function getNoiseToleranceInfo(level?: number) {
  return (
    NOISE_TOLERANCE_LEVELS.find((item) => item.level === level) ??
    NOISE_TOLERANCE_LEVELS[2]
  );
}

export function getGuestFrequencyInfo(level?: number) {
  return (
    GUEST_FREQUENCY_LEVELS.find((item) => item.level === level) ??
    GUEST_FREQUENCY_LEVELS[2]
  );
}

export function getSocialLevelInfo(level?: number) {
  return (
    SOCIAL_LEVEL_OPTIONS.find((item) => item.level === level) ??
    SOCIAL_LEVEL_OPTIONS[2]
  );
}

export const MIN_SCORE_FILTER_OPTIONS = [
  { value: 0, label: "Tất cả" },
  { value: 60, label: "Từ 60%+" },
  { value: 75, label: "Từ 75%+" },
  { value: 85, label: "Từ 85%+" },
] as const;

export const MATCH_HIGHLIGHT_META: Record<
  MatchHighlightCode,
  { label: string; badgeClass: string }
> = {
  BUDGET_OVERLAP: {
    label: "Ngân sách tương đồng",
    badgeClass: "bg-secondary text-secondary-foreground",
  },
  SIMILAR_CLEANLINESS: {
    label: "Cùng mức gọn gàng",
    badgeClass: "bg-mint text-success-foreground",
  },
  SAME_SLEEP_SCHEDULE: {
    label: "Cùng giờ giấc sinh hoạt",
    badgeClass: "bg-lavender text-primary-dark",
  },
  COMPATIBLE_NOISE: {
    label: "Hợp mức độ yên tĩnh",
    badgeClass: "bg-sky text-primary-dark",
  },
  COMPATIBLE_GUESTS: {
    label: "Hợp tần suất tiếp khách",
    badgeClass: "bg-pink text-primary-dark",
  },
  SIMILAR_SOCIAL_LEVEL: {
    label: "Hợp mức độ giao tiếp",
    badgeClass: "bg-purple text-primary-dark",
  },
  NON_SMOKING_MATCH: {
    label: "Không hút thuốc",
    badgeClass: "bg-success text-success-foreground",
  },
  PET_FRIENDLY_MATCH: {
    label: "Thân thiện thú cưng",
    badgeClass: "bg-sky text-primary-dark",
  },
  BOTH_COOK: {
    label: "Thích nấu ăn",
    badgeClass: "bg-mint text-success-foreground",
  },
};

export const DEALBREAKER_LABELS: Record<DealbreakerCode, string> = {
  SAME_USER: "Cùng một tài khoản",
  NOT_FINDING: "Hồ sơ đang tạm ẩn",
  DIFFERENT_LOCATION: "Khác khu vực mong muốn",
  GENDER_MISMATCH: "Chưa khớp ưu tiên giới tính",
  SMOKING_INCOMPATIBLE: "Chưa khớp tiêu chí hút thuốc",
  PET_INCOMPATIBLE: "Chưa khớp tiêu chí thú cưng",
  BUDGET_OUT_OF_RANGE: "Ngân sách chênh lệch vượt ngưỡng",
};

export const MATCH_BREAKDOWN_ITEMS: ReadonlyArray<{
  key: keyof MatchBreakdown;
  label: string;
  weightLabel: string;
}> = [
    { key: "budget", label: "Ngân sách", weightLabel: "25%" },
    { key: "cleanliness", label: "Mức độ gọn gàng", weightLabel: "15%" },
    { key: "sleepSchedule", label: "Giờ giấc sinh hoạt", weightLabel: "10%" },
    { key: "noiseTolerance", label: "Mức chịu tiếng ồn", weightLabel: "10%" },
    { key: "guestFrequency", label: "Tần suất tiếp khách", weightLabel: "10%" },
    { key: "socialLevel", label: "Mức độ giao tiếp", weightLabel: "10%" },
    { key: "pet", label: "Thú cưng", weightLabel: "10%" },
    { key: "smoking", label: "Thói quen hút thuốc", weightLabel: "5%" },
    { key: "cooking", label: "Thói quen nấu ăn", weightLabel: "5%" },
  ];

export function getMatchScoreTier(score: number) {
  if (score >= 85) {
    return {
      label: "Cực kỳ hợp vibe",
      badgeClass: "bg-success text-success-foreground",
      accentTextClass: "text-success1",
      barClass: "bg-success1",
    };
  }
  if (score >= 70) {
    return {
      label: "Rất phù hợp",
      badgeClass: "bg-secondary text-secondary-foreground",
      accentTextClass: "text-primary",
      barClass: "bg-primary",
    };
  }
  return {
    label: "Khá phù hợp",
    badgeClass: "bg-lavender text-primary-dark",
    accentTextClass: "text-primary-dark",
    barClass: "bg-primary-soft",
  };
}

export function getPetBadgeText(petFriendly: boolean, petType: PetType): string {
  if (petType && petType !== PetType.NONE) {
    if (petType === PetType.OTHER) return "Nuôi thú cưng";
    return `Nuôi ${getPetTypeLabel(petType).toLowerCase()}`;
  }
  return petFriendly ? "Thân thiện thú cưng" : "Không nuôi thú cưng";
}

export function getRoommateDisplayName(profile: RoommateProfile): string {
  const fullName = profile.user?.fullName?.trim();
  if (fullName) return fullName;
  return "Bạn cùng phòng";
}

const AVATAR_SURFACE_CLASSES = [
  "bg-secondary text-secondary-foreground",
  "bg-lavender text-primary-dark",
  "bg-mint text-success-foreground",
  "bg-sky text-primary-dark",
  "bg-pink text-primary-dark",
  "bg-purple text-primary-dark",
] as const;

export function getAvatarToneClass(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return AVATAR_SURFACE_CLASSES[hash % AVATAR_SURFACE_CLASSES.length];
}

export function computeProfileCompletion(values: Partial<RoommateProfileFormValues>) {
  let score = 0;
  if (values.provinceName?.trim()) score += 15;
  if (values.wardName?.trim()) score += 15;
  if (
    typeof values.budgetMin === "number" &&
    Number.isFinite(values.budgetMin) &&
    typeof values.budgetMax === "number" &&
    Number.isFinite(values.budgetMax) &&
    values.budgetMax >= values.budgetMin
  ) {
    score += 20;
  }
  if (values.gender) score += 10;
  if (values.sleepSchedule) score += 10;
  if (typeof values.cleanlinessLevel === "number") score += 10;
  if (values.moveInDate?.trim()) score += 10;
  if (values.bio?.trim()) score += 10;
  return Math.min(100, score);
}
