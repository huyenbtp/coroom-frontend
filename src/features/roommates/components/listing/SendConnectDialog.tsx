"use client";

import { useState } from "react";
import {
  CheckCircle2,
  MapPin,
  MessageSquareHeart,
  SendHorizonal,
  Sparkles,
  UserRound,
  Wallet,
} from "lucide-react";

import { UserAvatar } from "@/components/shared/UserAvatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn, getNameInitials } from "@/lib/utils";

import type { RankedMatchItem } from "../../roommates.types";
import {
  formatBudgetRange,
  getAvatarToneClass,
  getRoommateDisplayName,
} from "../../roommateProfile.constants";

const MAX_GREETING_LENGTH = 500;

const GREETING_TEMPLATES = [
  "Chào bạn! Mình thấy hồ sơ của hai tụi mình khá hợp nhau, bạn có muốn trao đổi thêm về dự định thuê phòng không?",
  "Chào bạn, mình cũng đang tìm phòng cùng khu vực và tầm ngân sách. Kết nối để trò chuyện thêm nhé!",
  "Hi bạn! Mình thấy thói quen sinh hoạt của tụi mình rất tương đồng, rất mong được làm bạn cùng phòng với bạn.",
] as const;

interface SendConnectDialogProps {
  item: RankedMatchItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function SendConnectDialog({
  item,
  open,
  onOpenChange,
}: SendConnectDialogProps) {
  const [greeting, setGreeting] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setGreeting("");
      setIsSubmitted(false);
    }
    onOpenChange(nextOpen);
  };

  if (!item) return null;

  const { profile, score } = item;
  const hasUserName = Boolean(profile.user?.fullName?.trim());
  const displayName = getRoommateDisplayName(profile);
  const avatarTone = getAvatarToneClass(profile.id);
  const locationText = [profile.wardName, profile.provinceName]
    .filter((part) => part?.trim())
    .join(", ");
  const budgetText = formatBudgetRange(profile.budgetMin, profile.budgetMax);
  const trimmedGreeting = greeting.trim();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!trimmedGreeting) return;
    setIsSubmitted(true);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="gap-0 overflow-hidden rounded-2xl border border-border-soft bg-card p-0 sm:max-w-lg">
        {/* Header */}
        <div className="relative overflow-hidden border-b border-border-soft bg-muted/50 px-6 pt-6 pb-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 -right-8 size-32 rounded-full bg-lavender/65 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 left-6 size-28 rounded-full bg-mint/55 blur-2xl"
          />

          <DialogHeader className="relative pr-8">
            <DialogTitle className="flex items-center gap-2 text-lg font-extrabold text-foreground">
              <MessageSquareHeart className="size-5 text-primary" />
              Gửi lời mời kết nối
            </DialogTitle>
            <DialogDescription className="text-xs text-accent-foreground">
              Viết một lời chào ngắn gọn để làm quen và bắt đầu trao đổi với bạn
              cùng phòng tiềm năng.
            </DialogDescription>
          </DialogHeader>
        </div>

        {isSubmitted ? (
          <>
            <div className="flex flex-col items-center gap-4 px-6 py-8 text-center">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-success text-success-foreground">
                <CheckCircle2 className="size-7" />
              </div>

              <div className="space-y-1.5">
                <h3 className="text-lg font-extrabold text-foreground">
                  Đã gửi lời chào đến {displayName}
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Lời mời kết nối của bạn đã được ghi nhận. Hãy chờ phản hồi từ
                  đối phương nhé!
                </p>
              </div>

              <div className="w-full rounded-xl border border-border-soft bg-input/60 p-3.5 text-left">
                <p className="text-[11px] font-bold text-muted-foreground">
                  Lời chào đã gửi
                </p>
                <p className="mt-1 text-sm leading-relaxed whitespace-pre-line text-foreground">
                  {trimmedGreeting}
                </p>
              </div>
            </div>

            <DialogFooter className="mx-0 mb-0 flex-row items-center justify-end border-t border-border-soft bg-muted/40 px-6 py-3.5">
              <Button
                type="button"
                onClick={() => handleOpenChange(false)}
                className="h-10 rounded-xl px-5 font-bold"
              >
                Đóng
              </Button>
            </DialogFooter>
          </>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="space-y-5 p-6">
              {/* Recipient preview */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-border-soft bg-input/60 p-3.5">
                <div className="flex min-w-0 items-center gap-3">
                  {profile.user?.avatarUrl ? (
                    <UserAvatar
                      src={profile.user.avatarUrl}
                      fallback={displayName}
                      classname="size-11 shrink-0 ring-2 ring-card"
                    />
                  ) : (
                    <div
                      className={cn(
                        "flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ring-2 ring-card",
                        avatarTone
                      )}
                    >
                      {hasUserName ? (
                        getNameInitials(profile.user?.fullName)
                      ) : (
                        <UserRound className="size-5" />
                      )}
                    </div>
                  )}

                  <div className="min-w-0 space-y-0.5">
                    <p className="truncate text-sm font-extrabold text-foreground">
                      {displayName}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-accent-foreground">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="size-3 text-primary" />
                        {locationText}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-primary-dark">
                        <Wallet className="size-3 text-primary" />
                        {budgetText}
                      </span>
                    </div>
                  </div>
                </div>

                <strong className="shrink-0 text-base font-extrabold text-primary">
                  [{score}%]
                </strong>
              </div>

              {/* Greeting textarea */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Label
                    htmlFor="connect-greeting"
                    className="text-sm font-bold text-foreground"
                  >
                    Lời chào của bạn
                  </Label>
                  <span className="text-xs font-medium text-muted-foreground">
                    {greeting.length}/{MAX_GREETING_LENGTH}
                  </span>
                </div>

                <Textarea
                  id="connect-greeting"
                  value={greeting}
                  onChange={(e) =>
                    setGreeting(e.target.value.slice(0, MAX_GREETING_LENGTH))
                  }
                  placeholder="Giới thiệu ngắn gọn về bản thân hoặc câu hỏi bạn muốn trao đổi..."
                  rows={4}
                  className="resize-none border-border bg-input/60 text-sm"
                />
              </div>

              {/* Quick greeting templates */}
              <div className="space-y-2">
                <p className="flex items-center gap-1.5 text-sm font-bold text-muted-foreground">
                  <Sparkles className="size-3.5 text-primary" />
                  Gợi ý lời chào nhanh
                </p>
                <div className="flex flex-col gap-2">
                  {GREETING_TEMPLATES.map((template, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setGreeting(template)}
                      className="cursor-pointer rounded-xl border border-border-soft bg-muted/45 px-3 py-2 text-left leading-relaxed text-accent-foreground transition-colors hover:border-primary/40 hover:bg-secondary/60 hover:text-foreground"
                    >
                      “{template}”
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <DialogFooter className="mx-0 mb-0 flex-row items-center justify-between gap-2 border-t border-border-soft bg-muted/40 px-6 py-3.5">
              <Button
                type="button"
                variant="outline"
                onClick={() => handleOpenChange(false)}
                className="h-10 rounded-xl px-5 font-bold"
              >
                Hủy
              </Button>
              <Button
                type="submit"
                disabled={!trimmedGreeting}
                className="h-10 rounded-xl px-5 font-bold"
              >
                Gửi lời chào
                <SendHorizonal className="size-4" />
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
