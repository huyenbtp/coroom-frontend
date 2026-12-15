"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Combobox from "@/components/shared/Combobox";
import { updateQueryParams } from "@/lib/utils";
import { useAmenities } from "@/features/rooms/hooks/useAmenities";
import {
  RoomApprovalStatus,
  RoomSortBy,
  RoomStatus,
  RoomType,
} from "@/features/rooms/rooms.types";
import type {
  AdminRoomFilterValues,
  AdminRoomQuery,
  AdminUser,
} from "@/features/admin/admin.types";
import {
  useAdminRooms,
  useAdminUsers,
} from "@/features/admin/hooks/useAdminRooms";
import {
  AdminRoomsFilterDialog,
  ROOM_SORT_OPTIONS,
} from "../shared/AdminRoomsFilterDialog";
import { AdminRoomsTable } from "./AdminRoomsTable";
import { POST_STATUS_OPTIONS } from "@/features/rooms/components/listing/MyPostsFilter";
import { getApprovalStatusLabel, getPostStatusLabel } from "@/features/rooms/components/listing/MyPostCard";
import { getRoomTypeLabel } from "@/features/rooms/components/listing/RoomsFilter";

const toNumber = (value: string | null): number | undefined => {
  if (!value) return undefined;
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
};

const toBoolean = (value: string | null): boolean | undefined => {
  if (value === "true") return true;
  if (value === "false") return false;
  return undefined;
};

const toEnum = <T extends string>(
  value: string | null,
  allowed: readonly T[],
): T | undefined =>
  value && (allowed as readonly string[]).includes(value)
    ? (value as T)
    : undefined;

function parseAdminRoomQuery(params: URLSearchParams): AdminRoomQuery {
  const rawAmenities = params.get("amenityIds");
  const amenityIds = rawAmenities
    ? rawAmenities
      .split(",")
      .map((id) => id.trim())
      .filter(Boolean)
    : undefined;

  const rawPage = toNumber(params.get("page"));
  const rawLimit = toNumber(params.get("limit"));

  return {
    q: params.get("q")?.trim() || undefined,
    approvalStatus: toEnum(
      params.get("approvalStatus"),
      Object.values(RoomApprovalStatus),
    ),
    status: toEnum(params.get("status"), Object.values(RoomStatus)),
    landlordId: params.get("landlordId")?.trim() || undefined,
    type: toEnum(params.get("type"), Object.values(RoomType)),
    city: params.get("city")?.trim() || undefined,
    district: params.get("district")?.trim() || undefined,
    minPrice: toNumber(params.get("minPrice")),
    maxPrice: toNumber(params.get("maxPrice")),
    minArea: toNumber(params.get("minArea")),
    maxArea: toNumber(params.get("maxArea")),
    occupants: toNumber(params.get("occupants")),
    allowSmoking: toBoolean(params.get("allowSmoking")),
    allowPets: toBoolean(params.get("allowPets")),
    amenityIds: amenityIds && amenityIds.length > 0 ? amenityIds : undefined,
    sort:
      toEnum(params.get("sort"), Object.values(RoomSortBy)) ??
      RoomSortBy.RELEVANCE,
    page: rawPage && rawPage >= 1 ? Math.floor(rawPage) : 1,
    limit:
      rawLimit && rawLimit >= 1 ? Math.min(Math.floor(rawLimit), 20) : 10,
  };
}

function countRoomDialogFilters(values: AdminRoomFilterValues): number {
  let count = 0;
  if (values.approvalStatus) count++;
  if (values.type) count++;
  if (values.city) count++;
  if (values.district) count++;
  if (values.minPrice !== undefined || values.maxPrice !== undefined) count++;
  if (values.minArea !== undefined || values.maxArea !== undefined) count++;
  if (values.occupants !== undefined) count++;
  if (values.allowSmoking !== undefined) count++;
  if (values.allowPets !== undefined) count++;
  if (values.amenityIds && values.amenityIds.length > 0) count++;
  if (values.sort && values.sort !== RoomSortBy.RELEVANCE) count++;
  return count;
}

export function AdminRoomsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);

  const query = useMemo(
    () => parseAdminRoomQuery(new URLSearchParams(searchParams.toString())),
    [searchParams],
  );

  const [draftKeyword, setDraftKeyword] = useState<string | null>(null);
  const keywordInput = draftKeyword ?? (query.q ?? "");

  // Debounce tìm kiếm từ khóa gửi lên server
  useEffect(() => {
    if (draftKeyword === null) return;
    const trimmed = draftKeyword.trim();
    if (trimmed === (query.q ?? "")) return;

    const timer = setTimeout(() => {
      const next = updateQueryParams(
        new URLSearchParams(searchParams.toString()),
        {
          q: trimmed || null,
          page: 1,
        },
      );
      setDraftKeyword(null);
      router.replace(next ? `?${next}` : "/admin/rooms");
    }, 350);

    return () => clearTimeout(timer);
  }, [draftKeyword, query.q, router, searchParams]);

  // Tìm kiếm và phân trang danh sách chủ trọ từ server cho bộ lọc Người đăng
  const [landlordSearch, setLandlordSearch] = useState("");
  const [debouncedLandlordSearch, setDebouncedLandlordSearch] = useState("");
  const [landlordPage, setLandlordPage] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedLandlordSearch(landlordSearch.trim());
      setLandlordPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [landlordSearch]);

  const {
    data: landlordsPage,
    isLoading: isLoadingLandlords,
    isFetching: isFetchingLandlords,
  } = useAdminUsers({
    role: "LANDLORD",
    q: debouncedLandlordSearch || undefined,
    page: landlordPage,
    limit: 10,
  });

  const landlords = useMemo(
    () => landlordsPage?.data ?? [],
    [landlordsPage?.data],
  );
  const landlordsMeta = landlordsPage?.meta;

  // Lấy danh sách phòng phân trang trực tiếp từ server
  const {
    data,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useAdminRooms(query);

  const rooms = useMemo(() => data?.data ?? [], [data?.data]);
  const total = data?.meta.total ?? 0;

  const [pickedLandlord, setPickedLandlord] = useState<AdminUser | null>(null);

  const selectedLandlord = useMemo(() => {
    if (!query.landlordId) return undefined;
    return (
      landlords.find((u) => u.id === query.landlordId) ??
      (pickedLandlord?.id === query.landlordId ? pickedLandlord : undefined)
    );
  }, [query.landlordId, landlords, pickedLandlord]);

  const { data: amenities = [] } = useAmenities();

  const amenitiesById = useMemo(() => {
    const map: Record<string, string> = {};
    for (const a of amenities) map[a.id] = a.name;
    return map;
  }, [amenities]);

  const dialogFilterValues: AdminRoomFilterValues = useMemo(
    () => ({
      approvalStatus: query.approvalStatus,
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

  const activeDialogFilterCount = useMemo(
    () => countRoomDialogFilters(dialogFilterValues),
    [dialogFilterValues],
  );

  const updateUrl = useCallback(
    (updates: Record<string, string | number | null>) => {
      const next = updateQueryParams(
        new URLSearchParams(searchParams.toString()),
        updates,
      );
      router.push(next ? `?${next}` : "/admin/rooms");
    },
    [router, searchParams],
  );

  const handleStatusChange = (value: string) => {
    updateUrl({
      status: value === "all" ? null : value,
      page: 1,
    });
  };

  const handleLandlordChange = (value: string | null) => {
    setPickedLandlord(
      value ? landlords.find((u) => u.id === value) ?? null : null,
    );
    updateUrl({
      landlordId: value || null,
      page: 1,
    });
  };

  const handleApplyDialogFilters = (next: AdminRoomFilterValues) => {
    updateUrl({
      approvalStatus: next.approvalStatus ?? null,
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
      sort: next.sort && next.sort !== RoomSortBy.RELEVANCE ? next.sort : null,
      page: 1,
    });
  };

  const handleResetAllFilters = () => {
    setDraftKeyword(null);
    setLandlordSearch("");
    setDebouncedLandlordSearch("");
    setLandlordPage(1);
    setPickedLandlord(null);
    router.push("/admin/rooms");
  };

  const activeChips = useMemo(() => {
    const chips: { key: string; label: string; onRemove: () => void }[] = [];

    if (query.q) {
      chips.push({
        key: "q",
        label: `Từ khóa: "${query.q}"`,
        onRemove: () => {
          setDraftKeyword(null);
          updateUrl({ q: null, page: 1 });
        },
      });
    }
    if (query.approvalStatus) {
      chips.push({
        key: "approvalStatus",
        label: `Kiểm duyệt: ${getApprovalStatusLabel(query.approvalStatus)}`,
        onRemove: () => updateUrl({ approvalStatus: null, page: 1 }),
      });
    }
    if (query.status) {
      chips.push({
        key: "status",
        label: `Trạng thái: ${getPostStatusLabel(query.status)}`,
        onRemove: () => updateUrl({ status: null, page: 1 }),
      });
    }
    if (query.landlordId) {
      chips.push({
        key: "landlordId",
        label: `Người đăng: ${selectedLandlord?.fullName || "Chủ trọ"}`,
        onRemove: () => {
          setPickedLandlord(null);
          updateUrl({ landlordId: null, page: 1 });
        },
      });
    }
    if (query.type) {
      chips.push({
        key: "type",
        label: `Loại: ${getRoomTypeLabel(query.type)}`,
        onRemove: () => updateUrl({ type: null, page: 1 }),
      });
    }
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
    if (query.sort && query.sort !== RoomSortBy.RELEVANCE) {
      const sortLabel =
        ROOM_SORT_OPTIONS.find((opt) => opt.value === query.sort)?.label ??
        query.sort;
      chips.push({
        key: "sort",
        label: `Sắp xếp: ${sortLabel}`,
        onRemove: () => updateUrl({ sort: null, page: 1 }),
      });
    }

    return chips;
  }, [query, selectedLandlord, amenitiesById, updateUrl]);

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-[-1px] text-foreground sm:text-[32px]">
            Quản lý tin đăng phòng
          </h1>
        </div>
        {!isLoading && (
          <div className="text-sm font-semibold text-accent-foreground">
            Tổng cộng:{" "}
            <span className="font-extrabold text-primary">{total}</span> tin đăng
          </div>
        )}
      </div>

      {/* Main Card */}
      <div className="rounded-[28px] sm:border border-border-soft bg-card sm:p-6">
        {/* Search & Filter Toolbar */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-[1fr_200px_240px_auto]">
          {/* Từ khóa */}
          <div className="relative flex items-center">
            <Search className="pointer-events-none absolute left-3.5 size-4 text-muted-foreground" />
            <Input
              placeholder="Tìm theo mã tin, tiêu đề, địa chỉ..."
              value={keywordInput}
              onChange={(e) => setDraftKeyword(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  const trimmed = keywordInput.trim();
                  setDraftKeyword(null);
                  updateUrl({ q: trimmed || null, page: 1 });
                }
              }}
              className="h-11 rounded-xl pl-10 pr-9"
            />
            {keywordInput && (
              <button
                type="button"
                aria-label="Xóa từ khóa"
                onClick={() => {
                  setDraftKeyword(null);
                  updateUrl({ q: null, page: 1 });
                }}
                className="absolute right-3 text-muted-foreground hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            )}
          </div>

          {/* Trạng thái */}
          <Select
            value={query.status ?? "all"}
            onValueChange={handleStatusChange}
          >
            <SelectTrigger className="h-11 w-full rounded-full">
              <SelectValue placeholder="Trạng thái" />
            </SelectTrigger>
            <SelectContent>
              {POST_STATUS_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Người đăng (tìm kiếm & phân trang từ server) */}
          <Combobox<AdminUser>
            items={landlords}
            selectedValue={query.landlordId ?? null}
            selectedLabel={
              query.landlordId
                ? selectedLandlord?.fullName || selectedLandlord?.email || "Chủ trọ"
                : undefined
            }
            onChange={handleLandlordChange}
            getLabel={(u) => u.fullName || u.email}
            getValue={(u) => u.id}
            placeholder={
              isLoadingLandlords ? "Đang tải người đăng..." : "Tất cả người đăng"
            }
            searchPlaceholder="Tìm theo tên, email, SĐT..."
            emptyText="Không tìm thấy người đăng."
            searchValue={landlordSearch}
            onSearchChange={setLandlordSearch}
            shouldFilter={false}
            isLoading={isLoadingLandlords || isFetchingLandlords}
            allowNull
            nullLabel="Tất cả người đăng"
            variant="outline"
            classname="h-11 rounded-full px-4.5"
            renderItem={(user, isSelected) => (
              <div className="flex w-full min-w-0 items-center gap-2">
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate font-medium">{user.fullName}</span>
                  <span className="truncate text-xs text-muted-foreground">
                    {user.email}
                  </span>
                </div>
                {isSelected && <Check className="size-4 shrink-0 text-primary" />}
              </div>
            )}
            footer={
              landlordsMeta && landlordsMeta.totalPages > 1 ? (
                <div className="flex items-center justify-between border-t border-border-soft px-2.5 py-2 text-xs text-muted-foreground">
                  <span>
                    Trang {landlordsMeta.page}/{landlordsMeta.totalPages}
                  </span>
                  <div className="flex items-center gap-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      disabled={landlordPage <= 1 || isFetchingLandlords}
                      onClick={() =>
                        setLandlordPage((p) => Math.max(1, p - 1))
                      }
                      aria-label="Trang người đăng trước"
                    >
                      <ChevronLeft className="size-3.5" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      disabled={
                        landlordPage >= landlordsMeta.totalPages ||
                        isFetchingLandlords
                      }
                      onClick={() =>
                        setLandlordPage((p) =>
                          Math.min(landlordsMeta.totalPages, p + 1),
                        )
                      }
                      aria-label="Trang người đăng sau"
                    >
                      <ChevronRight className="size-3.5" />
                    </Button>
                  </div>
                </div>
              ) : undefined
            }
          />

          {/* Bộ lọc phòng (mở dialog) */}
          <Button
            type="button"
            variant={activeDialogFilterCount > 0 ? "default" : "outline"}
            onClick={() => setFilterDialogOpen(true)}
            className="h-11 gap-2 rounded-full px-4.5 font-bold"
          >
            <SlidersHorizontal className="size-4" />
            Bộ lọc
            {activeDialogFilterCount > 0 && (
              <span className="inline-flex size-5 items-center justify-center rounded-full bg-primary-foreground/20 text-xs font-extrabold">
                {activeDialogFilterCount}
              </span>
            )}
          </Button>
        </div>

        {/* Active filter chips */}
        {activeChips.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border-soft pt-3.5">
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
                  className="rounded-full p-0.5 hover:bg-primary/15"
                >
                  <X className="size-3" />
                </button>
              </span>
            ))}
            <button
              type="button"
              onClick={handleResetAllFilters}
              className="ml-1 text-xs font-bold text-accent-foreground underline-offset-2 hover:text-foreground hover:underline"
            >
              Xóa tất cả
            </button>
          </div>
        )}

        {/* Table & Pagination */}
        <div className="mt-5">
          <AdminRoomsTable
            rooms={rooms}
            meta={data?.meta}
            isLoading={isLoading}
            isFetching={isFetching}
            isError={isError}
            errorMessage={error instanceof Error ? error.message : undefined}
            hasActiveFilters={activeChips.length > 0}
            page={query.page}
            limit={query.limit}
            onPageChange={(nextPage) => updateUrl({ page: nextPage })}
            onLimitChange={(nextLimit) =>
              updateUrl({ limit: nextLimit, page: 1 })
            }
            onResetFilters={handleResetAllFilters}
            onRetry={() => refetch()}
          />
        </div>
      </div>

      {/* Room Filter Dialog */}
      <AdminRoomsFilterDialog
        open={filterDialogOpen}
        onOpenChange={setFilterDialogOpen}
        values={dialogFilterValues}
        onApply={handleApplyDialogFilters}
      />
    </div>
  );
}
