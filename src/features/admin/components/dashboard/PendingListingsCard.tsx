"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { PendingRoomListing } from "../../admin.types";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface PendingListingsCardProps {
  data: PendingRoomListing[];
}

export function PendingListingsCard({
  data,
}: PendingListingsCardProps) {
  const router = useRouter();
  return (
    <div className="rounded-[28px] border border-border-soft bg-card p-6 sm:p-[26px]">
      <div className="mb-2 flex items-center justify-between gap-3">
        <h2 className="text-xl font-extrabold text-foreground">
          Tin đăng chờ duyệt
        </h2>
        <Link
          href="/admin/approvals"
          className="text-sm font-bold text-primary transition-opacity hover:opacity-75"
        >
          Xem tất cả
        </Link>
      </div>

      {data.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border-soft py-10 text-center">
          <p className="text-sm font-bold text-foreground">
            Không có tin đăng chờ duyệt
          </p>
        </div>
      ) : (
        <Table className="min-w-[620px]">
          <TableHeader className="[&_tr]:border-b">
            <TableRow className="hover:bg-transparent">
              <TableHead className="px-0 py-2.5 text-xs font-semibold text-accent-foreground">
                PHÒNG
              </TableHead>
              <TableHead className="py-2.5 text-xs font-semibold text-accent-foreground">
                CHỦ TRỌ
              </TableHead>
              <TableHead className="py-2.5 text-xs font-semibold text-accent-foreground">
                KHU VỰC
              </TableHead>
              <TableHead className="py-2.5 text-xs font-semibold text-accent-foreground">
                GIÁ
              </TableHead>
              <TableHead className="px-0 py-2.5 text-right text-xs font-semibold text-accent-foreground">
                THAO TÁC
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {data.map((item) => (
              <TableRow
                key={item.id}
                className="border-border-soft hover:bg-muted/40"
              >
                <TableCell className="max-w-[180px] truncate pl-0 py-3.5 font-bold">
                  {item.title}
                </TableCell>
                <TableCell className="py-3.5 text-accent-foreground">
                  {item.landlordName}
                </TableCell>
                <TableCell className="py-3.5 text-accent-foreground">
                  {item.province}
                </TableCell>
                <TableCell className="py-3.5 font-bold">
                  {item.price.toLocaleString("vi-VN")}/tháng
                </TableCell>
                <TableCell className="px-0 py-3.5 text-right">
                  <Button
                    variant="secondary"
                    onClick={() => router.push(`/admin/approvals/${item.publicId}`)}
                    className="p-3 text-y"
                  >
                    Xem
                    <ArrowRight />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
