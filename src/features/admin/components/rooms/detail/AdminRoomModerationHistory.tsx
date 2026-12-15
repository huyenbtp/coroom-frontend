"use client";

import dayjs from "dayjs";
import SectionCard from "@/components/shared/SectionCard";
import { Badge } from "@/components/ui/badge";
import {
  ModerationStatus,
  type RoomModerationLog,
} from "@/features/rooms/rooms.types";
import { cn } from "@/lib/utils";

interface AdminRoomModerationHistoryProps {
  logs?: RoomModerationLog[];
}

export function AdminRoomModerationHistory({
  logs = [],
}: AdminRoomModerationHistoryProps) {
  return (
    <SectionCard
      title={
        logs.length > 0
          ? `Lịch sử kiểm duyệt (${logs.length})`
          : "Lịch sử kiểm duyệt"
      }
    >
      {logs.length === 0 ? (
        <p className="text-sm italic text-muted-foreground">
          Chưa có lịch sử kiểm duyệt nào cho tin đăng này.
        </p>
      ) : (
        <div className="space-y-2.5">
          {logs.map((log) => {
            const isRejected = log.status === ModerationStatus.REJECTED;
            return (
              <div
                key={log.id}
                className="rounded-xl border border-border-soft bg-muted/35 p-3 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge
                    className={cn(
                      "font-bold",
                      isRejected
                        ? "bg-error text-error-foreground"
                        : "bg-success text-success-foreground",
                    )}
                  >
                    {isRejected ? "Đã từ chối" : "Đã chấp nhận"}
                  </Badge>
                  <span className="text-muted-foreground">
                    {dayjs(log.createdAt).format("HH:mm, DD/MM/YYYY")}
                  </span>
                </div>

                {log.reason && (
                  <p className="mt-2 leading-relaxed text-foreground">
                    <strong className="font-semibold">Lý do: </strong>
                    {log.reason}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </SectionCard>
  );
}
