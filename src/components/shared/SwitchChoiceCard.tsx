import { cn } from "cn";
import { LucideIcon } from "lucide-react";

export default function SwitchChoiceCard({
  checked,
  onCheckedChange,
  title = "",
  checkedDescription = "Đang bật",
  unCheckedDescription = "Đang tắt",
  checkedIcon,
  unCheckedIcon,
  disabled = false,
  className = "",
  switchColor = "bg-primary"
}: {
  checked: boolean;
  onCheckedChange: () => void;
  title?: string;
  checkedDescription?: string;
  unCheckedDescription?: string;
  checkedIcon?: LucideIcon;
  unCheckedIcon?: LucideIcon;
  disabled?: boolean;
  className?: string;
  switchColor?: string;
}) {
  const CheckedIcon = checkedIcon ? checkedIcon : undefined;
  const UnCheckedIcon = unCheckedIcon ? unCheckedIcon : undefined;

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={onCheckedChange}
      className={cn(
        "flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-4 text-left transition-all",
        checked
          ? "border-primary bg-primary/5 ring-1 ring-primary"
          : "border-border-soft bg-input/60 hover:border-primary/40",
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <span
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-lg transition-colors",
            "bg-card text-accent-foreground border border-border-soft"
          )}
        >
          {CheckedIcon && checked ? (
            <CheckedIcon className="size-5" />
          ) : UnCheckedIcon && (
            <UnCheckedIcon className="size-5" />
          )}
        </span>

        <div className="space-y-0.5">
          <p className="text-sm font-bold text-foreground">
            {title}
          </p>
          <p className="text-xs text-muted-foreground">
            {checked
              ? checkedDescription
              : unCheckedDescription}
          </p>
        </div>
      </div>

      <span
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors",
          checked ? switchColor : "bg-border"
        )}
      >
        <span
          className={cn(
            "inline-block size-4.5 rounded-full bg-card transition-transform",
            checked ? "translate-x-5.5" : "translate-x-1"
          )}
        />
      </span>
    </button>
  );
}