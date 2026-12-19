"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Ban, UserCheck, UserPlus } from "lucide-react";

import AlertDialog from "@/components/shared/AlertDialog";
import NotificationDialog from "@/components/shared/NotificationDialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import { useConnectionsStore } from "../connections.store";
import type { RoommateConnectionItem } from "../connections.types";
import ConnectionCard from "./ConnectionCard";
import BackButton from "@/components/shared/BackButton";

type ConfirmAction =
  | { type: "remove"; item: RoommateConnectionItem }
  | { type: "block"; item: RoommateConnectionItem }
  | null;

export default function ConnectionsPage() {
  const connections = useConnectionsStore((state) => state.connections);
  const removeConnection = useConnectionsStore(
    (state) => state.removeConnection
  );
  const blockUser = useConnectionsStore((state) => state.blockUser);

  const [messageTarget, setMessageTarget] =
    useState<RoommateConnectionItem | null>(null);
  const [confirmAction, setConfirmAction] = useState<ConfirmAction>(null);

  const connectedList = useMemo(
    () =>
      connections
        .filter((item) => item.status === "ACCEPTED")
        .sort(
          (a, b) =>
            new Date(b.respondedAt ?? b.createdAt).getTime() -
            new Date(a.respondedAt ?? a.createdAt).getTime()
        ),
    [connections]
  );

  const handleConfirmAction = () => {
    if (!confirmAction) return;

    if (confirmAction.type === "remove") {
      removeConnection(confirmAction.item.id);
    } else {
      blockUser(confirmAction.item.user);
    }

    setConfirmAction(null);
  };

  const navItems = [
    {
      href: "/connections/requests",
      label: "Lời mời kết nối",
      icon: UserPlus,
    },
    {
      href: "/connections/blocked",
      label: "Đã chặn",
      icon: Ban,
    },
  ] as const;

  return (
    <>
      {/* Mobile horizontal scrollable tab bar (right below sticky header) */}
      <nav
        aria-label="Điều hướng kết nối"
        className="mb-5 space-y-2 border-b border-border-soft bg-card pb-2 backdrop-blur md:hidden"
      >
        <BackButton goTo="/roommates" />
        <h1 className="text-xl font-extrabold">
          Kết nối
        </h1>
        <div className="flex items-center gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {navItems.map((item) => {
            return (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex shrink-0 rounded-full px-3.5 py-2 bg-accent text-xs font-semibold"
              >
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      <div>
        <h2 className="mt-2 text-lg font-extrabold tracking-tight sm:text-2xl">
          Tất cả kết nối
          <span className="ml-2 text-primary">({connectedList.length})</span>
        </h2>
        <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
          Danh sách những người bạn đã kết nối thành công.
        </p>
      </div>

      {connectedList.length === 0 ? (
        <Card className="rounded-2xl border border-border-soft bg-card py-10 shadow-xs">
          <CardContent className="flex flex-col items-center gap-3.5 px-6 text-center">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary">
              <UserCheck className="size-6" />
            </div>
            <div className="max-w-md space-y-1">
              <h3 className="text-base font-extrabold text-foreground">
                Chưa có kết nối nào
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Khám phá thêm roommate phù hợp để bắt đầu trò chuyện.
              </p>
            </div>
            <Button asChild className="mt-1 h-10 rounded-xl px-5 font-bold">
              <Link href="/roommates">Khám phá roommate</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {connectedList.map((item) => (
            <ConnectionCard
              key={item.id}
              item={item}
              variant="connected"
              onMessage={(target) => setMessageTarget(target)}
              onRemoveConnection={(target) =>
                setConfirmAction({ type: "remove", item: target })
              }
              onBlock={(target) =>
                setConfirmAction({ type: "block", item: target })
              }
            />
          ))}
        </div>
      )}

      <AlertDialog
        visible={Boolean(confirmAction)}
        onVisibleChange={(open) => {
          if (!open) setConfirmAction(null);
        }}
        message={
          confirmAction?.type === "block"
            ? `Chặn ${confirmAction.item.user.fullName}?`
            : confirmAction?.type === "remove"
              ? `Hủy kết nối với ${confirmAction.item.user.fullName}?`
              : ""
        }
        description={
          confirmAction?.type === "block"
            ? "Người này sẽ bị hủy kết nối và thêm vào danh sách Đã chặn. Bạn có thể gỡ chặn bất cứ lúc nào."
            : "Hai bạn sẽ không còn nằm trong danh sách kết nối của nhau."
        }
        confirmText={confirmAction?.type === "block" ? "Chặn" : "Hủy kết nối"}
        cancelText="Đóng"
        onConfirm={handleConfirmAction}
      />

      <NotificationDialog
        variant="default"
        visible={Boolean(messageTarget)}
        onVisibleChange={(open) => {
          if (!open) setMessageTarget(null);
        }}
        message={
          messageTarget ? `Nhắn tin với ${messageTarget.user.fullName}` : ""
        }
        description="Tính năng trò chuyện trực tiếp đang được phát triển. Hiện tại trang đang hiển thị bằng dữ liệu mẫu (mockData)."
        confirmText="Đã hiểu"
        onConfirm={() => setMessageTarget(null)}
      />
    </>
  );
}
