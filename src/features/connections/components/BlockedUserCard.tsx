"use client";

import dayjs from "dayjs";
import { ShieldOff, UserRound } from "lucide-react";

import { UserAvatar } from "@/components/shared/UserAvatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn, getNameInitials } from "@/lib/utils";

import { getAvatarToneClass } from "../../roommates/roommateProfile.constants";
import type { BlockedUserItem } from "../connections.types";

interface BlockedUserCardProps {
  item: BlockedUserItem;
  onUnblock: (item: BlockedUserItem) => void;
}

export default function BlockedUserCard({
  item,
  onUnblock,
}: BlockedUserCardProps) {
  const { blockedUser, createdAt } = item;
  const displayName = blockedUser.fullName?.trim() || "Người dùng Coroom";
  const avatarTone = getAvatarToneClass(blockedUser.id);
  const blockedDateLabel = `Đã chặn ngày ${dayjs(createdAt).format("DD/MM/YYYY")}`;

  return (
    <Card className="overflow-hidden rounded-2xl border border-border-soft bg-card py-0 shadow-xs transition-colors hover:border-primary/35">
      <CardContent className="flex items-center justify-between gap-3 p-4 sm:p-5">
        <div className="flex min-w-0 items-center gap-3">
          {blockedUser.avatarUrl ? (
            <UserAvatar
              src={blockedUser.avatarUrl}
              fallback={displayName}
              classname="size-12 shrink-0 ring-2 ring-muted"
            />
          ) : (
            <div
              className={cn(
                "flex size-12 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ring-2 ring-muted",
                avatarTone
              )}
            >
              {blockedUser.fullName?.trim() ? (
                getNameInitials(blockedUser.fullName)
              ) : (
                <UserRound className="size-5" />
              )}
            </div>
          )}

          <div className="min-w-0">
            <h3 className="truncate text-sm font-extrabold text-foreground sm:text-base">
              {displayName}
            </h3>
            <p className="mt-0.5 text-xs font-medium text-muted-foreground">
              {blockedDateLabel}
            </p>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onUnblock(item)}
          className="h-9 shrink-0 rounded-xl px-3.5 text-xs font-bold"
        >
          <ShieldOff className="size-3.5" />
          Gỡ chặn
        </Button>
      </CardContent>
    </Card>
  );
}
