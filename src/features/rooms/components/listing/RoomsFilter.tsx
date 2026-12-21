
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Combobox from "@/components/shared/Combobox";
import { useRouter, useSearchParams } from "next/navigation";
import { updateQueryParams } from "@/lib/utils";
import { cn } from "cn";
import { RoomType } from "../../rooms.types";

const ROOM_TYPE_OPTIONS = [
  { label: "Tất cả ", value: "", },
  { label: "Phòng trọ", value: "BOARDING_HOUSE", },
  { label: "Nhà nguyên căn", value: "WHOLE_HOUSE", },
  { label: "Ký túc xá", value: "DORMITORY", },
  { label: "Căn hộ", value: "APARTMENT", },
];

export const getRoomTypeLabel = (type: RoomType) => ROOM_TYPE_OPTIONS.find(
  (option) => option.value === type
)?.label;

const PRICE_OPTIONS = [
  { label: "Tất cả", value: "all", min: null, max: null },
  { label: "Dưới 1 triệu", value: "under-1m", min: null, max: 1000000 },
  { label: "1 - 2 triệu", value: "1m-2m", min: 1000000, max: 2000000 },
  { label: "2 - 3 triệu", value: "2m-3m", min: 2000000, max: 3000000 },
  { label: "3 - 5 triệu", value: "3m-5m", min: 3000000, max: 5000000 },
  { label: "Trên 5 triệu", value: "over-5m", min: 5000000, max: null },
];

const AREA_OPTIONS = [
  { label: "Tất cả", value: "all", min: null, max: null },
  { label: "Dưới 20m2", value: "under-20m2", min: null, max: 20 },
  { label: "Từ 20m2 - 30m2", value: "20m2-30m2", min: 20, max: 30 },
  { label: "Từ 30m2 - 50m2", value: "30m2-50m2", min: 30, max: 50 },
  { label: "Từ 50m2 - 70m2", value: "50m2-70m2", min: 50, max: 70 },
  { label: "Từ 70m2 - 90m2", value: "70m2-90m2", min: 70, max: 90 },
  { label: "Trên 90m2", value: "over-90m2", min: 90, max: null },
];

export default function RoomsFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const type = searchParams.get("type") || "";
  const city = searchParams.get("city") || "";
  const district = searchParams.get("district") || "";
  const parseOptionalNum = (raw: string | null) => {
    if (raw === null || raw.trim() === "") return null;
    const n = Number(raw);
    return Number.isFinite(n) ? n : null;
  };

  const minPrice = parseOptionalNum(searchParams.get("minPrice"));
  const maxPrice = parseOptionalNum(searchParams.get("maxPrice"));
  const minArea = parseOptionalNum(searchParams.get("minArea"));
  const maxArea = parseOptionalNum(searchParams.get("maxArea"));

  const matchedPriceOption =
    minPrice !== null || maxPrice !== null
      ? PRICE_OPTIONS.find(
          (opt) => opt.min === minPrice && opt.max === maxPrice,
        )
      : undefined;

  const selectedPriceValue = matchedPriceOption
    ? matchedPriceOption.value : "";

  const matchedAreaOption =
    minArea !== null || maxArea !== null
      ? AREA_OPTIONS.find((opt) => opt.min === minArea && opt.max === maxArea)
      : undefined;

  const selectedAreaValue = matchedAreaOption
    ? matchedAreaOption.value
    : "";

  const handleTypeChange = (value: string | null) => {
    const newQuery = updateQueryParams(searchParams, {
      type: value ? value : "",
      page: 1,
    });
    router.push(`?${newQuery}`);
  }

  const handleCityChange = (value: string | "all") => {
    const newQuery = updateQueryParams(searchParams, {
      city: value !== "all" ? value : "",
      page: 1,
    });
    router.push(`?${newQuery}`);
  }

  const handleDistrictChange = (value: string | "all") => {
    const newQuery = updateQueryParams(searchParams, {
      district: value !== "all" ? value : "",
      page: 1,
    });
    router.push(`?${newQuery}`);
  }

  const handlePriceRangeChange = (value: string) => {
    const selected = PRICE_OPTIONS.find((opt) => opt.value === value);
    if (!selected) return;

    const newQuery = updateQueryParams(searchParams, {
      minPrice: value !== "all"
        ? selected.min && selected.min
        : "",
      maxPrice: value !== "all"
        ? selected.max && selected.max
        : "",
      page: 1,
    });
    router.push(`?${newQuery}`);
  }

  const handleAreaRangeChange = (value: string) => {
    const selected = AREA_OPTIONS.find((opt) => opt.value === value);
    if (!selected) return;

    const newQuery = updateQueryParams(searchParams, {
      minArea: value !== "all"
        ? selected.min && selected.min
        : "",
      maxArea: value !== "all"
        ? selected.max && selected.max
        : "",
      page: 1,
    });
    router.push(`?${newQuery}`);
  }

  return (
    <>
      {ROOM_TYPE_OPTIONS.map((item) => (
        <span
          key={item.value}
          className={cn(
            "cursor-pointer py-1 px-2 sm:py-2 sm:px-4 rounded-full text-sm font-semibold border transition-all",
            type === item.value ? "text-primary bg-primary/5 border-primary" : "bg-card border-border-soft"
          )}
          onClick={() => handleTypeChange(item.value)}
        >
          {item.label}
        </span>
      ))}

      <span className="border-l border-border-soft h-6.5 w-1" />

      <Select value={selectedPriceValue} onValueChange={(value: string) => handlePriceRangeChange(value)}>
        <SelectTrigger className="rounded-full ">
          <SelectValue placeholder="Mức giá" />
        </SelectTrigger>
        <SelectContent>
          {PRICE_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={selectedAreaValue} onValueChange={(value: string) => handleAreaRangeChange(value)}>
        <SelectTrigger className="rounded-full">
          <SelectValue placeholder="Diện tích" />
        </SelectTrigger>
        <SelectContent>
          {AREA_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </>
  );
}