"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";

import NotificationDialog from "@/components/shared/NotificationDialog";
import { Button } from "@/components/ui/button";
import { ApiError } from "@/lib/api/api-error";

import { RoomType } from "../../rooms.types";
import { useAmenities } from "../../hooks/useAmenities";
import { useCreateRoom } from "../../hooks/useRoomMutations";
import {
  createRoomSchema,
  toCreateRoomPayload,
  type CreateRoomFormValues,
} from "../../schemas/createRoom.schema";
import CreateRoomForm from "./CreateRoomForm";

export default function CreateRoomPage() {
  const router = useRouter();
  const [createdRoomId, setCreatedRoomId] = useState<string | null>(null);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  const { data: amenities = [], isLoading: isLoadingAmenities } = useAmenities();
  const { mutate: createRoom, isPending } = useCreateRoom();

  const form = useForm<CreateRoomFormValues>({
    resolver: zodResolver(createRoomSchema),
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

  const handleSubmit = (values: CreateRoomFormValues) => {
    form.clearErrors("root");
    const payload = toCreateRoomPayload(values);

    createRoom(payload, {
      onSuccess: (room) => {
        setCreatedRoomId(room?.id ?? null);
        setIsSuccessOpen(true);
      },
      onError: (error) => {
        const message =
          error instanceof ApiError
            ? error.message
            : "Đăng tin thất bại. Vui lòng thử lại sau.";
        form.setError("root", { message });
      },
    });
  };

  const handleNavigateAfterSuccess = () => {
    setIsSuccessOpen(false);
    if (createdRoomId) {
      router.push(`/my-posts/${createdRoomId}`);
    } else {
      router.push("/my-posts");
    }
  };

  return (
    <div className="mt-2 mb-10 space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3">
        <div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => router.push("/my-posts")}
            className="-ml-2 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Quay lại tin đăng của tôi
          </Button>
        </div>

        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Đăng tin cho thuê phòng
          </h1>
          <p className="text-sm text-accent-foreground sm:text-base">
            Điền đầy đủ và chính xác thông tin phòng để tiếp cận người thuê phù hợp nhanh hơn.
          </p>
        </div>
      </div>

      {/* Form */}
      <CreateRoomForm
        form={form}
        amenities={amenities}
        isLoadingAmenities={isLoadingAmenities}
        isPending={isPending}
        onSubmit={handleSubmit}
        onCancel={() => router.push("/my-posts")}
      />

      <NotificationDialog
        variant="success"
        visible={isSuccessOpen}
        onVisibleChange={(open) => {
          if (!open) {
            handleNavigateAfterSuccess();
          }
        }}
        message="Đăng tin thành công"
        description="Tin đăng cho thuê phòng của bạn đã được tạo và đang chờ duyệt."
        confirmText={createdRoomId ? "Xem chi tiết tin" : "Về danh sách tin"}
        onConfirm={handleNavigateAfterSuccess}
      />
    </div>
  );
}
