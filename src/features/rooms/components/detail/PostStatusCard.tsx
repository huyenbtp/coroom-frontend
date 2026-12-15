import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  getApprovalStatusBadge,
  getPostStatusBadge,
  getRentedStatusBadge,
} from "../listing/MyPostCard";
import { Check, Eye, EyeOff, RotateCcw } from "lucide-react";
import dayjs from "dayjs";
import { RoomApprovalStatus, RoomStatus } from "../../rooms.types";

interface PostStatusCardProps {
  publicId: string;
  approvalStatus: RoomApprovalStatus;
  status: RoomStatus;
  isRented: boolean;
  rejectionReason?: string | null;
  createdAt: string;
  updatedAt?: string;
  onToggleDisplayStatus?: (nextStatus: "ACTIVE" | "HIDDEN") => void;
  onToggleRented?: (nextRented: boolean) => void;
  isUpdatingStatus?: boolean;
  isUpdatingRented?: boolean;
}

export default function PostStatusCard({
  publicId,
  approvalStatus,
  status,
  isRented,
  rejectionReason,
  createdAt,
  updatedAt,
  onToggleDisplayStatus,
  onToggleRented,
  isUpdatingStatus,
  isUpdatingRented,
}: PostStatusCardProps) {
  const isApproved = approvalStatus === RoomApprovalStatus.APPROVED;
  const isRejected = approvalStatus === RoomApprovalStatus.REJECTED;

  return (
    <Card className="py-6.5">
      <CardHeader className="flex flex-row items-center justify-between px-6.5">
        <CardTitle className="text-lg font-semibold">
          Trạng thái tin
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-3.5 px-6.5">
        {/* Mã tin */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Mã tin</span>
          <span className="font-semibold tracking-tight">
            #{publicId}
          </span>
        </div>

        {/* Trạng thái duyệt */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Kiểm duyệt</span>
          {getApprovalStatusBadge(approvalStatus)}
        </div>

        {/* Trạng thái hiển thị */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Hiển thị</span>
          {getPostStatusBadge(status)}
        </div>

        {/* Tình trạng thuê */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Tình trạng thuê</span>
          {getRentedStatusBadge(isRented)}
        </div>

        {/* Ngày đăng */}
        <div className="flex items-center justify-between border-t border-border-soft pt-3 text-sm">
          <span className="text-muted-foreground">Ngày đăng</span>
          <span className="font-semibold">
            {dayjs(createdAt).format("HH:mm, DD/MM/YYYY")}
          </span>
        </div>

        {/* Cập nhật gần nhất */}
        {updatedAt && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Cập nhật</span>
            <span className="font-semibold">
              {dayjs(updatedAt).format("HH:mm, DD/MM/YYYY")}
            </span>
          </div>
        )}

        {/* Lý do từ chối nếu bị từ chối */}
        {isRejected && rejectionReason && (
          <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-xs leading-5 text-destructive">
            <p className="font-bold">Lý do từ chối</p>
            <p className="mt-0.5">{rejectionReason}</p>
          </div>
        )}

        {/* Chuyển trạng thái hiển thị (chỉ khả dụng khi đã được duyệt) */}
        {isApproved && onToggleDisplayStatus && (
          <Button
            variant="outline"
            className="w-full h-auto py-3 font-semibold"
            disabled={isUpdatingStatus}
            onClick={() =>
              onToggleDisplayStatus(
                status === RoomStatus.HIDDEN
                  ? RoomStatus.ACTIVE
                  : RoomStatus.HIDDEN
              )
            }
          >
            {status === RoomStatus.HIDDEN ? (
              <>
                <Eye className="size-4" />
                Hiển thị lại tin
              </>
            ) : (
              <>
                <EyeOff className="size-4" />
                Ẩn tin đăng
              </>
            )}
          </Button>
        )}

        {/* Đánh dấu đã thuê / còn trống (độc lập với status) */}
        {onToggleRented && (
          <Button
            variant="secondary"
            className="w-full h-auto py-3 text-primary font-semibold"
            disabled={isUpdatingRented}
            onClick={() => onToggleRented(!isRented)}
          >
            {isRented ? (
              <>
                <RotateCcw className="size-4" />
                Đánh dấu là Còn trống
              </>
            ) : (
              <>
                <Check className="size-4" />
                Đánh dấu là Đã thuê
              </>
            )}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
