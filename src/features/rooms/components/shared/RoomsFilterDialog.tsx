"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { AMENITY_ICONS } from "@/lib/amenity-icon";
import { useAmenities } from "@/features/rooms/hooks/useAmenities";
import {
  RoomApprovalStatus,
  RoomSortBy,
  RoomType,
  type RoomFilterValues,
} from "@/features/rooms/rooms.types";

export const ROOM_APPROVAL_OPTIONS: {
  label: string;
  value: RoomApprovalStatus;
}[] = [
  { label: "Chờ duyệt", value: RoomApprovalStatus.PENDING },
  { label: "Đã duyệt", value: RoomApprovalStatus.APPROVED },
  { label: "Từ chối", value: RoomApprovalStatus.REJECTED },
];

export const ROOM_TYPE_OPTIONS: { label: string; value: RoomType }[] = [
  { label: "Phòng trọ", value: RoomType.BOARDING_HOUSE },
  { label: "Căn hộ", value: RoomType.APARTMENT },
  { label: "Ký túc xá", value: RoomType.DORMITORY },
  { label: "Nhà nguyên căn", value: RoomType.WHOLE_HOUSE },
];

export const ROOM_SORT_OPTIONS: { label: string; value: RoomSortBy }[] = [
  { label: "Cập nhật gần nhất", value: RoomSortBy.RELEVANCE },
  { label: "Mới đăng nhất", value: RoomSortBy.NEWEST },
  { label: "Đăng sớm nhất", value: RoomSortBy.OLDEST },
  { label: "Giá thấp đến cao", value: RoomSortBy.PRICE_ASC },
  { label: "Giá cao đến thấp", value: RoomSortBy.PRICE_DESC },
];

const PRICE_PRESETS: { label: string; min?: number; max?: number }[] = [
  { label: "Dưới 2 triệu", min: undefined, max: 2_000_000 },
  { label: "2 - 4 triệu", min: 2_000_000, max: 4_000_000 },
  { label: "4 - 7 triệu", min: 4_000_000, max: 7_000_000 },
  { label: "Trên 7 triệu", min: 7_000_000, max: undefined },
];

const AREA_PRESETS: { label: string; min?: number; max?: number }[] = [
  { label: "Dưới 20 m²", min: undefined, max: 20 },
  { label: "20 - 30 m²", min: 20, max: 30 },
  { label: "30 - 50 m²", min: 30, max: 50 },
  { label: "Trên 50 m²", min: 50, max: undefined },
];

type BooleanFilterChoice = "any" | "true" | "false";

function boolToChoice(val?: boolean): BooleanFilterChoice {
  if (val === true) return "true";
  if (val === false) return "false";
  return "any";
}

function choiceToBool(val: BooleanFilterChoice): boolean | undefined {
  if (val === "true") return true;
  if (val === "false") return false;
  return undefined;
}

function parseOptionalNumber(raw: string): number | undefined {
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  const n = Number(trimmed);
  return Number.isFinite(n) && n >= 0 ? n : undefined;
}

export function countRoomFilterValues(
  values: RoomFilterValues,
  options?: {
    includeApprovalStatus?: boolean;
    includeSort?: boolean;
  },
): number {
  let count = 0;
  if (options?.includeApprovalStatus && values.approvalStatus) count++;
  if (values.type) count++;
  if (values.city) count++;
  if (values.district) count++;
  if (values.minPrice !== undefined || values.maxPrice !== undefined) count++;
  if (values.minArea !== undefined || values.maxArea !== undefined) count++;
  if (values.occupants !== undefined) count++;
  if (values.allowSmoking !== undefined) count++;
  if (values.allowPets !== undefined) count++;
  if (values.amenityIds && values.amenityIds.length > 0) count++;
  if (
    options?.includeSort &&
    values.sort &&
    values.sort !== RoomSortBy.RELEVANCE
  ) {
    count++;
  }
  return count;
}

export interface RoomsFilterDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  values: RoomFilterValues;
  onApply: (next: RoomFilterValues) => void;
  /** Hiển thị bộ lọc trạng thái duyệt (dành cho trang quản trị). */
  showApprovalStatus?: boolean;
  /** Hiển thị lựa chọn sắp xếp bên trong dialog. */
  showSort?: boolean;
  /** Tiêu đề dialog. */
  title?: string;
}

export function RoomsFilterDialog({
  open,
  onOpenChange,
  values,
  onApply,
  showApprovalStatus = false,
  showSort = true,
  title = "Bộ lọc",
}: RoomsFilterDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {open && (
        <RoomsFilterDialogContent
          values={values}
          onApply={onApply}
          onClose={() => onOpenChange(false)}
          showApprovalStatus={showApprovalStatus}
          showSort={showSort}
          title={title}
        />
      )}
    </Dialog>
  );
}

function RoomsFilterDialogContent({
  values,
  onApply,
  onClose,
  showApprovalStatus,
  showSort,
  title,
}: {
  values: RoomFilterValues;
  onApply: (next: RoomFilterValues) => void;
  onClose: () => void;
  showApprovalStatus: boolean;
  showSort: boolean;
  title: string;
}) {
  const { data: amenities = [] } = useAmenities();

  const [type, setType] = useState<RoomType | undefined>(values.type);
  const [approvalStatus, setApprovalStatus] = useState<
    RoomApprovalStatus | undefined
  >(values.approvalStatus);
  const [city, setCity] = useState(values.city ?? "");
  const [district, setDistrict] = useState(values.district ?? "");
  const [minPrice, setMinPrice] = useState(
    values.minPrice !== undefined ? String(values.minPrice) : "",
  );
  const [maxPrice, setMaxPrice] = useState(
    values.maxPrice !== undefined ? String(values.maxPrice) : "",
  );
  const [minArea, setMinArea] = useState(
    values.minArea !== undefined ? String(values.minArea) : "",
  );
  const [maxArea, setMaxArea] = useState(
    values.maxArea !== undefined ? String(values.maxArea) : "",
  );
  const [occupants, setOccupants] = useState(
    values.occupants !== undefined ? String(values.occupants) : "",
  );
  const [allowSmoking, setAllowSmoking] = useState<BooleanFilterChoice>(
    boolToChoice(values.allowSmoking),
  );
  const [allowPets, setAllowPets] = useState<BooleanFilterChoice>(
    boolToChoice(values.allowPets),
  );
  const [amenityIds, setAmenityIds] = useState<string[]>(
    values.amenityIds ?? [],
  );
  const [sort, setSort] = useState<RoomSortBy>(
    values.sort ?? RoomSortBy.RELEVANCE,
  );
  const [error, setError] = useState<string | null>(null);

  const toggleAmenity = (id: string) => {
    setAmenityIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleReset = () => {
    setType(undefined);
    setApprovalStatus(undefined);
    setCity("");
    setDistrict("");
    setMinPrice("");
    setMaxPrice("");
    setMinArea("");
    setMaxArea("");
    setOccupants("");
    setAllowSmoking("any");
    setAllowPets("any");
    setAmenityIds([]);
    setSort(RoomSortBy.RELEVANCE);
    setError(null);
  };

  const handleApply = () => {
    const parsedMinPrice = parseOptionalNumber(minPrice);
    const parsedMaxPrice = parseOptionalNumber(maxPrice);
    const parsedMinArea = parseOptionalNumber(minArea);
    const parsedMaxArea = parseOptionalNumber(maxArea);
    const parsedOccupants = parseOptionalNumber(occupants);

    if (
      parsedMinPrice !== undefined &&
      parsedMaxPrice !== undefined &&
      parsedMinPrice > parsedMaxPrice
    ) {
      setError("Giá tối thiểu không được lớn hơn giá tối đa.");
      return;
    }

    if (
      parsedMinArea !== undefined &&
      parsedMaxArea !== undefined &&
      parsedMinArea > parsedMaxArea
    ) {
      setError("Diện tích tối thiểu không được lớn hơn diện tích tối đa.");
      return;
    }

    if (parsedOccupants !== undefined && parsedOccupants < 1) {
      setError("Số người ở tối thiểu phải từ 1 trở lên.");
      return;
    }

    setError(null);
    onApply({
      type,
      approvalStatus: showApprovalStatus ? approvalStatus : undefined,
      city: city.trim() || undefined,
      district: district.trim() || undefined,
      minPrice: parsedMinPrice,
      maxPrice: parsedMaxPrice,
      minArea: parsedMinArea,
      maxArea: parsedMaxArea,
      occupants:
        parsedOccupants !== undefined ? Math.floor(parsedOccupants) : undefined,
      allowSmoking: choiceToBool(allowSmoking),
      allowPets: choiceToBool(allowPets),
      amenityIds: amenityIds.length > 0 ? amenityIds : undefined,
      sort: showSort ? sort : values.sort,
    });
    onClose();
  };

  return (
    <DialogContent className="flex max-h-[88vh] flex-col gap-0 overflow-hidden p-0 sm:max-w-2xl">
      <DialogHeader className="border-b border-border-soft px-6 py-4">
        <DialogTitle className="text-xl font-extrabold">{title}</DialogTitle>
      </DialogHeader>

      <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5 sm:space-y-8">
        {error && (
          <div className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-2.5 text-sm font-medium text-destructive">
            {error}
          </div>
        )}

        {/* Trạng thái duyệt (chỉ dành cho admin) */}
        {showApprovalStatus && (
          <div className="space-y-2">
            <Label className="text-sm font-bold text-foreground">
              Trạng thái duyệt
            </Label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setApprovalStatus(undefined)}
                className={cn(
                  "cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors",
                  !approvalStatus
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border-soft bg-card text-foreground hover:bg-muted",
                )}
              >
                Tất cả
              </button>
              {ROOM_APPROVAL_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() =>
                    setApprovalStatus(
                      approvalStatus === opt.value ? undefined : opt.value,
                    )
                  }
                  className={cn(
                    "cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors",
                    approvalStatus === opt.value
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border-soft bg-card text-foreground hover:bg-muted",
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Loại phòng */}
        <div className="space-y-2">
          <Label className="text-sm font-bold text-foreground">
            Loại phòng
          </Label>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setType(undefined)}
              className={cn(
                "cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors",
                !type
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border-soft bg-card text-foreground hover:bg-muted",
              )}
            >
              Tất cả
            </button>
            {ROOM_TYPE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() =>
                  setType(type === opt.value ? undefined : opt.value)
                }
                className={cn(
                  "cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors",
                  type === opt.value
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border-soft bg-card text-foreground hover:bg-muted",
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Khu vực */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="filter-city" className="text-sm font-bold">
              Tỉnh / Thành phố
            </Label>
            <Input
              id="filter-city"
              placeholder="VD: Hồ Chí Minh, Hà Nội..."
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="filter-district" className="text-sm font-bold">
              Quận / Huyện
            </Label>
            <Input
              id="filter-district"
              placeholder="VD: Bình Thạnh, Cầu Giấy..."
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
            />
          </div>
        </div>

        {/* Khoảng giá */}
        <div className="space-y-2">
          <Label className="text-sm font-bold">Khoảng giá (VNĐ/tháng)</Label>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              type="number"
              min={0}
              step={100000}
              placeholder="Giá tối thiểu"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
            />
            <Input
              type="number"
              min={0}
              step={100000}
              placeholder="Giá tối đa"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {PRICE_PRESETS.map((preset) => {
              const isActive =
                (preset.min === undefined
                  ? minPrice === ""
                  : minPrice === String(preset.min)) &&
                (preset.max === undefined
                  ? maxPrice === ""
                  : maxPrice === String(preset.max));
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setMinPrice(
                      preset.min !== undefined ? String(preset.min) : "",
                    );
                    setMaxPrice(
                      preset.max !== undefined ? String(preset.max) : "",
                    );
                  }}
                  className={cn(
                    "cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors",
                    isActive
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border-soft bg-muted/40 text-accent-foreground hover:bg-muted",
                  )}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Diện tích */}
        <div className="space-y-2">
          <Label className="text-sm font-bold">Diện tích (m²)</Label>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              type="number"
              min={0}
              placeholder="Diện tích tối thiểu"
              value={minArea}
              onChange={(e) => setMinArea(e.target.value)}
            />
            <Input
              type="number"
              min={0}
              placeholder="Diện tích tối đa"
              value={maxArea}
              onChange={(e) => setMaxArea(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {AREA_PRESETS.map((preset) => {
              const isActive =
                (preset.min === undefined
                  ? minArea === ""
                  : minArea === String(preset.min)) &&
                (preset.max === undefined
                  ? maxArea === ""
                  : maxArea === String(preset.max));
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setMinArea(
                      preset.min !== undefined ? String(preset.min) : "",
                    );
                    setMaxArea(
                      preset.max !== undefined ? String(preset.max) : "",
                    );
                  }}
                  className={cn(
                    "cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors",
                    isActive
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border-soft bg-muted/40 text-accent-foreground hover:bg-muted",
                  )}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Số người ở & Sắp xếp */}
        <div
          className={cn(
            "grid grid-cols-1 gap-4",
            showSort && "sm:grid-cols-2",
          )}
        >
          <div className="space-y-2">
            <Label htmlFor="filter-occupants" className="text-sm font-bold">
              Sức chứa tối thiểu (người)
            </Label>
            <Input
              id="filter-occupants"
              type="number"
              min={1}
              placeholder="VD: 2"
              value={occupants}
              onChange={(e) => setOccupants(e.target.value)}
            />
          </div>

          {showSort && (
            <div className="space-y-2">
              <Label className="text-sm font-bold">Sắp xếp theo</Label>
              <Select
                value={sort}
                onValueChange={(val) => setSort(val as RoomSortBy)}
              >
                <SelectTrigger className="h-12 w-full">
                  <SelectValue placeholder="Chọn kiểu sắp xếp" />
                </SelectTrigger>
                <SelectContent>
                  {ROOM_SORT_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
        </div>

        {/* Quy định phòng */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label className="text-sm font-bold">Hút thuốc</Label>
            <Select
              value={allowSmoking}
              onValueChange={(val) =>
                setAllowSmoking(val as BooleanFilterChoice)
              }
            >
              <SelectTrigger className="h-12 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Tất cả</SelectItem>
                <SelectItem value="true">Cho phép hút thuốc</SelectItem>
                <SelectItem value="false">Không hút thuốc</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-bold">Thú cưng</Label>
            <Select
              value={allowPets}
              onValueChange={(val) => setAllowPets(val as BooleanFilterChoice)}
            >
              <SelectTrigger className="h-12 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Tất cả</SelectItem>
                <SelectItem value="true">Cho phép thú cưng</SelectItem>
                <SelectItem value="false">Không thú cưng</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Tiện nghi */}
        {amenities.length > 0 && (
          <div className="space-y-2">
            <Label className="text-sm font-bold">
              Tiện nghi ({amenityIds.length} đã chọn)
            </Label>
            <div className="flex flex-wrap gap-2">
              {amenities.map((amenity) => {
                const isSelected = amenityIds.includes(amenity.id);
                const Icon = amenity.icon
                  ? AMENITY_ICONS[amenity.icon]
                  : undefined;
                return (
                  <button
                    key={amenity.id}
                    type="button"
                    onClick={() => toggleAmenity(amenity.id)}
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                      isSelected
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border-soft bg-card text-foreground hover:bg-muted",
                    )}
                  >
                    {Icon && <Icon className="size-3.5" />}
                    {amenity.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <DialogFooter className="mx-0 mb-0 flex items-center justify-between gap-2 border-t border-border-soft bg-muted/40 px-6 py-4 sm:justify-between">
        <Button
          type="button"
          variant="ghost"
          onClick={handleReset}
          className="gap-1.5 text-accent-foreground"
        >
          <RotateCcw className="size-4" />
          Đặt lại
        </Button>
        <div className="flex items-center gap-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Hủy
          </Button>
          <Button type="button" onClick={handleApply}>
            Áp dụng bộ lọc
          </Button>
        </div>
      </DialogFooter>
    </DialogContent>
  );
}
