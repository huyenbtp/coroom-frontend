"use client";

import {
  Eye,
  EyeOff,
  Pencil,
} from "lucide-react";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
//import { Progress } from "@/components/ui/progress";
//import { Separator } from "@/components/ui/separator";
import RoomGallery from "@/features/rooms/components/detail/RoomGallery";
import RoomInformation from "@/features/rooms/components/detail/RoomInformation";
import RoomAmenities from "@/features/rooms/components/detail/RoomAmenities";
import RoomLocation from "@/features/rooms/components/detail/RoomLocation";
import PostStatusCard from "@/features/rooms/components/detail/PostStatusCard";
import RoomStatistics from "@/features/rooms/components/detail/RoomStatistics";
import SectionCard from "@/components/shared/SectionCard";
import { MyPostDetail, RoomApprovalStatus, RoomStatus } from "@/features/rooms/rooms.types";
import { useMyPostDetail } from "@/features/rooms/hooks/useRooms";
import BackButton from "@/components/shared/BackButton";
import AlertDialog from "@/components/shared/AlertDialog";
import {
  useUpdateRoomRented,
  useUpdateRoomStatus,
} from "../../hooks/useRoomMutations";
import { ApiError } from "@/lib/api/api-error";
import NotificationDialog from "@/components/shared/NotificationDialog";

// Mock data - sau này thay bằng dữ liệu từ API
const room: MyPostDetail = {
  id: "room-001",
  publicId: "000001",
  title: "Phòng trọ cao cấp gần Đại học Quốc Gia",
  type: "BOARDING_HOUSE",
  description:
    "Phòng trọ rộng rãi, thoáng mát, có cửa sổ lớn, đầy đủ tiện nghi. Gần trường học, chợ và các cửa hàng tiện lợi. Khu vực an ninh, giờ giấc tự do.",
  price: 3500000,
  area: 25,
  address: "Linh Trung",
  district: "Thủ Đức",
  city: "TP. Hồ Chí Minh",

  maxOccupants: 2,
  allowSmoking: false,
  allowPets: true,

  images: [
    { id: "1", imageUrl: "https://picsum.photos/300/200?random=1", isCover: true },
    { id: "2", imageUrl: "https://picsum.photos/300/200?random=2", isCover: false },
    { id: "3", imageUrl: "https://picsum.photos/300/200?random=3", isCover: false },
    { id: "4", imageUrl: "https://picsum.photos/300/200?random=4", isCover: false },
    { id: "5", imageUrl: "https://picsum.photos/300/200?random=5", isCover: false },
    { id: "6", imageUrl: "https://picsum.photos/300/200?random=6", isCover: false },
    { id: "7", imageUrl: "https://picsum.photos/300/200?random=7", isCover: false },
  ],
  amenities: [
    { id: "1", name: "Đầy đủ nội thất", icon: "House" },
    { id: "2", name: "Chỗ để xe", icon: "Bike" },
    { id: "3", name: "Wifi", icon: "Wifi" },
    { id: "4", name: "Điều hòa", icon: "Wind" },
    { id: "5", name: "Bếp riêng", icon: "CookingPot" },
    { id: "6", name: "Tủ lạnh", icon: "Refrigerator" },
    { id: "7", name: "Thang máy", icon: "LayersArrowUp" },
    { id: "8", name: "Không chung chủ", icon: "User" },
    { id: "9", name: "Máy giặt", icon: "WashingMachine" },
    { id: "10", name: "Có gác", icon: "BedDouble" },
    { id: "11", name: "Giờ giấc tự do", icon: "Clock" },
    { id: "12", name: "Ban công", icon: "Trees" },
    { id: "13", name: "Nóng lạnh", icon: "Snowflake" },
    { id: "14", name: "Có bảo vệ", icon: "ShieldCheck" },
  ],

  createdAt: "2026-11-14T09:32:04",
  approvalStatus: "APPROVED",
  status: "ACTIVE",
  isRented: false,

  numberOfViews: 22,
  numberOfSaves: 5,
  numberOfContacts: 2,
  views: [25, 38, 20, 47, 41, 56, 45],
};

type PendingAction =
  | { type: "STATUS"; status: "ACTIVE" | "HIDDEN" }
  | { type: "RENTED"; isRented: boolean };

function getActionConfirmCopy(action: PendingAction | null) {
  if (!action) return { message: "", description: "" };

  if (action.type === "STATUS") {
    if (action.status === "HIDDEN") {
      return {
        message: "Xác nhận ẩn tin này?",
        description:
          "Sau khi xác nhận, tin sẽ không còn hiển thị công khai, chỉ mình bạn có thể xem tin.",
      };
    }
    return {
      message: "Xác nhận hiển thị lại tin này?",
      description:
        "Tin đăng sẽ được hiển thị công khai trở lại cho người tìm phòng.",
    };
  }

  if (action.isRented) {
    return {
      message: "Xác nhận phòng đã được cho thuê?",
      description:
        "Tin đăng sẽ hiển thị nhãn Đã thuê. Trạng thái hiển thị (Ẩn / Hiện) của tin vẫn được giữ nguyên.",
    };
  }

  return {
    message: "Xác nhận phòng còn trống?",
    description:
      "Nhãn Đã thuê sẽ được gỡ bỏ để người tìm phòng biết phòng đang còn trống.",
  };
}

export default function MyPostDetailPage() {
  const router = useRouter();
  const { id: publicId } = useParams<{ id: string }>();
  const { data: room, isLoading } = useMyPostDetail(publicId);

  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [notificationVariant, setNotificationVariant] = useState<
    "success" | "error"
  >("success");
  const [notificationMessage, setNotificationMessage] = useState("");
  const [alertVisible, setAlertVisible] = useState(false);
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null);

  const {
    mutate: updateRoomStatus,
    isPending: isUpdatingStatus,
  } = useUpdateRoomStatus();

  const {
    mutate: updateRoomRented,
    isPending: isUpdatingRented,
  } = useUpdateRoomRented();

  const showResult = (variant: "success" | "error", message: string) => {
    setNotificationVariant(variant);
    setNotificationMessage(message);
    setIsNotificationOpen(true);
  };

  const handleConfirmAction = () => {
    if (!pendingAction || !room) return;

    if (pendingAction.type === "STATUS") {
      updateRoomStatus(
        { id: room.id, input: { status: pendingAction.status } },
        {
          onSuccess: () => {
            showResult(
              "success",
              pendingAction.status === "HIDDEN"
                ? "Đã ẩn tin đăng thành công."
                : "Đã hiển thị lại tin đăng thành công."
            );
          },
          onError: (error) => {
            const message =
              error instanceof ApiError
                ? error.message
                : "Cập nhật trạng thái hiển thị thất bại. Vui lòng thử lại sau.";
            showResult("error", message);
          },
        }
      );
      return;
    }

    updateRoomRented(
      { id: room.id, input: { isRented: pendingAction.isRented } },
      {
        onSuccess: () => {
          showResult(
            "success",
            pendingAction.isRented
              ? "Đã đánh dấu phòng là Đã thuê."
              : "Đã cập nhật phòng thành Còn trống."
          );
        },
        onError: (error) => {
          const message =
            error instanceof ApiError
              ? error.message
              : "Cập nhật tình trạng thuê thất bại. Vui lòng thử lại sau.";
          showResult("error", message);
        },
      }
    );
  };

  const requestStatusChange = (status: "ACTIVE" | "HIDDEN") => {
    setPendingAction({ type: "STATUS", status });
    setAlertVisible(true);
  };

  const requestRentedChange = (isRented: boolean) => {
    setPendingAction({ type: "RENTED", isRented });
    setAlertVisible(true);
  };

  if (isLoading) return (
    <div className="h-100 flex flex-1 justify-center items-center">
      Đang tải..
    </div>
  );
  if (!room) return (
    <div className="h-100 flex flex-1 justify-center items-center">
      Không tìm thấy
    </div>
  );

  const isApproved = room.approvalStatus === RoomApprovalStatus.APPROVED;
  const isPubliclyVisible = isApproved && room.status === RoomStatus.ACTIVE;
  const confirmCopy = getActionConfirmCopy(pendingAction);

  return (
    <div className="space-y-5 mb-8">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <BackButton goTo="/my-posts" />

        <div className="flex flex-col sm:flex-row gap-2">
          <Button
            variant="secondary"
            className="p-6 pl-5 gap-3"
            disabled={!isPubliclyVisible}
            title={
              isPubliclyVisible
                ? "Xem trang hiển thị công khai"
                : "Chỉ có thể xem công khai khi tin đã được duyệt và đang hiển thị"
            }
            onClick={() => router.push(`/rooms/${room.publicId}`)}
          >
            <Eye className="mr-1.5 size-4" />
            Xem như người thuê
          </Button>

          {isApproved && (
            <Button
              variant="secondary"
              className="p-6 pl-5 gap-3"
              disabled={isUpdatingStatus}
              onClick={() =>
                requestStatusChange(
                  room.status === RoomStatus.HIDDEN
                    ? RoomStatus.ACTIVE
                    : RoomStatus.HIDDEN
                )
              }
            >
              {room.status === RoomStatus.HIDDEN ? (
                <>
                  <Eye className="mr-1.5 size-4" />
                  Hiển thị tin
                </>
              ) : (
                <>
                  <EyeOff className="mr-1.5 size-4" />
                  Ẩn tin
                </>
              )}
            </Button>
          )}

          <Button
            className="p-6 pl-5 gap-3"
            onClick={() => router.push(`/my-posts/${room.publicId}/edit`)}
          >
            <Pencil className="mr-1.5 size-4" />
            Chỉnh sửa
          </Button>
        </div>
      </div>

      {/* Gallery 
          <RoomGallery data={room.images} />
        */}
      {/* Main content */}
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">

        {/* Left column */}
        <div className="space-y-4 lg:col-span-2">
          <SectionCard title="Tiêu đề tin đăng">
            <p className="text-sm leading-7 text-accent-foreground">
              {room.title}
            </p>
          </SectionCard>

          <RoomInformation data={room} />

          <SectionCard title="Mô tả">
            <p className="text-sm leading-7 text-accent-foreground">
              {room.description}
            </p>
          </SectionCard>

          <SectionCard title="Tiện nghi">
            <RoomAmenities data={room.amenities} />
          </SectionCard>

          <RoomLocation
            address={room.address}
            ward={room.ward}
            district={room.district}
            city={room.city}
            latitude={room.latitude}
            longitude={room.longitude}
          />
        </div>

        {/* Right column */}
        <div className="space-y-4">
          <PostStatusCard
            publicId={room.publicId}
            approvalStatus={room.approvalStatus}
            status={room.status}
            isRented={Boolean(room.isRented)}
            rejectionReason={room.rejectionReason}
            createdAt={room.createdAt}
            onToggleDisplayStatus={requestStatusChange}
            onToggleRented={requestRentedChange}
            isUpdatingStatus={isUpdatingStatus}
            isUpdatingRented={isUpdatingRented}
          />

          <RoomStatistics
            numberOfViews={room.numberOfViews}
            numberOfSaves={room.numberOfSaves}
            numberOfContacts={room.numberOfContacts}
            views={room.views}
          />
        </div>
      </div>

      <AlertDialog
        visible={alertVisible}
        onVisibleChange={setAlertVisible}
        message={confirmCopy.message}
        description={confirmCopy.description}
        onConfirm={handleConfirmAction}
      />
      <NotificationDialog
        variant={notificationVariant}
        visible={isNotificationOpen}
        onVisibleChange={setIsNotificationOpen}
        message={notificationVariant === "error" ? "Thất bại" : "Thành công"}
        description={notificationMessage}
        confirmText="Ok"
        onConfirm={() => setIsNotificationOpen(false)}
      />
    </div>
  );
}
