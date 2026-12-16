import {
  Gender,
  GenderPreference,
  PetType,
  SleepSchedule,
} from "./roommates.types";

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
