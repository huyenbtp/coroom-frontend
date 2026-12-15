"use client";

import { useRef, useState } from "react";
import { AlertCircle, Loader2, XCircle } from "lucide-react";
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
import { cn } from "@/lib/utils";

const MAX_REASON_LENGTH = 1000;

const PRESET_REJECTION_REASONS = [
  "Thông tin phòng không đầy đủ hoặc chưa chính xác",
  "Hình ảnh mờ, không đúng thực tế hoặc thiếu ảnh phòng",
  "Giá thuê hoặc diện tích không hợp lý",
  "Địa chỉ không rõ ràng, không thể xác minh",
  "Tin đăng trùng lặp hoặc vi phạm quy định của Coroom",
];

interface RejectRoomDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  roomPublicId: string;
  roomTitle: string;
  isSubmitting: boolean;
  onConfirmReject: (reason: string) => void;
}

export function RejectRoomDialog({
  open,
  onOpenChange,
  roomPublicId,
  roomTitle,
  isSubmitting,
  onConfirmReject,
}: RejectRoomDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (isSubmitting) return;
        onOpenChange(nextOpen);
      }}
    >
      {open && (
        <RejectRoomDialogContent
          roomPublicId={roomPublicId}
          roomTitle={roomTitle}
          isSubmitting={isSubmitting}
          onCancel={() => onOpenChange(false)}
          onConfirmReject={onConfirmReject}
        />
      )}
    </Dialog>
  );
}

function RejectRoomDialogContent({
  roomPublicId,
  roomTitle,
  isSubmitting,
  onCancel,
  onConfirmReject,
}: {
  roomPublicId: string;
  roomTitle: string;
  isSubmitting: boolean;
  onCancel: () => void;
  onConfirmReject: (reason: string) => void;
}) {
  const [reason, setReason] = useState("");
  const [error, setError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const trimmedLength = reason.trim().length;

  const handleSelectPreset = (preset: string) => {
    setError(null);
    setReason((prev) => {
      const current = prev.trim();
      if (!current) return preset;
      if (current.includes(preset)) return prev;
      const combined = `${current}. ${preset}`;
      return combined.slice(0, MAX_REASON_LENGTH);
    });
    textareaRef.current?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = reason.trim();

    if (!trimmed) {
      setError("Vui lòng nhập lý do từ chối tin đăng.");
      textareaRef.current?.focus();
      return;
    }

    if (trimmed.length > MAX_REASON_LENGTH) {
      setError(
        `Lý do từ chối không được vượt quá ${MAX_REASON_LENGTH} ký tự.`,
      );
      textareaRef.current?.focus();
      return;
    }

    setError(null);
    onConfirmReject(trimmed);
  };

  return (
    <DialogContent
      className="flex flex-col gap-0 overflow-hidden p-0 sm:max-w-lg"
      showCloseButton={!isSubmitting}
    >
      <DialogHeader className="border-b border-border-soft px-6 py-4">
        <DialogTitle className="flex items-center gap-2 text-lg font-extrabold text-foreground">
          <XCircle className="size-5 text-destructive" />
          Từ chối tin đăng
        </DialogTitle>
        <DialogDescription className="text-xs sm:text-sm">
          Tin <strong className="text-foreground">#{roomPublicId}</strong> —{" "}
          {roomTitle}
        </DialogDescription>
      </DialogHeader>

      <form onSubmit={handleSubmit} noValidate>
        <div className="space-y-4 px-6 py-5">
          {/* Quick Presets */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-accent-foreground">
              Gợi ý lý do nhanh
            </p>
            <div className="flex flex-wrap gap-1.5">
              {PRESET_REJECTION_REASONS.map((preset) => {
                const isUsed = reason.includes(preset);
                return (
                  <button
                    key={preset}
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => handleSelectPreset(preset)}
                    className={cn(
                      "cursor-pointer rounded-full border px-2.5 py-1 text-left text-xs font-medium transition-colors disabled:opacity-50",
                      isUsed
                        ? "border-destructive/40 bg-destructive/10 text-destructive"
                        : "border-border-soft bg-muted/40 text-accent-foreground hover:bg-muted",
                    )}
                  >
                    + {preset}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mandatory Reason Input */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <Label
                htmlFor="reject-room-reason"
                className="text-sm font-bold text-foreground"
              >
                Lý do từ chối <span className="text-destructive">*</span>
              </Label>
              <span
                className={cn(
                  "text-xs font-medium",
                  trimmedLength > MAX_REASON_LENGTH
                    ? "text-destructive"
                    : "text-muted-foreground",
                )}
              >
                {reason.length}/{MAX_REASON_LENGTH}
              </span>
            </div>

            <Textarea
              ref={textareaRef}
              id="reject-room-reason"
              rows={4}
              maxLength={MAX_REASON_LENGTH}
              disabled={isSubmitting}
              aria-invalid={Boolean(error)}
              placeholder="Nhập lý do cụ thể để người đăng chỉnh sửa và gửi duyệt lại..."
              value={reason}
              onChange={(e) => {
                setReason(e.target.value);
                if (error && e.target.value.trim()) {
                  setError(null);
                }
              }}
              className="min-h-28 resize-y border-border bg-input/40 text-sm"
            />

            {error ? (
              <p
                role="alert"
                className="flex items-center gap-1.5 text-xs font-semibold text-destructive"
              >
                <AlertCircle className="size-3.5 shrink-0" />
                {error}
              </p>
            ) : (
              <p className="text-xs text-muted-foreground">
                Nội dung này sẽ được gửi lại cho chủ tin đăng.
              </p>
            )}
          </div>
        </div>

        <DialogFooter className="mx-0 mb-0 border-t border-border-soft bg-muted/40 px-6 py-4">
          <Button
            type="button"
            variant="outline"
            disabled={isSubmitting}
            onClick={onCancel}
          >
            Hủy
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="gap-1.5 bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Đang xử lý...
              </>
            ) : (
              <>
                <XCircle className="size-4" />
                Xác nhận từ chối
              </>
            )}
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  );
}
