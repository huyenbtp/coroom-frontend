import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export default function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "max-w-xl mx-auto flex flex-col items-center justify-center rounded-2xl border border-dashed border-border-soft bg-card px-6 py-20 text-center",
        className,
      )}
    >
      {icon && <div className="mb-6 text-muted-foreground">{icon}</div>}
      <p className="text-lg font-bold text-foreground">{title}</p>
      {description && (
        <p className="mt-3 max-w-md text-sm text-accent-foreground">
          {description}
        </p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
