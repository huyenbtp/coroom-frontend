
import { Button } from "@/components/ui/button";
import { useRouter, useSearchParams } from "next/navigation";
import { updateQueryParams } from "@/lib/utils";
import { cn } from "cn";

export const POST_STATUS_OPTIONS = [
  { label: "Tất cả", value: "all", },
  { label: "Chờ duyệt", value: "PENDING", },
  { label: "Đang hiển thị", value: "APPROVED", },
  { label: "Bị từ chối", value: "REJECTED", },
  { label: "Đã cho thuê", value: "RENTED", },
  { label: "Đã ẩn", value: "HIDDEN", },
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
  }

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