
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Combobox from "@/components/shared/Combobox";
import { useRouter, useSearchParams } from "next/navigation";
import { updateQueryParams } from "@/lib/utils";
import { cn } from "cn";

const ROOM_TYPE_OPTIONS = [
  { label: "Tất cả ", value: "", },
  { label: "Phòng trọ", value: "phong-tro", },
  { label: "Nhà nguyên căn", value: "nha-nguyen-can", },
  { label: "Ký túc xá", value: "ky-tuc-xa", },
  { label: "Căn hộ", value: "can-ho", },
];

const PRICE_OPTIONS = [
  { label: "Tất cả", value: "all", from: null, to: null },
  { label: "Dưới 1 triệu", value: "under-1m", from: null, to: 1000000 },
  { label: "1 - 2 triệu", value: "1m-2m", from: 1000000, to: 2000000 },
  { label: "2 - 3 triệu", value: "2m-3m", from: 2000000, to: 3000000 },
  { label: "3 - 5 triệu", value: "3m-5m", from: 3000000, to: 5000000 },
  { label: "Trên 5 triệu", value: "over-5m", from: 5000000, to: null },
];

const AREA_OPTIONS = [
  { label: "Tất cả", value: "all", from: null, to: null },
  { label: "Dưới 20m2", value: "under-20m2", from: null, to: 20 },
  { label: "Từ 20m2 - 30m2", value: "20m2-30m2", from: 20, to: 30 },
  { label: "Từ 30m2 - 50m2", value: "30m2-50m2", from: 30, to: 50 },
  { label: "Từ 50m2 - 70m2", value: "50m2-70m2", from: 50, to: 70 },
  { label: "Từ 70m2 - 90m2", value: "70m2-90m2", from: 70, to: 90 },
  { label: "Trên 90m2", value: "over-90m2", from: 90, to: null },
];

export default function RoomsFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const type = searchParams.get("type") || "";
  const city = searchParams.get("city") || "";
  const district = searchParams.get("district") || "";
  const fromPrice = Number(searchParams.get("fromPrice"));
  const toPrice = Number(searchParams.get("toPrice"));
  const fromArea = Number(searchParams.get("fromArea"));
  const toArea = Number(searchParams.get("toArea"));

  const matchedPriceOption = PRICE_OPTIONS.find((opt) => {
    const optFromStr = opt.from !== null ? opt.from : null;
    const optToStr = opt.to !== null ? opt.to : null;
    return optFromStr === fromPrice && optToStr === toPrice;
  });

  const selectedPriceValue = matchedPriceOption
    ? matchedPriceOption.value : "";

  const matchedAreaOption = AREA_OPTIONS.find((opt) => {
    const optFromStr = opt.from !== null ? opt.from : null;
    const optToStr = opt.to !== null ? opt.to : null;
    return optFromStr === fromArea && optToStr === toArea;
  });

  const selectedAreaValue = matchedAreaOption
    ? matchedAreaOption.value : "";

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
      fromPrice: value !== "all"
        ? selected.from && selected.from
        : "",
      toPrice: value !== "all"
        ? selected.to && selected.to
        : "",
      page: 1,
    });
    router.push(`?${newQuery}`);
  }

  const handleAreaRangeChange = (value: string) => {
    const selected = AREA_OPTIONS.find((opt) => opt.value === value);
    if (!selected) return;

    const newQuery = updateQueryParams(searchParams, {
      fromArea: value !== "all"
        ? selected.from && selected.from
        : "",
      toArea: value !== "all"
        ? selected.to && selected.to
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