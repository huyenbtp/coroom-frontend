import type { ReactNode } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
  retryLabel?: string;
  action?: ReactNode;
  className?: string;
}

export default function ErrorState({
  title = "Đã xảy ra lỗi",
  description = "Không thể tải dữ liệu lúc này. Vui lòng thử lại sau.",
  onRetry,
  retryLabel = "Thử lại",
  action,
  className,
}: ErrorStateProps) {
  return (
    <div
      className={cn(
        "max-w-xl mx-auto flex flex-col items-center justify-center rounded-2xl border border-dashed border-destructive/40 bg-destructive/5 px-6 py-20 text-center",
        className,
      )}
    >
      <AlertCircle className="mb-6 size-10 text-destructive" />
      <p className="text-base font-bold text-foreground">{title}</p>
      {description && (
        <p className="mt-3 max-w-md text-sm text-accent-foreground">
          {description}
        </p>
      )}
      {(onRetry || action) && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {onRetry && (
            <Button variant="outline" className="gap-2" onClick={onRetry}>
              <RefreshCw className="size-4" />
              {retryLabel}
            </Button>
          )}
          {action}
        </div>
      )}
    </div>
  );
}
