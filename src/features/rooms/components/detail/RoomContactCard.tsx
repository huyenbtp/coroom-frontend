"use client";

import Link from "next/link";
import dayjs from "dayjs";
import {
  CalendarClock,
  Check,
  Heart,
  Info,
  MessageCircle,
  Settings2,
  Share2,
} from "lucide-react";
import { UserAvatar } from "@/components/shared/UserAvatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn, getNameInitials } from "@/lib/utils";
import type { RoomDetail } from "../../rooms.types";

interface RoomContactCardProps {
  room: RoomDetail;
  isOwner: boolean;
  isSaved: boolean;
  isSaving?: boolean;
  copied: boolean;
  onToggleSave: () => void;
  onShare: () => void;
}

export default function RoomContactCard({
  room,
  isOwner,
  isSaved,
  isSaving = false,
  copied,
  onToggleSave,
  onShare,
}: RoomContactCardProps) {
  const posterName = room.posterNameSnapshot?.trim() || "Chủ phòng";
  const isRented = Boolean(room.isRented);

  return (
    <Card className="py-6">
      <CardContent className="space-y-5 px-6">
        {/* Rented Notice */}
        {isRented && (
          <div className="flex items-start gap-2 rounded-sm border border-warning-accent/30 bg-warning/50 p-3 text-xs text-warning-foreground">
            <Info className="mt-0.5 size-4 shrink-0" />
            <span>
              Phòng này hiện đã được chủ tin đánh dấu là{" "}
              <strong>Đã thuê</strong>. Bạn vẫn có thể liên hệ chủ tin để hỏi thêm các
              phòng tương tự nếu có.
            </span>
          </div>
        )}

        {/* Landlord Info */}
        <div className="rounded-2xl border border-border-soft bg-input/50 p-3.5">
          <div className="flex items-center gap-3">
            <UserAvatar
              src={room.posterAvatarSnapshot || ""}
              fallback={getNameInitials(posterName)}
              classname="size-11 shrink-0"
            />
            <div className="min-w-0 flex-1 space-y-0.5">
              <p className="truncate text-sm font-bold text-foreground">
                {posterName}
              </p>
              <p className="text-xs text-muted-foreground">Chủ tin đăng</p>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-1.5 border-t border-border-soft pt-2.5 text-xs text-muted-foreground">
            <CalendarClock className="size-3.5 shrink-0" />
            <span>
              Đăng lúc{" "}
              <strong className="font-semibold text-foreground">
                {dayjs(room.createdAt).format("HH:mm, DD/MM/YYYY")}
              </strong>
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5">
          {isOwner ? (
            <Button
              asChild
              className="h-11 w-full gap-2 rounded-xl font-bold"
            >
              <Link href={`/my-posts/${room.publicId}`}>
                <Settings2 className="size-4" />
                Quản lý tin đăng này
              </Link>
            </Button>
          ) : (
            <Button
              asChild
              className="h-11 w-full gap-2 rounded-xl font-bold"
            >
              <Link href="/chat">
                <MessageCircle className="size-4" />
                Liên hệ chủ phòng
              </Link>
            </Button>
          )}

          <div className="grid grid-cols-2 gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={isSaving}
              onClick={onToggleSave}
              className={cn(
                "h-10 gap-2 rounded-xl font-semibold",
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

            <Button
              type="button"
              variant="outline"
              onClick={onShare}
              className="h-10 gap-2 rounded-xl font-semibold"
            >
              {copied ? (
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
          </div>
        </div>

        {/* Safety Tip */}
        <div className="rounded-sm bg-warning/50 border border-warning-accent/30 p-3 text-xs text-warning-foreground space-y-2.5">
          <p className="font-semibold">
            Lưu ý:
          </p>
          <p>
            Hãy đến xem phòng trực tiếp và chỉ đặt khi cọc xác định được chủ nhà
            và có thỏa thuận biên nhận rõ ràng. Kiểm tra mọi điều khoản và yêu cầu
            liệt kê tất cả chi phí hàng tháng vào hợp đồng.
          </p>
          <p>
            Mọi thông tin liên quan đến tin đăng này chỉ mang tính chất tham khảo.
            Nếu bạn thấy rằng tin đăng này không đúng hoặc có dấu hiệu lừa đảo,
            hãy phản ánh với chúng tôi.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
