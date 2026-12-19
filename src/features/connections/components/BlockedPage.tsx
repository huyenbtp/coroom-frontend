"use client";

import { Ban } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

import { useConnectionsStore } from "../connections.store";
import type { BlockedUserItem } from "../connections.types";
import BlockedUserCard from "./BlockedUserCard";
import BackButton from "@/components/shared/BackButton";

export default function BlockedPage() {
  const blockedUsers = useConnectionsStore((state) => state.blockedUsers);
  const unblockUser = useConnectionsStore((state) => state.unblockUser);

  const handleUnblock = (item: BlockedUserItem) => {
    unblockUser(item.blockedId);
  };

  return (
    <>
      <div>
        <div className="sm:hidden">
          <BackButton goTo="/connections" />
        </div>
        <h2 className="mt-2 text-lg font-extrabold tracking-tight sm:text-2xl">
          Đã chặn{" "}
          <span className="text-primary">({blockedUsers.length})</span>
        </h2>
        <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
          Những người dùng trong danh sách này sẽ không thể gửi lời mời kết nối
          hoặc nhắn tin cho bạn.
        </p>
      </div>

      {blockedUsers.length === 0 ? (
        <Card className="rounded-2xl border border-border-soft bg-card py-10 shadow-xs">
          <CardContent className="flex flex-col items-center gap-3.5 px-6 text-center">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary">
              <Ban className="size-6" />
            </div>
            <div className="max-w-md space-y-1">
              <h3 className="text-base font-extrabold text-foreground">
                Danh sách chặn đang trống
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Bạn chưa chặn người dùng nào.
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {blockedUsers.map((item) => (
            <BlockedUserCard
              key={item.id}
              item={item}
              onUnblock={handleUnblock}
            />
          ))}
        </div>
      )}
    </>
  );
}
