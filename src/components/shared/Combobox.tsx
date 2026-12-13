"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ComboboxItem {
  value: string | null;
  label: string;
  disabled?: boolean;
  raw?: unknown; // nguyên item để render tùy ý
}

interface ComboboxProps<T = unknown> {
  items: T[];
  selectedValue: string | null;
  selectedLabel?: string;
  onChange: (value: string | null) => void;

  // render UI
  getLabel: (item: T) => string;
  getValue: (item: T) => string;
  getDisabled?: (item: T) => boolean;

  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;

  // Server-side search & pagination support
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  shouldFilter?: boolean;
  isLoading?: boolean;
  footer?: React.ReactNode;

  // Custom render trong menu
  renderItem?: (item: T, isSelected: boolean) => React.ReactNode;

  disabled?: boolean;
  allowNull?: boolean; // có cho option “None” không
  nullLabel?: string;

  variant?:
    | "default"
    | "outline"
    | "link"
    | "destructive"
    | "secondary"
    | "ghost";
  classname?: string;
}

export default function Combobox<T>({
  items,
  selectedValue,
  selectedLabel,
  onChange,
  getLabel,
  getValue,
  getDisabled,
  placeholder = "Select...",
  searchPlaceholder = "Search...",
  emptyText = "No results found.",
  searchValue,
  onSearchChange,
  shouldFilter = true,
  isLoading = false,
  footer,
  renderItem,
  disabled,
  allowNull = false,
  nullLabel = "None",
  variant = "default",
  classname = "",
}: ComboboxProps<T>) {
  const [open, setOpen] = useState(false);

  const selectedItem =
    items.find((item) => getValue(item) === selectedValue) ?? null;

  const displayLabel = selectedItem
    ? getLabel(selectedItem)
    : selectedValue && selectedLabel
      ? selectedLabel
      : null;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant={variant}
          className={cn("w-full h-12 justify-between", classname)}
          disabled={disabled}
        >
          <span
            className={cn(
              "truncate font-normal",
              !displayLabel ? "text-muted-foreground" : "",
            )}
          >
            {displayLabel ?? placeholder}
          </span>
          <ChevronDown className="shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>

      <PopoverContent className="p-0">
        <Command shouldFilter={shouldFilter}>
          <CommandInput
            placeholder={searchPlaceholder}
            value={searchValue}
            onValueChange={onSearchChange}
          />
          <CommandList>
            {shouldFilter && <CommandEmpty>{emptyText}</CommandEmpty>}

            <CommandGroup>
              {/* Option None */}
              {allowNull && (
                <CommandItem
                  value="__all__"
                  onSelect={() => {
                    onChange(null);
                    setOpen(false);
                  }}
                >
                  <span>{nullLabel}</span>
                  {!selectedValue && <Check className="ml-auto h-4 w-4" />}
                </CommandItem>
              )}

              {!shouldFilter && isLoading && items.length === 0 ? (
                <div className="py-6 text-center text-sm text-muted-foreground">
                  Đang tải...
                </div>
              ) : !shouldFilter && items.length === 0 ? (
                <div className="py-6 text-center text-sm text-muted-foreground">
                  {emptyText}
                </div>
              ) : (
                items.map((item) => {
                  const value = getValue(item);
                  const label = getLabel(item);
                  const isSelected = selectedValue === value;
                  const isDisabled = getDisabled?.(item) ?? false;

                  return (
                    <CommandItem
                      key={value}
                      value={`${label} ${value}`}
                      disabled={isDisabled}
                      onSelect={() => {
                        onChange(value);
                        setOpen(false);
                      }}
                    >
                      {renderItem ? (
                        renderItem(item, isSelected)
                      ) : (
                        <>
                          <span>{label}</span>
                          {isSelected && <Check className="ml-auto h-4 w-4" />}
                        </>
                      )}
                    </CommandItem>
                  );
                })
              )}
            </CommandGroup>
          </CommandList>
          {footer}
        </Command>
      </PopoverContent>
    </Popover>
  );
}
