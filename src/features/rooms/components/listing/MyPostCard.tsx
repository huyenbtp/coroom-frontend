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
import { useUpdateRoomStatus } from "@/features/rooms/hooks/useRoomMutations";
import { cn } from "cn";
import dayjs from "dayjs";
import { MapPin, MoreVertical } from "lucide-react";
import { useRouter } from "next/navigation";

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
  const router = useRouter();
  const { mutate: updateRoomStatus, isPending: isUpdatingStatus } =
    useUpdateRoomStatus();

  const handleMore = () => {
    router.push(`my-posts/${data.id}`);
  };

  const handleViewDetail = () => {
    router.push(`my-posts/${data.id}`);
  };

  const handleEdit = () => {
    router.push(`my-posts/${data.id}/edit`);
  };

  return (
    <Card
      className="overflow-hidden transition hover:-translate-y-1 hover:shadow-md rounded-md p-0"
    >
      <CardContent className="relative p-0">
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
        <div className="p-4 text-xs">
          <div className="flex flex-wrap justify-between items-center gap-1.5">
            <div className="flex flex-wrap items-center gap-1.5">
              {getPostStatusBadge(data.status)}
              {getRentedStatusBadge(Boolean(data.isRented))}
            </div>

            <p className="flex items-center gap-1.5 text-muted-foreground">
              Ngày đăng: {dayjs(data.createdAt).format("DD/MM/YYYY")}
            </p>
          </div>

          <h3 className="mt-2 line-clamp-2 text-base font-semibold min-h-12">
            {data.title}
          </h3>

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

          <div className="flex mt-3.5 py-2.5 border-y">
            <div className="flex-1 text-center">
              <div className="font-bold text-sm">
                {data.numberOfViews ?? "0"}
              </div>
              <div className="font-semibold text-muted-foreground">
                Xem
              </div>
            </div>
            <div className="flex-1 text-center">
              <div className="font-bold text-sm">
                {data.numberOfSaves ?? "0"}
              </div>
              <div className="font-semibold text-muted-foreground">
                Lưu
              </div>
            </div>
            <div className="flex-1 text-center">
              <div className="font-bold text-sm">
                {data.numberOfContacts ?? "0"}
              </div>
              <div className="font-semibold text-muted-foreground">
                Liên hệ
              </div>
            </div>
          </div>

          <div className="mt-3.5 flex gap-2">
            <Button
              variant="secondary"
              className="h-auto flex-1 p-3 rounded-md"
              onClick={handleEdit}
            >
              Chỉnh sửa
            </Button>

            <Button
              variant="secondary"
              className="h-auto flex-1 p-3 rounded-md"
              onClick={handleViewDetail}
            >
              Xem tin
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
