"use client"

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { updateQueryParams } from "@/lib/utils";
import SearchBar from "@/components/shared/SearchBar";
import RoomsFilter from "@/features/rooms/components/RoomsFilter";
import RoomsList from "@/features/rooms/components/RoomsList";
import { Room } from "@/features/rooms/rooms.types";
import { Filter, ListSortDescending, MapPin } from "lucide-react";

const rooms: Room[] = [
  { id: "1", title: "Phòng sáng, thoáng gần trung tâm", district: "Bình Thạnh", city: "TP.HCM", area: 25, price: 3500000, cover: "https://picsum.photos/200/300", createdAt: "2026-11-14T09:32:04", landlordName: "Phương", landlordAvatarUrl: "https://picsum.photos/100", saved: false, },
  { id: "2", title: "Phòng tiện nghi cho sinh viên", district: "Thủ Đức", city: "TP.HCM", area: 22, price: 2800000, cover: "https://picsum.photos/200/300", createdAt: "2026-11-14T09:32:04", landlordName: "Lan", saved: true, },
  { id: "3", title: "Studio riêng tư, nhiều ánh sáng", district: "Phú Nhuận", city: "TP.HCM", area: 30, price: 4500000, cover: "https://picsum.photos/200/300", createdAt: "2026-11-14T09:32:04", landlordName: "Hùng", saved: false, },
  { id: "4", title: "Phòng chia sẻ không gian sinh hoạt", district: "Gò Vấp", city: "TP.HCM", area: 20, price: 2400000, cover: "https://picsum.photos/200/300", createdAt: "2026-11-14T09:32:04", landlordName: "Mai", saved: false, },
  { id: "5", title: "Phòng trọ có gác sạch sẽ", district: "Thủ Đức", city: "TP.HCM", area: 20, price: 2400000, cover: "https://picsum.photos/200/300", createdAt: "2026-11-14T09:32:04", landlordName: "Thanh", saved: false, },
];

const ORDER_OPTIONS = [
  { label: "Phù hợp nhất", value: "phu-hop", },
  { label: "Tin mới nhất", value: "moi-nhat", },
  { label: "Giá thấp trước", value: "gia-thap", },
  { label: "Giá cao trước", value: "gia-cao", },
];

export default function RoomsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const data = rooms;
  const total = data.length;

  const rawPage = Number(searchParams.get("page"));
  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;
  const searchQuery = searchParams.get("q") || "";
  const type = searchParams.get("type");
  const city = searchParams.get("city");
  const district = searchParams.get("district") || "";
  const fromPrice = Number(searchParams.get("fromPrice"));
  const toPrice = Number(searchParams.get("toPrice"));
  const fromArea = Number(searchParams.get("fromArea"));
  const toArea = Number(searchParams.get("toArea"));
  const orderBy = searchParams.get("orderBy") || "phu-hop";

  const handleOpenFilter = () => {

  };

  const handleOrderChange = (value: string | null) => {
    const newQuery = updateQueryParams(searchParams, {
      orderBy: value ? value : "",
      page: 1,
    });
    router.push(`?${newQuery}`);
  }

  const fetchProducts = async () => {

  };

  useEffect(() => {
    fetchProducts();
  }, [page, searchQuery, type, city, district, fromPrice, toPrice, fromArea, toArea, orderBy]);

  return (
    <>
      <div className="landing-container py-4 sm:py-6">
        <div className="flex gap-1 sm:gap-3">
          <SearchBar
            placeholder="Tìm kiếm phòng.."
            className="flex-1"
          />
          <Button
            variant="outline"
            className="rounded-full gap-2 sm:gap-3 h-auto px-3 sm:px-6 font-bold"
            onClick={handleOpenFilter}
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
              Tìm thấy <span className="text-primary">{total}</span> kết quả phù hợp
            </h1>

            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center gap-3 p-3 border rounded-md ">
                <ListSortDescending className="size-4 sm:size-5" />
                <Select value={orderBy} onValueChange={(value: string) => handleOrderChange(value)}>
                  <SelectTrigger className="border-none p-0">
                    <SelectValue placeholder="Phù hợp nhất" />
                  </SelectTrigger>
                  <SelectContent>
                    {ORDER_OPTIONS.map((option) => (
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

          <RoomsList data={data} />
        </div>
      </div>

      <SiteFooter />
    </>
  );
}