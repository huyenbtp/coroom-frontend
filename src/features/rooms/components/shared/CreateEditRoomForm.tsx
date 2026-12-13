"use client";

import { useState } from "react";
import { useWatch, type UseFormReturn } from "react-hook-form";
import {
  BedDouble,
  Building2,
  Check,
  House,
  Info,
  LocateFixed,
  Minus,
  Plus,
  Sparkles,
  Users,
} from "lucide-react";

import SectionCard from "@/components/shared/SectionCard";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { AMENITY_ICONS } from "@/lib/amenity-icon";
import { cn } from "@/lib/utils";

import { RoomType, type Amenity } from "../../rooms.types";
import {
  MAX_AMENITIES_COUNT,
  MAX_MAX_OCCUPANTS,
  MAX_TITLE_LENGTH,
  MIN_MAX_OCCUPANTS,
  type RoomFormValues,
} from "../../schemas/createRoom.schema";

interface CreateEditRoomFormProps {
  mode?: "create" | "edit";
  form: UseFormReturn<RoomFormValues>;
  amenities: Amenity[];
  isLoadingAmenities?: boolean;
  isPending: boolean;
  onSubmit: (values: RoomFormValues) => void;
  onCancel: () => void;
}

const ROOM_TYPE_CARDS = [
  {
    value: RoomType.BOARDING_HOUSE,
    label: "Phòng trọ",
    description: "Phòng lẻ trong dãy trọ hoặc nhà trọ",
    icon: House,
  },
  {
    value: RoomType.APARTMENT,
    label: "Căn hộ",
    description: "Căn hộ chung cư, studio hoặc dịch vụ",
    icon: Building2,
  },
  {
    value: RoomType.DORMITORY,
    label: "Ký túc xá",
    description: "Phòng KTX tư nhân cho nhiều người ở ghép",
    icon: BedDouble,
  },
  {
    value: RoomType.WHOLE_HOUSE,
    label: "Nhà nguyên căn",
    description: "Cho thuê toàn bộ nhà riêng biệt",
    icon: Users,
  },
] as const;

const SUGGESTED_CITIES = [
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

const parseOptionalNumber = (value: string) => {
  if (value === "" || value === null || value === undefined) {
    return undefined;
  }
  return Number(value);
};

export default function CreateEditRoomForm({
  mode = "create",
  form,
  amenities,
  isLoadingAmenities = false,
  isPending,
  onSubmit,
  onCancel,
}: CreateEditRoomFormProps) {
  const [geoStatus, setGeoStatus] = useState<string | null>(null);
  const [isLocating, setIsLocating] = useState(false);

  const isEditMode = mode === "edit";

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = form;

  const selectedType = useWatch({ control, name: "type" });
  const titleValue = useWatch({ control, name: "title" }) ?? "";
  const priceValue = useWatch({ control, name: "price" });
  const maxOccupantsValue = useWatch({ control, name: "maxOccupants" });
  const allowSmoking = useWatch({ control, name: "allowSmoking" }) ?? false;
  const allowPets = useWatch({ control, name: "allowPets" }) ?? false;
  const selectedAmenityIds = useWatch({ control, name: "amenityIds" }) ?? [];

  const handleToggleAmenity = (amenityId: string) => {
    const exists = selectedAmenityIds.includes(amenityId);
    if (!exists && selectedAmenityIds.length >= MAX_AMENITIES_COUNT) {
      return;
    }

    const nextIds = exists
      ? selectedAmenityIds.filter((id) => id !== amenityId)
      : [...selectedAmenityIds, amenityId];

    setValue("amenityIds", nextIds, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const handleAdjustOccupants = (delta: number) => {
    const current =
      typeof maxOccupantsValue === "number" && Number.isFinite(maxOccupantsValue)
        ? maxOccupantsValue
        : MIN_MAX_OCCUPANTS;
    const next = Math.min(
      MAX_MAX_OCCUPANTS,
      Math.max(MIN_MAX_OCCUPANTS, current + delta)
    );
    setValue("maxOccupants", next, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const handleGetCurrentLocation = () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setGeoStatus("Trình duyệt không hỗ trợ định vị.");
      return;
    }

    setIsLocating(true);
    setGeoStatus(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = Number(position.coords.latitude.toFixed(6));
        const lng = Number(position.coords.longitude.toFixed(6));
        setValue("latitude", lat, { shouldValidate: true, shouldDirty: true });
        setValue("longitude", lng, { shouldValidate: true, shouldDirty: true });
        setGeoStatus("Đã cập nhật tọa độ từ vị trí hiện tại.");
        setIsLocating(false);
      },
      () => {
        setGeoStatus("Không thể lấy vị trí. Vui lòng cấp quyền định vị hoặc nhập thủ công.");
        setIsLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const formattedPricePreview =
    typeof priceValue === "number" && Number.isFinite(priceValue) && priceValue >= 0
      ? `${priceValue.toLocaleString("vi-VN")} đ/tháng`
      : null;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="grid grid-cols-1 items-start gap-5 lg:grid-cols-3"
    >
      {/* Cột trái: Nội dung chính */}
      <div className="space-y-5 lg:col-span-2">
        {/* 1. Thông tin cơ bản */}
        <SectionCard title="Thông tin cơ bản">
          <div className="space-y-5">
            {/* Loại hình phòng */}
            <div className="space-y-2">
              <Label className="text-sm font-semibold">
                Loại hình cho thuê <span className="text-destructive">*</span>
              </Label>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ROOM_TYPE_CARDS.map((item) => {
                  const Icon = item.icon;
                  const isSelected = selectedType === item.value;

                  return (
                    <button
                      key={item.value}
                      type="button"
                      disabled={isPending}
                      aria-pressed={isSelected}
                      onClick={() =>
                        setValue("type", item.value, {
                          shouldValidate: true,
                          shouldDirty: true,
                        })
                      }
                      className={cn(
                        "flex items-start gap-3 rounded-xl border p-4 text-left transition-all",
                        isSelected
                          ? "border-primary bg-primary/5 ring-1 ring-primary"
                          : "border-border bg-card hover:border-primary/50"
                      )}
                    >
                      <div
                        className={cn(
                          "flex size-10 shrink-0 items-center justify-center rounded-lg transition-colors",
                          isSelected
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-primary"
                        )}
                      >
                        <Icon className="size-5" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-foreground">
                            {item.label}
                          </span>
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
                        </div>
                        <p className="mt-1 text-xs text-accent-foreground">
                          {item.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {errors.type && (
                <p className="text-sm text-destructive">{errors.type.message}</p>
              )}
            </div>

            {/* Tiêu đề */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="title" className="text-sm font-semibold">
                  Tiêu đề tin đăng <span className="text-destructive">*</span>
                </Label>
                <span
                  className={cn(
                    "text-xs",
                    titleValue.length > MAX_TITLE_LENGTH
                      ? "font-semibold text-destructive"
                      : "text-muted-foreground"
                  )}
                >
                  {titleValue.length}/{MAX_TITLE_LENGTH}
                </span>
              </div>

              <Input
                id="title"
                maxLength={MAX_TITLE_LENGTH}
                placeholder="VD: Phòng trọ ban công thoáng mát, đầy đủ nội thất gần ĐH Quốc Gia"
                aria-invalid={!!errors.title}
                disabled={isPending}
                {...register("title")}
              />

              {errors.title && (
                <p className="text-sm text-destructive">{errors.title.message}</p>
              )}
            </div>

            {/* Giá thuê & Diện tích */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="price" className="text-sm font-semibold">
                  Giá thuê <span className="text-destructive">*</span>
                </Label>

                <div className="relative">
                  <Input
                    id="price"
                    type="number"
                    inputMode="decimal"
                    min={0}
                    step="100000"
                    placeholder="VD: 3500000"
                    className="pr-20"
                    aria-invalid={!!errors.price}
                    disabled={isPending}
                    onWheel={(e) => e.currentTarget.blur()}
                    {...register("price", {
                      setValueAs: parseOptionalNumber,
                    })}
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-semibold text-muted-foreground">
                    đ/tháng
                  </span>
                </div>

                {errors.price ? (
                  <p className="text-sm text-destructive">
                    {errors.price.message}
                  </p>
                ) : (
                  formattedPricePreview && (
                    <p className="text-xs font-medium text-primary">
                      Hiển thị: {formattedPricePreview}
                    </p>
                  )
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="area" className="text-sm font-semibold">
                  Diện tích <span className="text-destructive">*</span>
                </Label>

                <div className="relative">
                  <Input
                    id="area"
                    type="number"
                    inputMode="decimal"
                    min={0}
                    step="0.5"
                    placeholder="VD: 25"
                    className="pr-12"
                    aria-invalid={!!errors.area}
                    disabled={isPending}
                    onWheel={(e) => e.currentTarget.blur()}
                    {...register("area", {
                      setValueAs: parseOptionalNumber,
                    })}
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-semibold text-muted-foreground">
                    m²
                  </span>
                </div>

                {errors.area && (
                  <p className="text-sm text-destructive">
                    {errors.area.message}
                  </p>
                )}
              </div>
            </div>

            {/* Mô tả chi tiết */}
            <div className="space-y-2">
              <Label htmlFor="description" className="text-sm font-semibold">
                Mô tả chi tiết
              </Label>

              <Textarea
                id="description"
                rows={5}
                placeholder="Mô tả chi tiết về tình trạng phòng, nội thất, chi phí điện nước, giờ giấc, khu vực xung quanh..."
                className="min-h-32 border-border bg-input px-4 py-3"
                aria-invalid={!!errors.description}
                disabled={isPending}
                {...register("description")}
              />

              {errors.description && (
                <p className="text-sm text-destructive">
                  {errors.description.message}
                </p>
              )}
            </div>
          </div>
        </SectionCard>

        {/* 2. Địa chỉ & Vị trí */}
        <SectionCard title="Địa chỉ & Vị trí">
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {/* Tỉnh / Thành phố */}
              <div className="space-y-2">
                <Label htmlFor="city" className="text-sm font-semibold">
                  Tỉnh / Thành phố <span className="text-destructive">*</span>
                </Label>

                <Input
                  id="city"
                  list="coroom-city-suggestions"
                  placeholder="VD: TP. Hồ Chí Minh"
                  aria-invalid={!!errors.city}
                  disabled={isPending}
                  {...register("city")}
                />
                <datalist id="coroom-city-suggestions">
                  {SUGGESTED_CITIES.map((city) => (
                    <option key={city} value={city} />
                  ))}
                </datalist>

                {errors.city && (
                  <p className="text-sm text-destructive">
                    {errors.city.message}
                  </p>
                )}
              </div>

              {/* Quận / Huyện */}
              <div className="space-y-2">
                <Label htmlFor="district" className="text-sm font-semibold">
                  Quận / Huyện
                </Label>

                <Input
                  id="district"
                  placeholder="VD: Thủ Đức"
                  aria-invalid={!!errors.district}
                  disabled={isPending}
                  {...register("district")}
                />

                {errors.district && (
                  <p className="text-sm text-destructive">
                    {errors.district.message}
                  </p>
                )}
              </div>

              {/* Phường / Xã */}
              <div className="space-y-2">
                <Label htmlFor="ward" className="text-sm font-semibold">
                  Phường / Xã
                </Label>

                <Input
                  id="ward"
                  placeholder="VD: Linh Trung"
                  aria-invalid={!!errors.ward}
                  disabled={isPending}
                  {...register("ward")}
                />

                {errors.ward && (
                  <p className="text-sm text-destructive">
                    {errors.ward.message}
                  </p>
                )}
              </div>
            </div>

            {/* Địa chỉ cụ thể */}
            <div className="space-y-2">
              <Label htmlFor="address" className="text-sm font-semibold">
                Địa chỉ cụ thể <span className="text-destructive">*</span>
              </Label>

              <Input
                id="address"
                placeholder="Số nhà, tên đường, ngõ/hẻm..."
                aria-invalid={!!errors.address}
                disabled={isPending}
                {...register("address")}
              />

              {errors.address && (
                <p className="text-sm text-destructive">
                  {errors.address.message}
                </p>
              )}
            </div>

            {/* Tọa độ bản đồ (tùy chọn) */}
            <div className="space-y-3 rounded-xl border border-border-soft bg-muted/40 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold">
                    Tọa độ trên bản đồ{" "}
                    <span className="text-xs font-normal text-muted-foreground">
                      (Không bắt buộc)
                    </span>
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Giúp người thuê dễ dàng tìm kiếm phòng theo vị trí thực tế.
                  </p>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={isPending || isLocating}
                  onClick={handleGetCurrentLocation}
                  className="h-9 px-3"
                >
                  <LocateFixed className="size-4" />
                  {isLocating ? "Đang định vị..." : "Lấy vị trí hiện tại"}
                </Button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="latitude" className="text-xs font-semibold">
                    Vĩ độ (Latitude)
                  </Label>
                  <Input
                    id="latitude"
                    type="number"
                    inputMode="decimal"
                    step="any"
                    placeholder="VD: 10.8700"
                    className="bg-card"
                    aria-invalid={!!errors.latitude}
                    disabled={isPending}
                    onWheel={(e) => e.currentTarget.blur()}
                    {...register("latitude", {
                      setValueAs: parseOptionalNumber,
                    })}
                  />
                  {errors.latitude && (
                    <p className="text-xs text-destructive">
                      {errors.latitude.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="longitude" className="text-xs font-semibold">
                    Kinh độ (Longitude)
                  </Label>
                  <Input
                    id="longitude"
                    type="number"
                    inputMode="decimal"
                    step="any"
                    placeholder="VD: 106.8031"
                    className="bg-card"
                    aria-invalid={!!errors.longitude}
                    disabled={isPending}
                    onWheel={(e) => e.currentTarget.blur()}
                    {...register("longitude", {
                      setValueAs: parseOptionalNumber,
                    })}
                  />
                  {errors.longitude && (
                    <p className="text-xs text-destructive">
                      {errors.longitude.message}
                    </p>
                  )}
                </div>
              </div>

              {geoStatus && (
                <p className="text-xs text-accent-foreground">{geoStatus}</p>
              )}
            </div>
          </div>
        </SectionCard>

        {/* 3. Tiện nghi */}
        <SectionCard title="Tiện nghi phòng">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
              <span>Chọn các tiện nghi có sẵn tại phòng</span>
              <span className="font-semibold text-foreground">
                Đã chọn {selectedAmenityIds.length}/{MAX_AMENITIES_COUNT}
              </span>
            </div>

            {isLoadingAmenities ? (
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-12 animate-pulse rounded-lg bg-input"
                  />
                ))}
              </div>
            ) : amenities.length === 0 ? (
              <p className="rounded-lg bg-input px-4 py-6 text-center text-sm text-muted-foreground">
                Hiện chưa có danh mục tiện nghi nào.
              </p>
            ) : (
              <div className="grid gap-2.5 sm:grid-cols-3">
                {amenities.map((item) => {
                  const Icon = AMENITY_ICONS[item.icon] ?? Sparkles;
                  const isSelected = selectedAmenityIds.includes(item.id);
                  const isMaxReached =
                    selectedAmenityIds.length >= MAX_AMENITIES_COUNT &&
                    !isSelected;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={isPending || isMaxReached}
                      aria-pressed={isSelected}
                      onClick={() => handleToggleAmenity(item.id)}
                      className={cn(
                        "flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left transition-all",
                        isSelected
                          ? "border-primary bg-primary/5 ring-1 ring-primary"
                          : "border-transparent bg-input hover:border-primary/40",
                        isMaxReached && "cursor-not-allowed opacity-50"
                      )}
                    >
                      <div
                        className={cn(
                          "flex size-7 shrink-0 items-center justify-center rounded-lg transition-colors",
                          isSelected
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-primary"
                        )}
                      >
                        <Icon className="size-4" />
                      </div>

                      <span className="min-w-0 flex-1 truncate text-xs font-semibold">
                        {item.name}
                      </span>

                      {isSelected && (
                        <Check className="size-4 shrink-0 text-primary" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {errors.amenityIds && (
              <p className="text-sm text-destructive">
                {errors.amenityIds.message}
              </p>
            )}
          </div>
        </SectionCard>
      </div>

      {/* Cột phải: Quy định & Thao tác đăng/lưu tin */}
      <div className="space-y-5 lg:sticky lg:top-24">
        <SectionCard title="Quy định & Sức chứa">
          <div className="space-y-5">
            {/* Số người tối đa */}
            <div className="space-y-2">
              <Label htmlFor="maxOccupants" className="text-sm font-semibold">
                Số người ở tối đa
              </Label>

              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="size-12 shrink-0"
                  disabled={
                    isPending ||
                    (typeof maxOccupantsValue === "number" &&
                      maxOccupantsValue <= MIN_MAX_OCCUPANTS)
                  }
                  onClick={() => handleAdjustOccupants(-1)}
                  aria-label="Giảm số người tối đa"
                >
                  <Minus className="size-4" />
                </Button>

                <Input
                  id="maxOccupants"
                  type="number"
                  inputMode="numeric"
                  min={MIN_MAX_OCCUPANTS}
                  max={MAX_MAX_OCCUPANTS}
                  step={1}
                  placeholder="1"
                  className="text-center font-semibold"
                  aria-invalid={!!errors.maxOccupants}
                  disabled={isPending}
                  onWheel={(e) => e.currentTarget.blur()}
                  {...register("maxOccupants", {
                    setValueAs: parseOptionalNumber,
                  })}
                />

                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="size-12 shrink-0"
                  disabled={
                    isPending ||
                    (typeof maxOccupantsValue === "number" &&
                      maxOccupantsValue >= MAX_MAX_OCCUPANTS)
                  }
                  onClick={() => handleAdjustOccupants(1)}
                  aria-label="Tăng số người tối đa"
                >
                  <Plus className="size-4" />
                </Button>
              </div>

              <p className="text-xs text-muted-foreground">
                Từ {MIN_MAX_OCCUPANTS} đến {MAX_MAX_OCCUPANTS} người (mặc định là 1 người).
              </p>

              {errors.maxOccupants && (
                <p className="text-sm text-destructive">
                  {errors.maxOccupants.message}
                </p>
              )}
            </div>

            {/* Nội quy */}
            <div className="space-y-3 pt-1">
              <Label className="text-sm font-semibold">Nội quy phòng</Label>

              <label
                htmlFor="allowSmoking"
                className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-border-soft bg-input/60 px-3.5 py-3 transition-colors hover:border-primary/40"
              >
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold">Cho phép hút thuốc</p>
                  <p className="text-xs text-muted-foreground">
                    Người thuê được phép hút thuốc
                  </p>
                </div>
                <Checkbox
                  id="allowSmoking"
                  checked={allowSmoking}
                  disabled={isPending}
                  onCheckedChange={(checked) =>
                    setValue("allowSmoking", checked === true, {
                      shouldDirty: true,
                    })
                  }
                />
              </label>

              <label
                htmlFor="allowPets"
                className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-border-soft bg-input/60 px-3.5 py-3 transition-colors hover:border-primary/40"
              >
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold">Cho phép nuôi thú cưng</p>
                  <p className="text-xs text-muted-foreground">
                    Người thuê được phép nuôi thú cưng
                  </p>
                </div>
                <Checkbox
                  id="allowPets"
                  checked={allowPets}
                  disabled={isPending}
                  onCheckedChange={(checked) =>
                    setValue("allowPets", checked === true, {
                      shouldDirty: true,
                    })
                  }
                />
              </label>
            </div>
          </div>
        </SectionCard>

        {/* Card xác nhận đăng / lưu tin */}
        <SectionCard title={isEditMode ? "Lưu thay đổi" : "Xuất bản tin đăng"}>
          <>
            <div className="flex items-start gap-2.5 rounded-lg bg-secondary/50 p-3 text-xs leading-5 text-accent-foreground">
              <Info className="mt-0.5 size-4 shrink-0 text-primary" />
              {isEditMode ? (
                <span>
                  Vui lòng kiểm tra kỹ các thông tin đã chỉnh sửa trước khi bấm{" "}
                  <strong className="font-semibold text-foreground">
                    Lưu thay đổi
                  </strong>
                  , tin đăng sẽ chuyển về trạng thái{" "}
                  <strong className="font-semibold text-foreground">
                    Chờ duyệt
                  </strong>{" "}
                  để quản trị viên kiểm duyệt lại trước khi hiển thị công khai.
                </span>
              ) : (
                <span>
                  Vui lòng kiểm tra kỹ các thông tin trước khi bấm{" "}
                  <strong className="font-semibold text-foreground">
                    Lưu thay đổi.{" "}
                  </strong>
                  Sau khi gửi, tin đăng sẽ được quản trị viên kiểm duyệt trước khi hiển thị công khai.
                </span>
              )}
            </div>

            {errors.root && (
              <div className="mt-4 rounded-lg bg-error px-4 py-3 text-sm font-medium text-error-foreground">
                {errors.root.message}
              </div>
            )}

            <div className="mt-4 flex flex-col gap-2.5 pt-1">
              <Button
                type="submit"
                disabled={isPending}
                className="h-12 w-full text-base font-bold"
              >
                {isEditMode
                  ? isPending
                    ? "Đang lưu thay đổi..."
                    : "Lưu thay đổi"
                  : isPending
                    ? "Đang đăng tin..."
                    : "Đăng tin ngay"}
              </Button>

              <Button
                type="button"
                variant="outline"
                disabled={isPending}
                onClick={onCancel}
                className="h-11 w-full font-semibold"
              >
                Hủy bỏ
              </Button>
            </div>
          </>
        </SectionCard>
      </div>
    </form>
  );
}