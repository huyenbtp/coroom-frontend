import { POST_STATUS_OPTIONS } from "./MyPostsFilter";
import { ImageWithFallback } from "@/components/shared/ImageWithFallback";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MyPost, RoomStatus } from "@/features/rooms/rooms.types";
import { cn } from "cn";
import dayjs from "dayjs";
import { MapPin, MoreVertical } from "lucide-react";
import { useRouter } from "next/navigation";

interface MyPostCardProps {
  data: MyPost;
}

const POST_STATUS_COLORS: Record<RoomStatus, string> = {
  PENDING: "text-primary bg-secondary",
  APPROVED: "text-success-foreground bg-success",
  REJECTED: "text-destructive-foreground bg-destructive",
  RENTED: "text-primary bg-accent",
  HIDDEN: "text-accent-foreground bg-accent",
};

export const getPostStatusLabel = (status: RoomStatus) => POST_STATUS_OPTIONS.find(
  (option) => option.value === status
)?.label;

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

export default function MyPostCard({
  data,
}: MyPostCardProps) {
  const router = useRouter();

  const handleMore = () => {
    //TODO: logic more
  }

  const handleViewDetail = () => {
    router.push(`my-posts/${data.id}`)
  }

  const handleEdit = () => {
    router.push(`my-posts/${data.id}/edit`)
  }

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
          <div className="flex justify-between items-center">
            {getPostStatusBadge(data.status)}

            <p className="flex items-center gap-1.5 text-muted-foreground">
              Ngày đăng: {dayjs(data.createdAt).format("DD/MM/YYYY")}
            </p>
          </div>

          <h3 className="mt-2 line-clamp-2 text-base font-semibold min-h-12">
            {data.title}
          </h3>

          <div className="mt-2 flex flex-wrap items-center gap-2">
            <strong className="text-success1 text-sm">
              {data.price.toLocaleString("vi-VN")}đ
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

            {data.status === "REJECTED" ? (
              <Button
                className="h-auto flex-1 p-3 rounded-md"
              >
                Gửi lại
              </Button>
            ) : data.status === "HIDDEN" ? (
              <Button
                className="h-auto flex-1 p-3 rounded-md"
              >
                Hiện tin
              </Button>
            ) : (
              <Button
                variant="secondary"
                className="h-auto flex-1 p-3 rounded-md"
                onClick={handleViewDetail}
              >
                Xem tin
              </Button>
            )}
          </div>

          {/*
          data.status === "REJECTED" && (
            <div className="mt-2 rounded-md bg-error text-error-foreground font-semibold px-4 py-3">
              Lý do: 
            </div>
          )
            */}
        </div>
      </CardContent>
    </Card>
  );
}