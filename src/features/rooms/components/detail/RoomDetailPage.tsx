"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import dayjs from "dayjs";
import {
  AlertCircle,
  ArrowRight,
  Check,
  Compass,
  Heart,
  RefreshCw,
  Settings2,
  Share2,
  Shield,
} from "lucide-react";
import BackButton from "@/components/shared/BackButton";
import SectionCard from "@/components/shared/SectionCard";
import { Button } from "@/components/ui/button";
import { ApiError } from "@/lib/api/api-error";
import {
  cn,
  extractApiErrorMessage,
  formatFullAddress,
  formatPrice,
} from "@/lib/utils";
import { useAuthStore } from "@/stores/auth.store";
import { useRoom, useRooms } from "../../hooks/useRooms";
import { useToggleSaveRoom } from "../../hooks/useSavedRooms";
import { useRecordRoomView } from "../../hooks/useViewHistory";
import RoomCard from "../listing/RoomCard";
import RoomAmenities from "./RoomAmenities";
import RoomContactCard from "./RoomContactCard";
import RoomGallery from "./RoomGallery";
import RoomInformation from "./RoomInformation";
import RoomLocation from "./RoomLocation";
import RoomDetailPageSkeleton from "./RoomDetailPageSkeleton";

const SIMILAR_PRICE_DELTA = 1_000_000;

export default function RoomDetailPage() {
  const router = useRouter();
  const { publicId } = useParams<{ publicId: string }>();
  const { user, isAuthenticated } = useAuthStore();

  const {
    data: room,
    isLoading,
    isError,
    error,
    refetch,
  } = useRoom(publicId);

  const numericPrice = room ? Number(room.price) : NaN;
  const hasValidPrice = Number.isFinite(numericPrice);
  const similarMinPrice = hasValidPrice
    ? Math.max(0, numericPrice - SIMILAR_PRICE_DELTA)
    : undefined;
  const similarMaxPrice = hasValidPrice
    ? numericPrice + SIMILAR_PRICE_DELTA
    : undefined;

  const { data: relatedRoomsData } = useRooms(
    {
      city: room?.city,
      district: room?.district || undefined,
      minPrice: similarMinPrice,
      maxPrice: similarMaxPrice,
      limit: 5,
    },
    { enabled: Boolean(room?.city) },
  );

  const similarRooms = useMemo(() => {
    const items = relatedRoomsData?.data;
    if (!room || !items) return [];
    return items
      .filter((item) => item.id !== room.id && item.publicId !== room.publicId)
      .slice(0, 4);
  }, [relatedRoomsData, room]);

  const [copiedKey, setCopiedKey] = useState<"url" | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const recordedRoomIdRef = useRef<string | null>(null);

  const { mutate: toggleSaveRoom, isPending: isTogglingSave } =
    useToggleSaveRoom();
  const { mutate: recordRoomView } = useRecordRoomView();

  useEffect(() => {
    if (!isAuthenticated || !room?.id) return;
    if (recordedRoomIdRef.current === room.id) return;
    recordedRoomIdRef.current = room.id;
    recordRoomView(room.id);
  }, [isAuthenticated, room?.id, recordRoomView]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const copyToClipboard = async (text: string, key: "url") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Fallback: ignore if clipboard access is blocked
    }
  };

  const handleShare = () => {
    if (typeof window === "undefined") return;
    void copyToClipboard(window.location.href, "url");
  };

  const redirectToLoginRequired = () => {
    const target = `/rooms/${publicId}`;
    router.push(`/login-required?redirect=${encodeURIComponent(target)}`);
  };

  const handleToggleSave = () => {
    if (!isAuthenticated) {
      redirectToLoginRequired();
      return;
    }
    if (!room || isTogglingSave) return;

    toggleSaveRoom({ roomId: room.id, isSaved: Boolean(room.isSaved) });
  };

  if (isLoading) {
    return (
      <RoomDetailPageSkeleton />
    );
  }

  const isNotFound =
    !room &&
    (!isError || (error instanceof ApiError && error.status === 404));

  if (isError && !isNotFound) {
    return (
      <div className="mb-10 space-y-5">
        <BackButton />
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-destructive/40 bg-destructive/5 px-6 py-16 text-center">
          <AlertCircle className="mb-3 size-10 text-destructive" />
          <p className="text-base font-bold text-foreground">
            Không thể tải thông tin phòng #{publicId}
          </p>
          <p className="mt-1 max-w-md text-sm text-accent-foreground">
            {extractApiErrorMessage(
              error,
              "Đã xảy ra lỗi khi tải thông tin tin đăng. Vui lòng thử lại.",
            )}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <Button variant="outline" className="gap-2" onClick={() => refetch()}>
              <RefreshCw className="size-4" />
              Thử lại
            </Button>
            <Button asChild>
              <Link href="/rooms">Về danh sách phòng</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="mb-10 space-y-5">
        <BackButton />
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border-soft bg-card px-6 py-16 text-center">
          <Compass className="mb-3 size-10 text-muted-foreground" />
          <p className="text-lg font-bold text-foreground">
            Không tìm thấy phòng #{publicId}
          </p>
          <p className="mt-1 max-w-md text-sm text-accent-foreground">
            Tin đăng có thể đã bị ẩn, đã xóa hoặc chưa được hiển thị công khai
            trên hệ thống.
          </p>
          <Button asChild className="mt-5 gap-2 rounded-xl px-5 font-semibold">
            <Link href="/rooms">
              Khám phá các phòng khác
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const isSaved = Boolean(room.isSaved);
  const isOwner = Boolean(
    isAuthenticated && user?.id && room.landlordId && user.id === room.landlordId,
  );
  const isAdmin = Boolean(isAuthenticated && user?.role === "ADMIN");
  const fullAddress = formatFullAddress({
    address: room.address,
    ward: room.ward,
    district: room.district,
    city: room.city,
  });

  const similarSearchParams = new URLSearchParams({ city: room.city });
  if (room.district) similarSearchParams.set("district", room.district);
  if (similarMinPrice !== undefined) {
    similarSearchParams.set("minPrice", String(similarMinPrice));
  }
  if (similarMaxPrice !== undefined) {
    similarSearchParams.set("maxPrice", String(similarMaxPrice));
  }

  return (
    <div className="pb-12 space-y-5">
      {/* Main Content */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-3">
        {/* Left Column */}
        <div className="space-y-4 lg:col-span-2">
          {/* Header */}
          <div className="space-y-1">
            <h1 className="line-clamp-2 sm:line-clamp-1 text-xl leading-snug font-extrabold tracking-tight sm:text-2xl">
              {room.title}
            </h1>
            <div className="flex flex-col gap-1.5 text-xs text-accent-foreground sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4">
              <span>{fullAddress || "Chưa cập nhật địa chỉ"}</span>
              <span>{dayjs(room.createdAt).format("HH:mm, DD/MM/YYYY")}</span>
            </div>
          </div>

          {/* Gallery */}
          <RoomGallery data={room.images} title={room.title} />

          <div className="pl-3 mb-6 flex flex-wrap items-center justify-between gap-3">
            {/* Price - Area - Max occupants */}
            <div className="flex flex-wrap items-center gap-x-2 sm:gap-x-3 gap-y-1">
              <div className="flex items-baseline gap-1">
                <span className="text-xl font-extrabold text-success1">
                  {formatPrice(room.price)}đ
                </span>
                <span className="text-xs font-medium text-muted-foreground">
                  /tháng
                </span>
              </div>
              <span className="text-border">•</span>
              <span className="text-sm font-bold">
                {room.area} m²
              </span>
              <span className="text-border">•</span>
              <span className="text-sm font-medium text-accent-foreground">
                {room.maxOccupants} người
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {isOwner && (
                <Button
                  asChild
                  variant="secondary"
                  size="sm"
                  className="h-9 gap-1.5 rounded-xl px-3.5 font-semibold"
                >
                  <Link href={`/my-posts/${room.publicId}`}>
                    <Settings2 className="size-4" />
                    Quản lý tin
                  </Link>
                </Button>
              )}

              {isAdmin && (
                <Button
                  asChild
                  variant="secondary"
                  size="sm"
                  className="h-9 gap-1.5 rounded-xl px-3.5 font-semibold"
                >
                  <Link href={`/admin/rooms/${room.publicId}`}>
                    <Shield className="size-4" />
                    Xem ở trang quản trị
                  </Link>
                </Button>
              )}

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleShare}
                className="h-9 gap-1.5 rounded-xl px-3.5 font-semibold"
              >
                {copiedKey === "url" ? (
                  <>
                    <Check className="size-4 text-success1" />
                    Đã sao chép
                  </>
                ) : (
                  <>
                    <Share2 className="size-4" />
                    Chia sẻ
                  </>
                )}
              </Button>

              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={isTogglingSave}
                onClick={handleToggleSave}
                className={cn(
                  "h-9 gap-1.5 rounded-xl px-3.5 font-semibold",
                  isSaved &&
                  "border-destructive/40 bg-destructive/5 text-destructive hover:bg-destructive/10 hover:text-destructive",
                )}
              >
                <Heart
                  className={cn(
                    "size-4",
                    isSaved && "fill-destructive text-destructive",
                  )}
                />
                {isSaved ? "Đã lưu" : "Lưu tin"}
              </Button>
            </div>
          </div>

          {/* Specifications */}
          <RoomInformation data={room} />

          {/* Description */}
          <SectionCard title="Mô tả chi tiết">
            {room.description?.trim() ? (
              <p className="whitespace-pre-line text-sm leading-7 text-accent-foreground">
                {room.description}
              </p>
            ) : (
              <p className="text-sm italic text-muted-foreground">
                Chủ phòng chưa cung cấp mô tả chi tiết cho tin đăng này.
              </p>
            )}
          </SectionCard>

          {/* Amenities */}
          <SectionCard title="Tiện nghi">
            <RoomAmenities data={room.amenities} />
          </SectionCard>

          {/* Location */}
          <RoomLocation
            address={room.address}
            ward={room.ward}
            district={room.district}
            city={room.city}
            latitude={room.latitude}
            longitude={room.longitude}
          />
        </div>

        {/* Right Column (Sticky Contact & Summary Card) */}
        <div className="space-y-4 lg:sticky lg:top-24">
          <RoomContactCard
            room={room}
            isOwner={isOwner}
            isSaved={isSaved}
            isSaving={isTogglingSave}
            copied={copiedKey === "url"}
            onToggleSave={handleToggleSave}
            onShare={handleShare}
          />
        </div>
      </div>

      {/* Similar Rooms */}
      {similarRooms.length > 0 && (
        <section className="space-y-4 border-t border-border-soft pt-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-extrabold tracking-tight text-foreground sm:text-xl">
              Phòng tương tự cùng khu vực
            </h2>

            <Button
              asChild
              variant="ghost"
              size="sm"
              className="gap-1.5 font-bold text-primary hover:text-primary-dark"
            >
              <Link href={`/rooms?${similarSearchParams.toString()}`}>
                Xem thêm
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {similarRooms.map((item) => (
              <RoomCard key={item.id} data={item} size="md" />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
