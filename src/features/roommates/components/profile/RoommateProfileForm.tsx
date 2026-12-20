"use client";

import { useWatch, type UseFormReturn } from "react-hook-form";
import {
  Ban,
  Calendar,
  Cat,
  Check,
  Cigarette,
  CigaretteOff,
  Dog,
  Eye,
  EyeOff,
  Info,
  Loader2,
  MapPin,
  MoonStar,
  PawPrint,
  RotateCcw,
  Sun,
  Sunrise,
  Trash2,
  UserRound,
  Users,
  UtensilsCrossed,
  X,
} from "lucide-react";

import SectionCard from "@/components/shared/SectionCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

import { PetType, SleepSchedule } from "../../roommates.types";
import {
  BIO_PROMPT_SNIPPETS,
  BUDGET_PRESETS,
  CLEANLINESS_LEVELS,
  GENDER_OPTIONS,
  GENDER_PREFERENCE_OPTIONS,
  GUEST_FREQUENCY_LEVELS,
  NOISE_TOLERANCE_LEVELS,
  PET_TYPE_OPTIONS,
  QUICK_PROVINCES,
  SLEEP_SCHEDULE_OPTIONS,
  SOCIAL_LEVEL_OPTIONS,
  SUGGESTED_PROVINCES,
  computeProfileCompletion,
  formatVietnameseDate,
  getCleanlinessInfo,
  getGuestFrequencyInfo,
  getNoiseToleranceInfo,
  getSocialLevelInfo,
} from "../../roommateProfile.constants";
import {
  MAX_BIO_LENGTH,
  MAX_LOCATION_LENGTH,
  type RoommateProfileFormValues,
} from "../../schemas/roommateProfile.schema";
import RoommateProfilePreviewCard from "./RoommateProfilePreviewCard";
import ProfileCompletionPercent from "./ProfileCompletionPercent";
import LevelSelect from "@/components/shared/LevelSelect";
import SwitchChoiceCard from "@/components/shared/SwitchChoiceCard";

interface RoommateProfileFormProps {
  mode: "create" | "edit";
  form: UseFormReturn<RoommateProfileFormValues>;
  isPending: boolean;
  isDeleting?: boolean;
  updatedAtLabel?: string | null;
  onSubmit: (values: RoommateProfileFormValues) => void;
  onReset?: () => void;
  onRequestDelete?: () => void;
}

const parseOptionalNumber = (value: string) => {
  if (value === "" || value === null || value === undefined) {
    return undefined;
  }
  return Number(value);
};

const SLEEP_ICONS = {
  [SleepSchedule.EARLY_BIRD]: Sunrise,
  [SleepSchedule.NORMAL]: Sun,
  [SleepSchedule.NIGHT_OWL]: MoonStar,
} as const;

const PET_ICONS = {
  [PetType.NONE]: Ban,
  [PetType.CAT]: Cat,
  [PetType.DOG]: Dog,
  [PetType.OTHER]: PawPrint,
} as const;

export default function RoommateProfileForm({
  mode,
  form,
  isPending,
  isDeleting = false,
  updatedAtLabel,
  onSubmit,
  onReset,
  onRequestDelete,
}: RoommateProfileFormProps) {
  const isEditMode = mode === "edit";
  const isBusy = isPending || isDeleting;

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isDirty },
  } = form;

  const provinceName = useWatch({ control, name: "provinceName" }) ?? "";
  const budgetMin = useWatch({ control, name: "budgetMin" });
  const budgetMax = useWatch({ control, name: "budgetMax" });
  const moveInDate = useWatch({ control, name: "moveInDate" }) ?? "";
  const selectedGender = useWatch({ control, name: "gender" });
  const selectedGenderPref = useWatch({ control, name: "genderPreference" });
  const selectedSleep = useWatch({ control, name: "sleepSchedule" });
  const cleanlinessLevel = useWatch({ control, name: "cleanlinessLevel" }) ?? 3;
  const noiseTolerance = useWatch({ control, name: "noiseTolerance" }) ?? 3;
  const guestFrequency = useWatch({ control, name: "guestFrequency" }) ?? 3;
  const socialLevel = useWatch({ control, name: "socialLevel" }) ?? 3;
  const smoking = useWatch({ control, name: "smoking" }) ?? false;
  const acceptsSmoking = useWatch({ control, name: "acceptsSmoking" }) ?? false;
  const cooks = useWatch({ control, name: "cooks" }) ?? false;
  const petFriendly = useWatch({ control, name: "petFriendly" }) ?? false;
  const selectedPetType = useWatch({ control, name: "petType" }) ?? PetType.NONE;
  const bioValue = useWatch({ control, name: "bio" }) ?? "";
  const isFinding = useWatch({ control, name: "isFinding" }) ?? true;

  const cleanlinessInfo = getCleanlinessInfo(cleanlinessLevel);
  const noiseInfo = getNoiseToleranceInfo(noiseTolerance);
  const guestInfo = getGuestFrequencyInfo(guestFrequency);
  const socialInfo = getSocialLevelInfo(socialLevel);
  const formattedMoveIn = formatVietnameseDate(moveInDate);

  const watchedValues = useWatch({ control: form.control });
  const completionPercent = computeProfileCompletion(watchedValues);

  const handleToggleSmoking = () => {
    const next = !smoking;
    setValue("smoking", next, { shouldValidate: true, shouldDirty: true });
    if (next && !acceptsSmoking) {
      setValue("acceptsSmoking", true, {
        shouldValidate: true,
        shouldDirty: true,
      });
    }
  };

  const handleSelectBudgetPreset = (min: number, max: number) => {
    setValue("budgetMin", min, { shouldValidate: true, shouldDirty: true });
    setValue("budgetMax", max, { shouldValidate: true, shouldDirty: true });
  };

  const handleTogglePetFriendly = () => {
    const next = !petFriendly;
    setValue("petFriendly", next, { shouldValidate: true, shouldDirty: true });
    if (!next && selectedPetType !== PetType.NONE) {
      setValue("petType", PetType.NONE, {
        shouldValidate: true,
        shouldDirty: true,
      });
    }
  };

  const handleSelectPetType = (petType: PetType) => {
    setValue("petType", petType, { shouldValidate: true, shouldDirty: true });
    if (petType !== PetType.NONE && !petFriendly) {
      setValue("petFriendly", true, { shouldValidate: true, shouldDirty: true });
    }
  };

  const handleAppendBioSnippet = (snippet: string) => {
    const trimmed = bioValue.trim();
    if (trimmed.includes(snippet)) return;
    const nextBio = trimmed ? `${trimmed}\n${snippet}` : snippet;
    if (nextBio.length > MAX_BIO_LENGTH) return;
    setValue("bio", nextBio, { shouldValidate: true, shouldDirty: true });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12"
    >
      {/* Cột trái: Các phần cấu hình hồ sơ */}
      <div className="space-y-5 lg:col-span-8">
        {/* 1. Khu vực & Ngân sách */}
        <SectionCard title="Khu vực & Ngân sách">
          <div className="space-y-6 mt-2">
            {/* Khu vực */}
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex size-7 items-center justify-center rounded-lg bg-secondary text-primary">
                    <MapPin className="size-4" />
                  </span>
                  <span className="text-sm font-bold text-foreground">
                    Khu vực bạn muốn tìm phòng ở ghép
                  </span>
                </div>

                {/* Gợi ý nhanh thành phố */}
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_PROVINCES.map((city) => {
                    const isSelected =
                      provinceName.trim().toLowerCase() === city.toLowerCase();
                    return (
                      <button
                        key={city}
                        type="button"
                        disabled={isBusy}
                        onClick={() =>
                          setValue("provinceName", city, {
                            shouldValidate: true,
                            shouldDirty: true,
                          })
                        }
                        className={cn(
                          "cursor-pointer rounded-full border px-2.5 py-1 text-xs font-semibold transition-all",
                          isSelected
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border-soft bg-muted/60 text-accent-foreground hover:border-primary/50 hover:bg-secondary/60"
                        )}
                      >
                        {city}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label
                    htmlFor="provinceName"
                    className="text-sm font-semibold"
                  >
                    Tỉnh / Thành phố <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="provinceName"
                    list="coroom-province-suggestions"
                    maxLength={MAX_LOCATION_LENGTH}
                    placeholder="VD: TP. Hồ Chí Minh"
                    aria-invalid={!!errors.provinceName}
                    disabled={isBusy}
                    {...register("provinceName")}
                  />
                  <datalist id="coroom-province-suggestions">
                    {SUGGESTED_PROVINCES.map((province) => (
                      <option key={province} value={province} />
                    ))}
                  </datalist>
                  {errors.provinceName && (
                    <p className="text-sm text-destructive">
                      {errors.provinceName.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="wardName" className="text-sm font-semibold">
                    Phường / Xã <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="wardName"
                    maxLength={MAX_LOCATION_LENGTH}
                    placeholder="VD: Phường Linh Trung"
                    aria-invalid={!!errors.wardName}
                    disabled={isBusy}
                    {...register("wardName")}
                  />
                  {errors.wardName && (
                    <p className="text-sm text-destructive">
                      {errors.wardName.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="h-px bg-border-soft" />

            {/* Ngân sách */}
            <div className="space-y-6">
              <div>
                <p className="text-sm font-bold text-foreground">
                  Khoảng ngân sách mỗi tháng{" "}
                  <span className="text-destructive">*</span>
                </p>
                <p className="text-xs text-muted-foreground">
                  Mức chi phí thuê phòng dự kiến cho riêng bạn (VNĐ/tháng).
                </p>
              </div>

              {/* Chọn nhanh mức ngân sách */}
              <div className="flex flex-wrap gap-2">
                {BUDGET_PRESETS.map((preset) => {
                  const isSelected =
                    budgetMin === preset.min && budgetMax === preset.max;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      disabled={isBusy}
                      onClick={() =>
                        handleSelectBudgetPreset(preset.min, preset.max)
                      }
                      className={cn(
                        "cursor-pointer rounded-full border px-3 py-1.5 text-xs font-semibold transition-all",
                        isSelected
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border-soft bg-input text-foreground hover:border-primary/50 hover:bg-secondary/50"
                      )}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="budgetMin" className="text-sm font-semibold">
                    Ngân sách tối thiểu{" "}
                    <span className="text-destructive">*</span>
                  </Label>
                  <div className="relative">
                    <Input
                      id="budgetMin"
                      type="number"
                      inputMode="numeric"
                      min={0}
                      step={100000}
                      placeholder="VD: 2000000"
                      className="pr-20"
                      aria-invalid={!!errors.budgetMin}
                      disabled={isBusy}
                      onWheel={(e) => e.currentTarget.blur()}
                      {...register("budgetMin", {
                        setValueAs: parseOptionalNumber,
                      })}
                    />
                    <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-semibold text-muted-foreground">
                      đ/tháng
                    </span>
                  </div>
                  {errors.budgetMin ? (
                    <p className="text-sm text-destructive">
                      {errors.budgetMin.message}
                    </p>
                  ) : (
                    typeof budgetMin === "number" &&
                    Number.isFinite(budgetMin) &&
                    budgetMin >= 0 && (
                      <p className="text-xs font-medium text-primary">
                        {budgetMin.toLocaleString("vi-VN")} đ/tháng
                      </p>
                    )
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="budgetMax" className="text-sm font-semibold">
                    Ngân sách tối đa <span className="text-destructive">*</span>
                  </Label>
                  <div className="relative">
                    <Input
                      id="budgetMax"
                      type="number"
                      inputMode="numeric"
                      min={0}
                      step={100000}
                      placeholder="VD: 4000000"
                      className="pr-20"
                      aria-invalid={!!errors.budgetMax}
                      disabled={isBusy}
                      onWheel={(e) => e.currentTarget.blur()}
                      {...register("budgetMax", {
                        setValueAs: parseOptionalNumber,
                      })}
                    />
                    <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-semibold text-muted-foreground">
                      đ/tháng
                    </span>
                  </div>
                  {errors.budgetMax ? (
                    <p className="text-sm text-destructive">
                      {errors.budgetMax.message}
                    </p>
                  ) : (
                    typeof budgetMax === "number" &&
                    Number.isFinite(budgetMax) &&
                    budgetMax >= 0 && (
                      <p className="text-xs font-medium text-primary">
                        {budgetMax.toLocaleString("vi-VN")} đ/tháng
                      </p>
                    )
                  )}
                </div>
              </div>
            </div>

            <div className="h-px bg-border-soft" />

            {/* Ngày dự kiến chuyển vào */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label htmlFor="moveInDate" className="text-sm font-semibold">
                  Ngày dự kiến chuyển vào{" "}
                  <span className="text-xs font-normal text-muted-foreground">
                    (Không bắt buộc)
                  </span>
                </Label>
              </div>

              <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-2">
                <div className="relative">
                  <Input
                    id="moveInDate"
                    type="date"
                    aria-invalid={!!errors.moveInDate}
                    disabled={isBusy}
                    {...register("moveInDate")}
                  />
                </div>

                {moveInDate && (
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() =>
                      setValue("moveInDate", "", {
                        shouldValidate: true,
                        shouldDirty: true,
                      })
                    }
                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-muted-foreground transition-colors hover:text-destructive"
                  >
                    <X className="size-3.5" />
                    Xóa ngày
                  </button>
                )}

                <div className="flex items-center gap-2 rounded-lg border border-border-soft bg-muted/50 px-3.5 py-2.5 text-xs text-accent-foreground">
                  <Calendar className="size-4 shrink-0 text-primary" />
                  <span>
                    {formattedMoveIn
                      ? `Dự kiến chuyển vào ngày ${formattedMoveIn}`
                      : "Để trống nếu bạn linh hoạt về thời gian chuyển vào."}
                  </span>
                </div>
              </div>

              {errors.moveInDate && (
                <p className="text-sm text-destructive">
                  {errors.moveInDate.message}
                </p>
              )}
            </div>
          </div>
        </SectionCard>

        {/* 2. Giới tính */}
        <SectionCard title="Giới tính">
          <div className="space-y-8 mt-2">
            {/* Giới tính của bạn */}
            <div className="space-y-3">
              <Label className="text-sm font-semibold">
                Giới tính của bạn <span className="text-destructive">*</span>
              </Label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {GENDER_OPTIONS.map((option) => {
                  const isSelected = selectedGender === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      disabled={isBusy}
                      aria-pressed={isSelected}
                      onClick={() =>
                        setValue("gender", option.value, {
                          shouldValidate: true,
                          shouldDirty: true,
                        })
                      }
                      className={cn(
                        "flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-4 py-3.5 text-left transition-all",
                        isSelected
                          ? "border-primary bg-primary/5 ring-1 ring-primary"
                          : "border-border bg-card hover:border-primary/50 hover:bg-muted/40"
                      )}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={cn(
                            "flex size-8 items-center justify-center rounded-lg transition-colors",
                            isSelected
                              ? "bg-primary text-primary-foreground"
                              : "bg-secondary text-primary"
                          )}
                        >
                          <UserRound className="size-4" />
                        </span>
                        <span className="text-sm font-bold text-foreground">
                          {option.label}
                        </span>
                      </div>

                      <span
                        className={cn(
                          "flex size-4.5 shrink-0 items-center justify-center rounded-full border-2",
                          isSelected
                            ? "border-primary"
                            : "border-muted-foreground/40"
                        )}
                      >
                        {isSelected && (
                          <span className="size-2.5 rounded-full bg-primary" />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              {errors.gender && (
                <p className="text-sm text-destructive">
                  {errors.gender.message}
                </p>
              )}
            </div>

            {/* Mong muốn giới tính roommate */}
            <div className="space-y-3">
              <Label className="text-sm font-semibold">
                Mong muốn giới tính bạn cùng phòng
              </Label>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {GENDER_PREFERENCE_OPTIONS.map((option) => {
                  const isSelected = selectedGenderPref === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      disabled={isBusy}
                      aria-pressed={isSelected}
                      onClick={() =>
                        setValue("genderPreference", option.value, {
                          shouldValidate: true,
                          shouldDirty: true,
                        })
                      }
                      className={cn(
                        "flex cursor-pointer flex-col items-start gap-1.5 rounded-xl border p-4 text-left transition-all",
                        isSelected
                          ? "border-primary bg-primary/5 ring-1 ring-primary"
                          : "border-border bg-card hover:border-primary/50 hover:bg-muted/40"
                      )}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span
                          className={cn(
                            "flex size-8 items-center justify-center rounded-lg transition-colors",
                            isSelected
                              ? "bg-primary text-primary-foreground"
                              : "bg-lavender text-primary-dark"
                          )}
                        >
                          <Users className="size-4" />
                        </span>
                        {isSelected && (
                          <span className="flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                            <Check className="size-3" />
                          </span>
                        )}
                      </div>
                      <span className="mt-1 text-sm font-bold text-foreground">
                        {option.label}
                      </span>
                      <span className="text-xs leading-relaxed text-accent-foreground">
                        {option.description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </SectionCard>

        {/* 3. Lối sống & Thói quen sinh hoạt */}
        <SectionCard title="Lối sống & Thói quen sinh hoạt">
          <div className="space-y-6 mt-2">
            {/* Giờ giấc sinh hoạt */}
            <div className="space-y-3">
              <Label className="text-sm font-semibold">
                Giờ giấc ngủ & sinh hoạt
              </Label>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {SLEEP_SCHEDULE_OPTIONS.map((option) => {
                  const Icon = SLEEP_ICONS[option.value];
                  const isSelected = selectedSleep === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      disabled={isBusy}
                      aria-pressed={isSelected}
                      onClick={() =>
                        setValue("sleepSchedule", option.value, {
                          shouldValidate: true,
                          shouldDirty: true,
                        })
                      }
                      className={cn(
                        "flex cursor-pointer flex-col gap-2 rounded-xl border p-4 text-left transition-all",
                        isSelected
                          ? "border-primary bg-primary/5 ring-1 ring-primary"
                          : "border-border bg-card hover:border-primary/50 hover:bg-muted/40"
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={cn(
                            "flex size-9 items-center justify-center rounded-lg transition-colors",
                            isSelected
                              ? "bg-primary text-primary-foreground"
                              : "bg-sky text-primary-dark"
                          )}
                        >
                          <Icon className="size-4.5" />
                        </span>
                        <span className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-semibold text-accent-foreground">
                          {option.subtitle}
                        </span>
                      </div>

                      <div>
                        <p className="text-sm font-bold text-foreground">
                          {option.label}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-accent-foreground">
                          {option.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="h-px bg-border-soft" />

            {/* Mức độ gọn gàng (1 - 5) */}
            <div className="space-y-6">
              <div>
                <Label className="text-sm font-semibold">
                  Mức độ gọn gàng & sạch sẽ
                </Label>
                <p className="text-xs text-muted-foreground">
                  Chọn mức phản ánh đúng thói quen giữ gìn không gian chung
                  của bạn.
                </p>
              </div>

              <LevelSelect
                options={CLEANLINESS_LEVELS}
                selectedLevel={cleanlinessLevel}
                onSelect={(value) =>
                  setValue("cleanlinessLevel", value, {
                    shouldValidate: true,
                    shouldDirty: true,
                  })
                }
                disabled={isBusy}
              />

              <div className="rounded-xl border border-border-soft bg-mint/40 px-4 py-2.5 text-xs font-medium text-success-foreground">
                <strong className="font-bold">{cleanlinessInfo.label}:</strong>{" "}
                {cleanlinessInfo.description}
              </div>

              {errors.cleanlinessLevel && (
                <p className="text-sm text-destructive">
                  {errors.cleanlinessLevel.message}
                </p>
              )}
            </div>

            <div className="h-px bg-border-soft" />

            {/* Mức chịu tiếng ồn (1 - 5) */}
            <div className="space-y-6">
              <div>
                <Label className="text-sm font-semibold">
                  Mức chịu tiếng ồn
                </Label>
                <p className="text-xs text-muted-foreground">
                  Mức độ âm thanh bạn thấy thoải mái trong sinh hoạt hằng
                  ngày.
                </p>
              </div>

              <LevelSelect
                options={NOISE_TOLERANCE_LEVELS}
                selectedLevel={noiseTolerance}
                onSelect={(value) =>
                  setValue("noiseTolerance", value, {
                    shouldValidate: true,
                    shouldDirty: true,
                  })
                }
                disabled={isBusy}
              />

              <div className="rounded-xl border border-border-soft bg-sky/40 px-4 py-2.5 text-xs font-medium text-primary-dark">
                <strong className="font-bold">{noiseInfo.label}:</strong>{" "}
                {noiseInfo.description}
              </div>

              {errors.noiseTolerance && (
                <p className="text-sm text-destructive">
                  {errors.noiseTolerance.message}
                </p>
              )}
            </div>

            <div className="h-px bg-border-soft" />

            {/* Tần suất tiếp khách (1 - 5) */}
            <div className="space-y-6">
              <div>
                <Label className="text-sm font-semibold">
                  Tần suất tiếp khách / dẫn bạn về phòng
                </Label>
                <p className="text-xs text-muted-foreground">
                  Cho biết mức độ thường xuyên có bạn bè hoặc người thân ghé chơi.
                </p>
              </div>

              <LevelSelect
                options={GUEST_FREQUENCY_LEVELS}
                selectedLevel={guestFrequency}
                onSelect={(value) =>
                  setValue("guestFrequency", value, {
                    shouldValidate: true,
                    shouldDirty: true,
                  })
                }
                disabled={isBusy}
              />

              <div className="rounded-xl border border-border-soft bg-lavender/50 px-4 py-2.5 text-xs font-medium text-primary-dark">
                <strong className="font-bold">{guestInfo.label}:</strong>{" "}
                {guestInfo.description}
              </div>

              {errors.guestFrequency && (
                <p className="text-sm text-destructive">
                  {errors.guestFrequency.message}
                </p>
              )}
            </div>

            <div className="h-px bg-border-soft" />

            {/* Mức độ giao tiếp (1 - 5) */}
            <div className="space-y-6">
              <div>
                <Label className="text-sm font-semibold">
                  Mức độ giao tiếp & hướng ngoại
                </Label>
                <p className="text-xs text-muted-foreground">
                  Mức độ tương tác, trò chuyện bạn mong muốn với bạn cùng
                  phòng.
                </p>
              </div>

              <LevelSelect
                options={SOCIAL_LEVEL_OPTIONS}
                selectedLevel={socialLevel}
                onSelect={(value) =>
                  setValue("socialLevel", value, {
                    shouldValidate: true,
                    shouldDirty: true,
                  })
                }
                disabled={isBusy}
              />

              <div className="rounded-xl border border-border-soft bg-pink/40 px-4 py-2.5 text-xs font-medium text-primary-dark">
                <strong className="font-bold">{socialInfo.label}:</strong>{" "}
                {socialInfo.description}
              </div>

              {errors.socialLevel && (
                <p className="text-sm text-destructive">
                  {errors.socialLevel.message}
                </p>
              )}
            </div>

            <div className="h-px bg-border-soft" />

            {/* Thói quen sinh hoạt: Hút thuốc, Nấu ăn & Thú cưng */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {/* Hút thuốc */}
              <SwitchChoiceCard
                checked={smoking}
                onCheckedChange={handleToggleSmoking}
                title="Hút thuốc"
                checkedDescription="Bạn có thói quen hút thuốc"
                unCheckedDescription="Bạn không hút thuốc"
                checkedIcon={Cigarette}
                unCheckedIcon={CigaretteOff}
                disabled={isBusy}
              />

              <SwitchChoiceCard
                checked={acceptsSmoking}
                onCheckedChange={() =>
                  setValue("acceptsSmoking", !acceptsSmoking, {
                    shouldValidate: true,
                    shouldDirty: true,
                  })
                }
                title="Chấp nhận bạn hút thuốc"
                checkedDescription="Thoải mái nếu bạn cùng phòng hút thuốc"
                unCheckedDescription="Mong muốn bạn cùng phòng không hút thuốc"
                checkedIcon={Cigarette}
                unCheckedIcon={CigaretteOff}
                disabled={isBusy}
              />

              {/* Thói quen nấu ăn */}
              <SwitchChoiceCard
                checked={cooks}
                onCheckedChange={() =>
                  setValue("cooks", !cooks, {
                    shouldValidate: true,
                    shouldDirty: true,
                  })
                }
                title="Thường xuyên nấu ăn"
                checkedDescription="Hay nấu ăn tại phòng, dùng bếp chung"
                unCheckedDescription="Ít nấu ăn hoặc thường ăn ngoài"
                checkedIcon={UtensilsCrossed}
                unCheckedIcon={UtensilsCrossed}
                disabled={isBusy}
              />

              {/* Thân thiện thú cưng */}
              <SwitchChoiceCard
                checked={petFriendly}
                onCheckedChange={handleTogglePetFriendly}
                title="Thân thiện thú cưng"
                checkedDescription="Thoải mái sống chung với thú cưng"
                unCheckedDescription="Ưu tiên phòng không có thú cưng"
                checkedIcon={PawPrint}
                unCheckedIcon={PawPrint}
                disabled={isBusy}
              />
            </div>

            {/* Loại thú cưng đang nuôi */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-1">
                <Label className="text-sm font-semibold">
                  Thú cưng bạn đang nuôi (nếu có)
                </Label>
                <span className="text-xs text-muted-foreground">
                  Chọn loại thú cưng sẽ tự động bật &ldquo;Thân thiện thú
                  cưng&rdquo;
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {PET_TYPE_OPTIONS.map((option) => {
                  const Icon = PET_ICONS[option.value];
                  const isSelected = selectedPetType === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      disabled={isBusy}
                      aria-pressed={isSelected}
                      onClick={() => handleSelectPetType(option.value)}
                      className={cn(
                        "flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-3 text-left transition-all",
                        isSelected
                          ? "border-primary bg-primary/5 ring-1 ring-primary"
                          : "border-border-soft bg-input/60 hover:border-primary/40 hover:bg-muted/60"
                      )}
                    >
                      <span
                        className={cn(
                          "flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors",
                          isSelected
                            ? "bg-primary text-primary-foreground"
                            : "bg-pink text-primary-dark"
                        )}
                      >
                        <Icon className="size-4" />
                      </span>
                      <span className="min-w-0 flex-1 text-xs font-bold text-foreground">
                        {option.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </SectionCard>

        {/* 4. Giới thiệu bản thân */}
        <SectionCard title="Giới thiệu bản thân">
          <div className="space-y-6 mt-2">
            <div className="flex flex-col gap-3">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <Label htmlFor="bio" className="text-sm font-semibold">
                  Đôi lời về bạn & mong muốn khi ở ghép{" "}
                </Label>
                <span className="text-xs font-normal text-muted-foreground">
                  (Không bắt buộc)
                </span>
              </div>

              <Textarea
                id="bio"
                rows={5}
                maxLength={MAX_BIO_LENGTH}
                placeholder="VD: Mình là sinh viên năm 4 ngành CNTT, sống gọn gàng, hay nấu ăn cuối tuần, mong muốn tìm bạn cùng phòng hòa đồng, tôn trọng không gian riêng tư..."
                className="min-h-34 border-border bg-input px-4 py-3 text-sm leading-relaxed"
                aria-invalid={!!errors.bio}
                disabled={isBusy}
                {...register("bio")}
              />

              <span
                className={cn(
                  "text-xs self-end",
                  bioValue.length > MAX_BIO_LENGTH
                    ? "font-semibold text-destructive"
                    : "text-muted-foreground"
                )}
              >
                {bioValue.length}/{MAX_BIO_LENGTH}
              </span>

              {errors.bio && (
                <p className="text-sm text-destructive">{errors.bio.message}</p>
              )}
            </div>

            {/* Gợi ý câu giới thiệu */}
            <div className="space-y-3 rounded-xl border border-border-soft bg-muted/50 p-3.5">
              <p className="text-xs font-semibold text-accent-foreground">
                Gợi ý nhanh (bấm để thêm vào phần giới thiệu):
              </p>
              <div className="flex flex-wrap gap-2">
                {BIO_PROMPT_SNIPPETS.map((snippet) => (
                  <button
                    key={snippet}
                    type="button"
                    disabled={isBusy}
                    onClick={() => handleAppendBioSnippet(snippet)}
                    className="cursor-pointer rounded-lg border border-border-soft bg-card px-3 py-1.5 text-left text-xs font-medium text-accent-foreground transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    + {snippet}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </SectionCard>
      </div>

      {/* Cột phải: Xem trước & Điều khiển xuất bản */}
      <div className="space-y-5 lg:sticky lg:top-24 lg:col-span-4">
        {/* Trạng thái đang tìm roommate */}
        <button
          type="button"
          role="switch"
          aria-checked={isFinding}
          disabled={isBusy}
          onClick={() =>
            setValue("isFinding", !isFinding, {
              shouldValidate: true,
              shouldDirty: true,
            })
          }
          className={cn(
            "flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border p-5 text-left transition-all",
            isFinding
              ? "border-success1/40 bg-success/40"
              : "border-border-soft bg-muted"
          )}
        >
          <div className="flex items-start gap-2.5">
            <span
              className={cn(
                "flex size-10 shrink-0 items-center justify-center rounded-full",
                isFinding
                  ? "bg-success text-success-foreground"
                  : "bg-card text-muted-foreground"
              )}
            >
              {isFinding ? (
                <Eye className="size-5" />
              ) : (
                <EyeOff className="size-5" />
              )}
            </span>
            <div>
              <p className="text-sm font-bold text-foreground">
                {isFinding ? "Đang tìm roommate" : "Tạm ẩn hồ sơ"}
              </p>
              <p className="text-xs text-muted-foreground">
                {isFinding
                  ? "Hiển thị công khai để ghép đôi"
                  : "Chỉ mình bạn thấy hồ sơ này"}
              </p>
            </div>
          </div>

          <span
            className={cn(
              "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors",
              isFinding ? "bg-success1" : "bg-border"
            )}
          >
            <span
              className={cn(
                "inline-block size-4.5 rounded-full bg-card transition-transform",
                isFinding ? "translate-x-5.5" : "translate-x-1"
              )}
            />
          </span>
        </button>

        {/* Mức độ hoàn thiện hồ sơ */}
        <ProfileCompletionPercent completionPercent={completionPercent} />

        <RoommateProfilePreviewCard control={control} />

        <SectionCard title="Lưu hồ sơ">
          <div className="space-y-4">
            <div className="flex items-start gap-2.5 rounded-xl bg-secondary/50 p-3 text-xs leading-5 text-accent-foreground">
              <Info className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>
                Hệ thống sẽ dùng thông tin lối sống và ngân sách
                để gợi ý những roommate hợp vibe nhất với bạn.
              </span>
            </div>

            {errors.root && (
              <div className="rounded-xl bg-error px-4 py-3 text-sm font-medium text-error-foreground">
                {errors.root.message}
              </div>
            )}

            <div className="flex flex-col gap-2.5 pt-1">
              <Button
                type="submit"
                disabled={isBusy || (isEditMode && !isDirty)}
                className="h-12 w-full rounded-xl text-base font-bold"
              >
                {isPending && <Loader2 className="size-4 animate-spin" />}
                {isPending
                  ? "Đang lưu hồ sơ..."
                  : "Lưu hồ sơ"
                }
              </Button>

              {isEditMode && isDirty && onReset && (
                <Button
                  type="button"
                  variant="outline"
                  disabled={isBusy}
                  onClick={onReset}
                  className="h-10 w-full rounded-xl font-semibold"
                >
                  <RotateCcw className="size-4" />
                  Hoàn tác thay đổi
                </Button>
              )}

              {isEditMode && onRequestDelete && (
                <Button
                  type="button"
                  variant="destructive"
                  disabled={isBusy}
                  onClick={onRequestDelete}
                  className="mt-1 h-10 w-full rounded-xl font-semibold"
                >
                  <Trash2 className="size-4" />
                  {isDeleting ? "Đang xóa hồ sơ..." : "Xóa hồ sơ roommate"}
                </Button>
              )}
            </div>

            {isEditMode && updatedAtLabel && (
              <p className="border-t border-border-soft pt-3 text-center text-xs text-muted-foreground">
                Cập nhật lần cuối: {updatedAtLabel}
              </p>
            )}
          </div>
        </SectionCard>
      </div>
    </form>
  );
}
