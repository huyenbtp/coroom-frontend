"use client"

import { Suspense, useCallback, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Filter, ListSortDescending, MapPin, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { updateQueryParams } from "@/lib/utils";
import SearchBar from "@/components/shared/SearchBar";
import RoomsFilter from "@/features/rooms/components/listing/RoomsFilter";
import RoomsList from "@/features/rooms/components/listing/RoomsList";
import {
  RoomsFilterDialog,
  countRoomFilterValues,
} from "@/features/rooms/components/shared/RoomsFilterDialog";
import { useAmenities } from "@/features/rooms/hooks/useAmenities";
import {
  parseRoomQuery,
  useRoomSearch,
} from "@/features/rooms/hooks/useRoomSearch";
import type { RoomFilterValues } from "@/features/rooms/rooms.types";

const SORT_OPTIONS = [
  { label: "Phù hợp nhất", value: "relevance", },
  { label: "Tin mới nhất", value: "newest", },
  { label: "Giá thấp trước", value: "price_asc", },
  { label: "Giá cao trước", value: "price_desc", },
];

function RoomSearchResults() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);

  const query = useMemo(
    () => parseRoomQuery(new URLSearchParams(searchParams.toString())),
    [searchParams],
  );
  const sort = searchParams.get("sort") || "relevance";

  const { data, isLoading, isFetching } = useRoomSearch();
  const { data: amenities = [] } = useAmenities();
  const rooms = data?.data ?? [];
  const total = data?.meta.total ?? 0;

  const amenitiesById = useMemo(() => {
    const map: Record<string, string> = {};
    for (const a of amenities) map[a.id] = a.name;
    return map;
  }, [amenities]);

  const dialogFilterValues: RoomFilterValues = useMemo(
    () => ({
      type: query.type,
      city: query.city,
      district: query.district,
      minPrice: query.minPrice,
      maxPrice: query.maxPrice,
      minArea: query.minArea,
      maxArea: query.maxArea,
      occupants: query.occupants,
      allowSmoking: query.allowSmoking,
      allowPets: query.allowPets,
      amenityIds: query.amenityIds,
      sort: query.sort,
    }),
    [query],
  );

  const activeFilterCount = useMemo(
    () => countRoomFilterValues(dialogFilterValues),
    [dialogFilterValues],
  );

  const updateUrl = useCallback(
    (updates: Record<string, string | number | null>) => {
      const next = updateQueryParams(
        new URLSearchParams(searchParams.toString()),
        updates,
      );
      router.push(next ? `?${next}` : "/rooms");
    },
    [router, searchParams],
  );

  const handleOrderChange = (value: string | null) => {
    const newQuery = updateQueryParams(
      new URLSearchParams(searchParams.toString()),
      {
        sort: value ? value : "",
        page: 1,
      },
    );
    router.replace(newQuery ? `?${newQuery}` : "/rooms");
  };

  const handleApplyDialogFilters = (next: RoomFilterValues) => {
    updateUrl({
      type: next.type ?? null,
      city: next.city ?? null,
      district: next.district ?? null,
      minPrice: next.minPrice !== undefined ? next.minPrice : null,
      maxPrice: next.maxPrice !== undefined ? next.maxPrice : null,
      minArea: next.minArea !== undefined ? next.minArea : null,
      maxArea: next.maxArea !== undefined ? next.maxArea : null,
      occupants: next.occupants !== undefined ? next.occupants : null,
      allowSmoking:
        next.allowSmoking !== undefined ? String(next.allowSmoking) : null,
      allowPets: next.allowPets !== undefined ? String(next.allowPets) : null,
      amenityIds:
        next.amenityIds && next.amenityIds.length > 0
          ? next.amenityIds.join(",")
          : null,
      page: 1,
    });
  };

  const handleResetFilters = () => {
    updateUrl({
      type: null,
      city: null,
      district: null,
      minPrice: null,
      maxPrice: null,
      minArea: null,
      maxArea: null,
      occupants: null,
      allowSmoking: null,
      allowPets: null,
      amenityIds: null,
      page: 1,
    });
  };

  const activeChips = useMemo(() => {
    const chips: { key: string; label: string; onRemove: () => void }[] = [];

    if (query.city) {
      chips.push({
        key: "city",
        label: `Tỉnh/TP: ${query.city}`,
        onRemove: () => updateUrl({ city: null, page: 1 }),
      });
    }
    if (query.district) {
      chips.push({
        key: "district",
        label: `Quận/Huyện: ${query.district}`,
        onRemove: () => updateUrl({ district: null, page: 1 }),
      });
    }
    if (query.minPrice !== undefined || query.maxPrice !== undefined) {
      const priceText =
        query.minPrice !== undefined && query.maxPrice !== undefined
          ? `${query.minPrice.toLocaleString("vi-VN")}đ - ${query.maxPrice.toLocaleString("vi-VN")}đ`
          : query.minPrice !== undefined
            ? `Từ ${query.minPrice.toLocaleString("vi-VN")}đ`
            : `Đến ${query.maxPrice?.toLocaleString("vi-VN")}đ`;
      chips.push({
        key: "price",
        label: `Giá: ${priceText}`,
        onRemove: () => updateUrl({ minPrice: null, maxPrice: null, page: 1 }),
      });
    }
    if (query.minArea !== undefined || query.maxArea !== undefined) {
      const areaText =
        query.minArea !== undefined && query.maxArea !== undefined
          ? `${query.minArea} - ${query.maxArea} m²`
          : query.minArea !== undefined
            ? `Từ ${query.minArea} m²`
            : `Đến ${query.maxArea} m²`;
      chips.push({
        key: "area",
        label: `Diện tích: ${areaText}`,
        onRemove: () => updateUrl({ minArea: null, maxArea: null, page: 1 }),
      });
    }
    if (query.occupants !== undefined) {
      chips.push({
        key: "occupants",
        label: `Sức chứa: ≥ ${query.occupants} người`,
        onRemove: () => updateUrl({ occupants: null, page: 1 }),
      });
    }
    if (query.allowSmoking !== undefined) {
      chips.push({
        key: "allowSmoking",
        label: query.allowSmoking ? "Cho phép hút thuốc" : "Không hút thuốc",
        onRemove: () => updateUrl({ allowSmoking: null, page: 1 }),
      });
    }
    if (query.allowPets !== undefined) {
      chips.push({
        key: "allowPets",
        label: query.allowPets ? "Cho phép thú cưng" : "Không thú cưng",
        onRemove: () => updateUrl({ allowPets: null, page: 1 }),
      });
    }
    if (query.amenityIds && query.amenityIds.length > 0) {
      const names = query.amenityIds
        .map((id) => amenitiesById[id])
        .filter(Boolean);
      chips.push({
        key: "amenityIds",
        label:
          names.length > 0
            ? `Tiện nghi: ${names.join(", ")}`
            : `Tiện nghi (${query.amenityIds.length})`,
        onRemove: () => updateUrl({ amenityIds: null, page: 1 }),
      });
    }

    return chips;
  }, [query, amenitiesById, updateUrl]);

  return (
    <>
      <div className="flex gap-1 sm:gap-3">
        <SearchBar placeholder="Tìm kiếm phòng.." className="flex-1" />
        <Button
          type="button"
          variant={activeFilterCount > 0 ? "default" : "outline"}
          className="rounded-full gap-2 sm:gap-3 h-auto px-3 sm:px-6 font-bold"
          onClick={() => setFilterDialogOpen(true)}
        >
          <Filter />
          Bộ lọc
          {activeFilterCount > 0 && (
            <span className="inline-flex size-5 items-center justify-center rounded-full bg-primary-foreground/20 text-xs font-extrabold">
              {activeFilterCount}
            </span>
          )}
        </Button>
      </div>

      <div className="scroll-fade-x scrollbar-none overflow-x-auto pt-3 sm:pt-5">
        <div className="flex w-max items-center gap-2.5">
          <RoomsFilter />
        </div>
      </div>

      {activeChips.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {activeChips.map((chip) => (
            <span
              key={chip.key}
              className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary"
            >
              {chip.label}
              <button
                type="button"
                onClick={chip.onRemove}
                aria-label={`Bỏ lọc ${chip.label}`}
                className="cursor-pointer rounded-full p-0.5 hover:bg-primary/15"
              >
                <X className="size-3" />
              </button>
            </span>
          ))}
          <button
            type="button"
            onClick={handleResetFilters}
            className="ml-1 cursor-pointer text-xs font-bold text-accent-foreground underline-offset-2 hover:text-foreground hover:underline"
          >
            Xóa bộ lọc
          </button>
        </div>
      )}

      <div className="pt-5 sm:pt-7">
        <div className="mb-4.5 flex flex-wrap items-center justify-between gap-2 sm:gap-4">
          <h1 className="text-lg font-bold tracking-tight sm:text-2xl sm:font-extrabold">
            {isLoading ? (
              "Đang tìm..."
            ) : (
              <>
                Tìm thấy <span className="text-primary">{total}</span> kết quả
                phù hợp
              </>
            )}
          </h1>

          <div className="grid grid-cols-2 gap-2">
            <div className="flex items-center gap-3 rounded-md border p-3">
              <ListSortDescending className="size-4 sm:size-5" />
              <Select
                value={sort}
                onValueChange={(value: string) => handleOrderChange(value)}
              >
                <SelectTrigger className="border-none p-0">
                  <SelectValue placeholder="Phù hợp nhất" />
                </SelectTrigger>
                <SelectContent>
                  {SORT_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              variant="outline"
              className="h-auto font-semibold"
            >
              <MapPin className="size-4 sm:size-5" />
              Xem trên bản đồ
            </Button>
          </div>
        </div>

        <div className={isFetching ? "opacity-60 transition-opacity" : ""}>
          <RoomsList data={rooms} />
        </div>
      </div>

      <RoomsFilterDialog
        open={filterDialogOpen}
        onOpenChange={setFilterDialogOpen}
        values={dialogFilterValues}
        onApply={handleApplyDialogFilters}
        showApprovalStatus={false}
        showSort={false}
      />
    </>
  );
}

export default function RoomsPage() {
  return (
    <Suspense>
      <RoomSearchResults />
    </Suspense>
  );
}
