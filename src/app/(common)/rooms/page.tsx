"use client"

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { updateQueryParams } from "@/lib/utils";
import SearchBar from "@/components/shared/SearchBar";
import RoomsFilter from "@/features/rooms/components/RoomsFilter";
import RoomsList from "@/features/rooms/components/RoomsList";
import { Filter, ListSortDescending, MapPin } from "lucide-react";
import { useRoomSearch } from "@/features/rooms/hooks/useRoomSearch";

const SORT_OPTIONS = [
  { label: "Phù hợp nhất", value: "relevance", },
  { label: "Tin mới nhất", value: "newest", },
  { label: "Giá thấp trước", value: "price_asc", },
  { label: "Giá cao trước", value: "price_desc", },
];

interface RoomSearchResultsProps {
  onOpenFilter: () => void;
}

function RoomSearchResults({ onOpenFilter }: RoomSearchResultsProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sort = searchParams.get("sort") || "relevance";

  const { data, isLoading, isFetching } = useRoomSearch();
  const rooms = data?.data ?? [];
  const total = data?.meta.total ?? 0;

  const handleOrderChange = (value: string | null) => {
    const newQuery = updateQueryParams(searchParams, {
      sort: value ? value : "",
      page: 1,
    });
    router.replace(`?${newQuery}`);
  }

  return (
    <>
      <div className="flex gap-1 sm:gap-3">
        <SearchBar
          placeholder="Tìm kiếm phòng.."
          className="flex-1"
        />
        <Button
          variant="outline"
          className="rounded-full gap-2 sm:gap-3 h-auto px-3 sm:px-6 font-bold"
          onClick={onOpenFilter}
        >
          <Filter />
          Bộ lọc
        </Button>
      </div>

      <div className="pt-3 sm:pt-5 scroll-fade-x scrollbar-none overflow-x-auto">
        <div className="flex w-max gap-2.5 items-center">
          <RoomsFilter />
        </div>
      </div>

      <div className="pt-5 sm:pt-7">
        <div className="flex flex-wrap gap-2 sm:gap-4 justify-between items-center mb-4.5">
          <h1 className="text-lg font-bold sm:font-extrabold tracking-tight sm:text-2xl">
            {isLoading
              ? "Đang tìm..."
              :
              <>
                Tìm thấy <span className="text-primary">{total}</span> kết quả phù hợp
              </>
            }
          </h1>

          <div className="grid grid-cols-2 gap-2">
            <div className="flex items-center gap-3 p-3 border rounded-md ">
              <ListSortDescending className="size-4 sm:size-5" />
              <Select value={sort} onValueChange={(value: string) => handleOrderChange(value)}>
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
    </>
  );
}

export default function RoomsPage() {
  const handleOpenFilter = () => {
    //TODO: mở filter dialog
  };

  return (
    <>
      <div className="landing-container py-4 sm:py-6">
        <Suspense>
          <RoomSearchResults onOpenFilter={handleOpenFilter} />
        </Suspense>
      </div>

      <SiteFooter />
    </>
  );
}