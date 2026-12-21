"use client";

import { ImageWithFallback } from "@/components/shared/ImageWithFallback";
import { UserAvatar } from "@/components/shared/UserAvatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToggleSaveRoom } from "@/features/rooms/hooks/useSavedRooms";
import { Room } from "@/features/rooms/rooms.types";
import { formatPrice } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth.store";
import { cn } from "cn";
import dayjs from "dayjs";
import { Heart, MapPin } from "lucide-react";
import { useRouter } from "next/navigation";

interface RoomCardProps {
  data: Room;
  size?: "sm" | "md" | "lg";
  onSaveToggled?: (nextSaved: boolean) => void;
}

export default function RoomCard({
  data,
  size = "md",
  onSaveToggled,
}: RoomCardProps) {
  const { isAuthenticated } = useAuthStore();
  const router = useRouter();
  const { mutate: toggleSaveRoom, isPending: isTogglingSave } =
    useToggleSaveRoom();

  const isSaved = Boolean(data.isSaved);

  const handleSave = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();

    if (!isAuthenticated) {
      const target =
        typeof window !== "undefined"
          ? `${window.location.pathname}${window.location.search}`
          : "/rooms";
      router.push(`/login-required?redirect=${encodeURIComponent(target)}`);
      return;
    }

    if (isTogglingSave) return;

    const nextSaved = !isSaved;

    toggleSaveRoom(
      { roomId: data.id, isSaved },
      {
        onSuccess: () => {
          onSaveToggled?.(nextSaved);
        },
      },
    );
  };

  if (size === "sm") return (
    <Card
      onClick={() => router.push(`/rooms/${data.publicId}`)}
      className="overflow-hidden cursor-pointer transition hover:-translate-y-1 hover:shadow-md rounded-md"
    >
      <CardContent className="flex gap-2 sm:gap-4">
        <ImageWithFallback
          src={data.cover || ""}
          alt={data.title}
          className="h-25 w-25 object-cover rounded-md"
        />

        <div className="flex-1 text-xs sm:text-sm">
          <h3 className="line-clamp-2 text-base font-semibold min-h-12">
            {data.title}
          </h3>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <strong className="text-success1 text-sm sm:text-base">
              {formatPrice(data.price)}đ
              <span className="font-medium text-muted-foreground text-xs sm:text-sm">
                /tháng
              </span>
            </strong>
          </div>
          <p className="mt-2 flex items-center gap-1.5 text-muted-foreground">
            <MapPin size={14} /> {data.district}, {data.city}
          </p>
        </div>
      </CardContent>
    </Card>
  );

  if (size === "md") return (
    <Card
      onClick={() => router.push(`/rooms/${data.publicId}`)}
      className="overflow-hidden cursor-pointer transition hover:-translate-y-1 hover:shadow-md rounded-md p-0"
    >
      <CardContent className="relative p-0">
        <Button
          type="button"
          variant="ghost"
          disabled={isTogglingSave}
          onClick={handleSave}
          aria-label={isSaved ? "Bỏ lưu phòng" : "Lưu phòng"}
          className="absolute top-2 right-2 z-10 rounded-full h-10 w-10"
        >
          <Heart
            className={cn(
              "size-7 fill-foreground/80 stroke-background",
              isSaved && "fill-destructive text-destructive"
            )}
          />
        </Button>
        <ImageWithFallback
          src={data.cover || ""}
          alt={data.title}
          className="h-52 object-cover w-full"
        />
        <div className="p-4 text-xs">
          <h3 className="line-clamp-2 text-base font-semibold min-h-12">
            {data.title}
          </h3>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <strong className="text-success1 text-sm">
              {formatPrice(data.price)}đ
              <span className="font-medium text-muted-foreground text-xs">
                /tháng
              </span>
            </strong>
            <span className="text-border">|</span>
            <span className="font-bold">
              {data.area} m²
            </span>
          </div>
          <p className="mt-2 flex items-center gap-1.5 text-muted-foreground">
            <MapPin size={14} /> {data.district}, {data.city}
          </p>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <Card
      onClick={() => router.push(`/rooms/${data.publicId}`)}
      className="overflow-hidden cursor-pointer transition hover:-translate-y-1 hover:shadow-md 
        rounded-md py-0 sm:py-4"
    >
      <CardContent className="px-0 sm:px-4 sm:flex">
        <ImageWithFallback
          src={data.cover || ""}
          alt={data.title}
          className="h-52 object-cover w-full sm:w-60 sm:rounded-md"
        />
        <div className="p-4 flex-1 text-xs sm:px-4 sm:py-3 sm:text-sm sm:flex sm:flex-col">
          <h3 className="line-clamp-2 text-base font-semibold">
            {data.title}
          </h3>

          <div className="mt-2 flex flex-wrap items-center gap-2">
            <strong className="text-success1 text-sm sm:text-base">
              {formatPrice(data.price)}đ
              <span className="font-medium text-muted-foreground text-xs sm:text-sm">
                /tháng
              </span>
            </strong>
            <span className="text-border">|</span>
            <span className="font-bold">
              {data.area} m²
            </span>
          </div>

          <p className="mt-2 flex items-center gap-1.5 text-muted-foreground">
            <MapPin size={14} /> {data.district}, {data.city}
          </p>

          <p className="mt-2 mb-4 line-clamp-2 text-muted-foreground">
            {data.description}
          </p>

          <div className="mt-auto flex flex-wrap gap-2 items-center justify-between">
            <div className="flex items-center gap-2">
              <UserAvatar
                src={data.posterAvatarSnapshot}
                fallback={data.posterNameSnapshot ? data.posterNameSnapshot[0]?.toUpperCase() : "C"}
                classname="size-8 sm:size-10"
              />
              <div className="flex flex-col">
                <span className="text-sm font-semibold">
                  {data.posterNameSnapshot}
                </span>
                <span className="text-muted-foreground">
                  {dayjs(data.createdAt).format("HH:mm, DD/MM/YYYY")}
                </span>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              disabled={isTogglingSave}
              onClick={handleSave}
            >
              <Heart
                className={cn(
                  "size-5",
                  isSaved && "fill-destructive text-destructive"
                )}
              />
              {isSaved ? "Đã lưu" : "Lưu"}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
