import { POST_STATUS_OPTIONS } from "./MyPostsFilter";
import { ImageWithFallback } from "@/components/shared/ImageWithFallback";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  MyPost,
  RoomApprovalStatus,
  RoomStatus,
} from "@/features/rooms/rooms.types";
import { cn } from "cn";
import dayjs from "dayjs";
import { MapPin, MoreVertical } from "lucide-react";
import Link from "next/link";

interface MyPostCardProps {
  data: MyPost;
}

export const POST_STATUS_COLORS: Record<RoomStatus, string> = {
  PENDING: "text-primary bg-secondary",
  ACTIVE: "text-success-foreground bg-success",
  HIDDEN: "text-accent-foreground bg-muted",
  REJECTED: "text-destructive-foreground bg-destructive",
};

export const APPROVAL_STATUS_META: Record<
  RoomApprovalStatus,
  { label: string; className: string }
> = {
  PENDING: {
    label: "Chờ duyệt",
    className: "text-primary bg-secondary",
  },
  APPROVED: {
    label: "Đã duyệt",
    className: "text-success-foreground bg-success",
  },
  REJECTED: {
    label: "Từ chối",
    className: "text-destructive-foreground bg-destructive",
  },
};

export const getPostStatusLabel = (status: RoomStatus) =>
  POST_STATUS_OPTIONS.find((option) => option.value === status)?.label;

export const getPostStatusBadge = (status: RoomStatus) => {
  const label = getPostStatusLabel(status);

  return (
    <Badge
      className={cn(
        POST_STATUS_COLORS[status],
        "font-bold"
      )}
    >
      {label ?? "Không xác định"}
    </Badge>
  );
};

export const getApprovalStatusLabel = (approvalStatus: RoomApprovalStatus) =>
  APPROVAL_STATUS_META[approvalStatus]?.label ?? "Không xác định";

export const getApprovalStatusBadge = (approvalStatus: RoomApprovalStatus) => {
  const meta = APPROVAL_STATUS_META[approvalStatus];

  return (
    <Badge
      className={cn(
        meta?.className ?? "bg-muted text-foreground",
        "font-bold"
      )}
    >
      {meta?.label ?? "Không xác định"}
    </Badge>
  );
};

export const getRentedStatusBadge = (isRented: boolean) => (
  <Badge
    className={cn(
      "font-bold",
      isRented
        ? "bg-accent text-primary"
        : "border border-border-soft bg-card text-accent-foreground"
    )}
  >
    {isRented ? "Đã thuê" : "Còn trống"}
  </Badge>
);

export default function MyPostCard({
  data,
}: MyPostCardProps) {

  const handleMore = () => {

  };

  return (
    <Card
      className="overflow-hidden transition hover:ring-2 rounded-md p-0"
    >
      <CardContent className="relative p-0">
        <div className="absolute top-2 left-2 flex flex-wrap gap-1">
          {getPostStatusBadge(data.status)}
          {getRentedStatusBadge(Boolean(data.isRented))}
        </div>

        <Button
          variant="secondary"
          size="icon"
          onClick={handleMore}
          className="absolute top-2 right-2 bg-card"
        >
          <MoreVertical className="size-5" />
        </Button>

        <ImageWithFallback
          src={data.cover || ""}
          alt={data.title}
          className="h-40 object-cover w-full"
        />
        <div className="py-4 px-4.5 text-xs">
          <p className="text-muted-foreground">
            Ngày đăng: {dayjs(data.createdAt).format("DD/MM/YYYY")}
          </p>

          <h3 className="mt-1 line-clamp-2 text-base font-semibold min-h-12">
            {data.title}
          </h3>

          <p className="mt-2 tracking-tight text-xs text-foreground">
            Mã tin: #{data.publicId}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <strong className="text-success1 text-sm">
              {Number(data.price).toLocaleString("vi-VN")}đ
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

          <div className="-mx-2 mt-5 flex gap-1">
            <Link href={`/my-posts/${data.publicId}`} className="flex-1">
              <Button
                variant="secondary"
                className="h-auto w-full p-3 rounded-md"
              >
                Chỉnh sửa
              </Button>
            </Link>
            <Link href={`/my-posts/${data.publicId}/edit`} className="flex-1">
              <Button
                variant="secondary"
                className="h-auto w-full p-3 rounded-md"
              >
                Xem tin
              </Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
