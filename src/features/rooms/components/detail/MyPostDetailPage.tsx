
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
import { getPostStatusBadge } from "../listing/MyPostCard";
import { MyPostDetail, RoomStatus } from "@/features/rooms/rooms.types";
import dayjs from "dayjs";
import { useMyPostDetail } from "@/features/rooms/hooks/useRooms";
import BackButton from "@/components/shared/BackButton";
import AlertDialog from "@/components/shared/AlertDialog";
import { useUpdateRoomStatus } from "../../hooks/useRoomMutations";
import { ApiError } from "next/dist/server/api-utils";
import NotificationDialog from "@/components/shared/NotificationDialog";

// Mock data - sau này thay bằng dữ liệu từ API
const room: MyPostDetail = {
  id: "room-001",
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
  status: "APPROVED",

  numberOfViews: 22,
  numberOfSaves: 5,
  numberOfContacts: 2,
  views: [25, 38, 20, 47, 41, 56, 45],
};

export default function MyPostDetailPage() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const { data: room, isLoading } = useMyPostDetail(id);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");
  const [alertVisible, setAlertVisible] = useState(false);
  const [newStatus, setNewStatus] = useState<"HIDDEN" | "RENTED">();
  const { mutate: updateRoomStatus, isError } = useUpdateRoomStatus();

  const onSubmitStatus = (status: "HIDDEN" | "RENTED") => {
    updateRoomStatus(
      { id, input: { status } },
      {
        onSuccess: () => {
          setNotificationMessage("Cập nhật tin thành công");
          setIsNotificationOpen(true);
        },
        onError: (error) => {
          const message =
            error instanceof ApiError
              ? error.message
              : "Cập nhật thất bại. Vui lòng thử lại sau.";
          setNotificationMessage(message);
        },
      }
    );
  };

  const handleUpdateStatus = (status: "HIDDEN" | "RENTED") => {
    setNewStatus(status);    
    setAlertVisible(true);
  };

  if (isLoading) return (
    <div className="h-100 flex flex-1 justify-center items-center">
      Đang tải..
    </div>
  )
  if (!room) return (
    <div className="h-100 flex flex-1 justify-center items-center">
      Không tìm thấy
    </div>
  );

  return (
    <div className="space-y-5 mb-8">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <BackButton />

        <div className="flex flex-col sm:flex-row gap-2">
          <Button
            variant="secondary"
            className="p-6 pl-5 gap-3"
            onClick={() => router.push(`/rooms/${id}`)}
          >
            <Eye className="mr-1.5 size-4" />
            Xem như người thuê
          </Button>

          <Button
            variant="secondary"
            className="p-6 pl-5 gap-3"
            onClick={() => handleUpdateStatus("HIDDEN")}
          >
            <EyeOff className="mr-1.5 size-4" />
            Ẩn tin
          </Button>

          <Button
            className="p-6 pl-5 gap-3"
            onClick={() => router.push(`${id}/edit`)}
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

          <RoomAmenities data={room.amenities} />

          <RoomLocation
            address={room.address}
            district={room.district}
            city={room.city}
          />
        </div>

        {/* Right column */}
        <div className="space-y-4">
          <PostStatusCard
            status={room.status}
            setStatus={handleUpdateStatus}
            createdAt={room.createdAt}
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
        message={
          newStatus === "HIDDEN" ? "Xác nhận ẩn tin này?"
            : newStatus === "RENTED" ? "Xác nhận phòng đã được cho thuê?" : ""
        }
        description={newStatus === "HIDDEN" ?
          "Sau khi xác nhận, tin sẽ không còn được hiển thị công khai, chỉ mình bạn có thể xem tin."
          : ""
        }
        onConfirm={() => {
          if (!newStatus) return;
          onSubmitStatus(newStatus);
        }}
      />
      <NotificationDialog
        variant={isError ? "error" : "success"}
        visible={isNotificationOpen}
        onVisibleChange={setIsNotificationOpen}
        message={isError ? "Thất bại" : "Thành công"}
        description={notificationMessage}
        confirmText="Ok"
        onConfirm={() => setIsNotificationOpen(false)}
      />
    </div>
  )
}