import { cn } from "cn";

type LevelItem = {
  level: number;
  label: string;
  description: string;
}

interface LevelSelectProps {
  options: readonly LevelItem[];
  selectedLevel: number;
  onSelect: (level: number) => void;
  disabled?: boolean;
}

export default function LevelSelect({
  options,
  selectedLevel,
  onSelect,
  disabled = false,
}: LevelSelectProps) {
  return (
    <div className="grid grid-cols-5 gap-2">
      {options.map((item) => {
        const isSelected = selectedLevel === item.level;
        const isFilled = item.level <= selectedLevel;
        return (
          <button
            key={item.level}
            type="button"
            disabled={disabled}
            aria-pressed={isSelected}
            onClick={() => onSelect(item.level)}
            className={cn(
              "flex cursor-pointer flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-center transition-all",
              isSelected
                ? "border-primary bg-primary text-primary-foreground shadow-sm"
                : isFilled
                  ? "border-primary/40 bg-secondary/70 text-primary-dark hover:border-primary"
                  : "border-border-soft bg-input text-muted-foreground hover:border-primary/40 hover:text-foreground"
            )}
          >
            <span className="text-base font-extrabold">
              {item.level}
            </span>
            <span className="hidden text-[11px] leading-tight font-semibold sm:block">
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}