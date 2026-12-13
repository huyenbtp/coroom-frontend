import { Button } from "@/components/ui/button";
import { useRouter, useSearchParams } from "next/navigation";
import { updateQueryParams } from "@/lib/utils";
import { cn } from "cn";
import { RoomApprovalStatus, RoomStatus } from "../../rooms.types";

export const POST_STATUS_OPTIONS: { label: string; value: "all" | RoomStatus }[] = [
  { label: "Tất cả", value: "all" },
  { label: "Chờ duyệt", value: RoomStatus.PENDING },
  { label: "Đang hiển thị", value: RoomStatus.ACTIVE },
  { label: "Đang ẩn", value: RoomStatus.HIDDEN },
  { label: "Bị từ chối", value: RoomStatus.REJECTED },
];

export const APPROVAL_STATUS_OPTIONS: {
  label: string;
  value: "all" | RoomApprovalStatus;
}[] = [
  { label: "Tất cả trạng thái duyệt", value: "all" },
  { label: "Chờ duyệt", value: RoomApprovalStatus.PENDING },
  { label: "Đã duyệt", value: RoomApprovalStatus.APPROVED },
  { label: "Từ chối", value: RoomApprovalStatus.REJECTED },
];

export default function MyPostsFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const status = searchParams.get("status") || "";

  const handleStatusChange = (value: string) => {
    const newQuery = updateQueryParams(searchParams, {
      status: value !== "all" ? value : "",
      page: 1,
    });
    router.push(`?${newQuery}`);
  };

  return (
    <>
      {POST_STATUS_OPTIONS.map((item) => (
        <Button
          key={item.value}
          variant="ghost"
          onClick={() => handleStatusChange(item.value)}
          className={cn(
            "h-auto px-6 py-3 text-sm rounded-none",
            (status === item.value || (item.value === "all" && status === ""))
              ? "text-primary font-bold border-b-2 border-b-primary"
              : "font-semibold"
          )}
        >
          {item.label}
        </Button>
      ))}
    </>
  );
}
