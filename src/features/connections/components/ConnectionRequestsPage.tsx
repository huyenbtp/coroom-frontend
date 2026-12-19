"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Send, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

import { useConnectionsStore } from "../connections.store";
import type { RoommateConnectionItem } from "../connections.types";
import ConnectionCard from "./ConnectionCard";
import BackButton from "@/components/shared/BackButton";

type RequestFilter = "received" | "sent";

export default function ConnectionRequestsPage() {
  const connections = useConnectionsStore((state) => state.connections);
  const acceptRequest = useConnectionsStore((state) => state.acceptRequest);
  const declineRequest = useConnectionsStore((state) => state.declineRequest);
  const cancelSentRequest = useConnectionsStore(
    (state) => state.cancelSentRequest
  );

  const [requestFilter, setRequestFilter] = useState<RequestFilter>("received");

  const receivedRequests = useMemo(
    () =>
      connections
        .filter(
          (item) => item.status === "PENDING" && item.direction === "RECEIVED"
        )
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        ),
    [connections]
  );

  const sentRequests = useMemo(
    () =>
      connections
        .filter(
          (item) => item.status === "PENDING" && item.direction === "SENT"
        )
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        ),
    [connections]
  );

  const totalRequestsCount = receivedRequests.length + sentRequests.length;

  const handleAccept = (item: RoommateConnectionItem) => {
    acceptRequest(item.id);
  };

  const handleDecline = (item: RoommateConnectionItem) => {
    declineRequest(item.id);
  };

  const handleCancel = (item: RoommateConnectionItem) => {
    cancelSentRequest(item.id);
  };

  return (
    <>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="sm:hidden">
            <BackButton goTo="/connections" />
          </div>
          <h2 className="mt-2 text-lg font-extrabold tracking-tight sm:text-2xl">
            Lời mời kết nối{" "}
            <span className="text-primary">({totalRequestsCount})</span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              {
                id: "received",
                label: `Đã nhận (${receivedRequests.length})`,
              },
              { id: "sent", label: `Đã gửi (${sentRequests.length})` },
            ] as const
          ).map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setRequestFilter(option.id)}
              className={cn(
                "cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
                requestFilter === option.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-accent-foreground hover:bg-secondary hover:text-secondary-foreground"
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {totalRequestsCount === 0 ? (
        <Card className="rounded-2xl border border-border-soft bg-card py-10 shadow-xs">
          <CardContent className="flex flex-col items-center gap-3.5 px-6 text-center">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary">
              <Users className="size-6" />
            </div>
            <div className="max-w-md space-y-1">
              <h3 className="text-base font-extrabold text-foreground">
                Không có lời mời kết nối nào
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Khi có lời mời mới gửi tới hoặc bạn gửi lời chào tới roommate
                khác, danh sách sẽ hiển thị tại đây.
              </p>
            </div>
            <Button asChild className="mt-1 h-10 rounded-xl px-5 font-bold">
              <Link href="/roommates">Tìm roommate ngay</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {requestFilter === "received" && (
            <div>
              {receivedRequests.length === 0 ? (
                <Card className="rounded-2xl border border-border-soft bg-card py-6 shadow-xs">
                  <CardContent className="text-center text-sm text-muted-foreground">
                    Hiện không có lời mời nào đang chờ bạn phản hồi.
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-2">
                  {receivedRequests.map((item) => (
                    <ConnectionCard
                      key={item.id}
                      item={item}
                      variant="request"
                      onAccept={handleAccept}
                      onDecline={handleDecline}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {requestFilter === "sent" && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Send className="size-4 text-primary" />
                <h3 className="text-sm font-extrabold text-foreground sm:text-base">
                  Lời mời đã gửi ({sentRequests.length})
                </h3>
              </div>

              {sentRequests.length === 0 ? (
                <Card className="rounded-2xl border border-border-soft bg-card py-6 shadow-xs">
                  <CardContent className="text-center text-sm text-muted-foreground">
                    Bạn chưa có lời mời nào đang chờ đối phương phản hồi.
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-2">
                  {sentRequests.map((item) => (
                    <ConnectionCard
                      key={item.id}
                      item={item}
                      variant="request"
                      onCancel={handleCancel}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </>
  );
}
