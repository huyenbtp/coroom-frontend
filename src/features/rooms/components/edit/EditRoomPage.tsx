"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";

import BackButton from "@/components/shared/BackButton";
import NotificationDialog from "@/components/shared/NotificationDialog";
import { Button } from "@/components/ui/button";
import { ApiError } from "@/lib/api/api-error";

import { RoomType } from "../../rooms.types";
import { useAmenities } from "../../hooks/useAmenities";
import { useMyPostDetail } from "../../hooks/useRooms";
import { useUpdateRoom } from "../../hooks/useRoomMutations";
import {
  roomFormSchema,
  type RoomFormValues,
} from "../../schemas/createRoom.schema";
import CreateEditRoomForm from "../shared/CreateEditRoomForm";
import { mapRoomDetailToFormValues, toUpdateRoomPayload } from "../../schemas/updateRoom.schema";

export default function EditRoomPage() {
  const router = useRouter();
  const { id: publicId } = useParams<{ id: string }>();
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  const { data: existedRoom, isLoading: isLoadingRoom } = useMyPostDetail(publicId);
  const { data: amenities = [], isLoading: isLoadingAmenities } = useAmenities();
  const { mutate: updateRoom, isPending } = useUpdateRoom();

  const form = useForm<RoomFormValues>({
    resolver: zodResolver(roomFormSchema),
    defaultValues: {
      title: "",
      type: RoomType.BOARDING_HOUSE,
      description: "",
      price: undefined as unknown as number,
      area: undefined as unknown as number,
      address: "",
      ward: "",
      district: "",
      city: "",
      latitude: undefined,
      longitude: undefined,
      maxOccupants: 1,
      allowSmoking: false,
      allowPets: false,
      amenityIds: [],
    },
  });

  useEffect(() => {
    if (existedRoom) {
      form.reset(mapRoomDetailToFormValues(existedRoom));
    }
  }, [existedRoom, form]);

  const handleSubmit = (values: RoomFormValues) => {
    if (!existedRoom) return;
    form.clearErrors("root");
    const payload = toUpdateRoomPayload(values);

    updateRoom(
      { id: existedRoom.id, input: payload },
      {
        onSuccess: () => {
          setIsSuccessOpen(true);
        },
        onError: (error) => {
          const message =
            error instanceof ApiError
              ? error.message
              : "Cập nhật tin thất bại. Vui lòng thử lại sau.";
          form.setError("root", { message });
        },
      }
    );
  };

  const handleNavigateBack = () => {
    setIsSuccessOpen(false);
    router.push(`/my-posts/${existedRoom?.publicId ?? publicId}`);
  };

  if (isLoadingRoom) {
    return (
      <div className="flex h-100 flex-1 items-center justify-center">
        Đang tải thông tin phòng...
      </div>
    );
  }

  if (!existedRoom) {
    return (
      <div className="flex h-100 flex-col items-center justify-center gap-4 text-center">
        <p className="text-base font-semibold">
          Không tìm thấy tin đăng hoặc bạn không có quyền chỉnh sửa tin này.
        </p>
        <Button variant="outline" onClick={() => router.push("/my-posts")}>
          <ArrowLeft className="size-4" />
          Về danh sách tin đăng
        </Button>
      </div>
    );
  }

  return (
    <div className="mt-2 mb-10 space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3">
        <BackButton />

        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Chỉnh sửa tin đăng
            </h1>
            <span className="rounded-full bg-muted px-3 py-1 text-xs font-bold tracking-tight text-accent-foreground">
              Mã tin: #{existedRoom.publicId}
            </span>
          </div>
        </div>
      </div>

      {/* Form */}
      <CreateEditRoomForm
        mode="edit"
        form={form}
        amenities={amenities}
        isLoadingAmenities={isLoadingAmenities}
        isPending={isPending}
        onSubmit={handleSubmit}
        onCancel={() => router.back()}
      />

      <NotificationDialog
        variant="success"
        visible={isSuccessOpen}
        onVisibleChange={(open) => {
          if (!open) {
            handleNavigateBack();
          }
        }}
        message="Cập nhật tin thành công"
        description="Các thay đổi cho tin đăng của bạn đã được lưu lại. Tin đăng đã chuyển sang trạng thái Chờ duyệt để quản trị viên kiểm duyệt lại."
        confirmText="Xem chi tiết tin"
        onConfirm={handleNavigateBack}
      />
    </div>
  );
}
