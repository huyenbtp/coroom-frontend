"use client";

import { useState } from "react";
import { useRouter, useSearchParams, } from "next/navigation";
import { cn, updateQueryParams } from "@/lib/utils";
import { Search } from "lucide-react";
import { Input } from "../ui/input";
//import { Button } from "../ui/button";

interface SearchBarProps {
  placeholder?: string;
  willUpdateQuery?: boolean;
  onChange?: (query: string) => void;
  onSearch?: (query: string) => void;
  className?: string;
}

export default function SearchBar({ placeholder = "Tìm kiếm..", willUpdateQuery, onChange, onSearch, className }: SearchBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [value, setValue] = useState(willUpdateQuery ? (searchParams.get("q") ?? "") : "");

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      if (willUpdateQuery) {
        const newQuery = updateQueryParams(searchParams, {
          q: value,
          page: 1, // reset page khi search
        });

        router.push(`?${newQuery}`);
      } else if (onSearch) {
        onSearch(value);
      }
    }
  };

  return (
    <div className={cn("overflow-hidden bg-search-bar flex items-center p-0 sm:p-1 pl-4 sm:pl-6 rounded-full", className)}>
      <Search className="w-5 h-5" />
      <Input
        placeholder={placeholder}
        value={value}
        onChange={(e) => {
          if (onChange) onChange(e.target.value);
          setValue(e.target.value)
        }}
        onKeyDown={handleKeyDown}
        className="h-10 bg-transparent text-sm md:text-base border-none focus-visible:border-none focus-visible:ring-0"
      />
      {/*
      <Button
        className="hidden sm:flex rounded-full text-base font-bold px-7 py-6"
        onClick={() => { if (onSearch) onSearch(value) }}
      >
        Tìm kiếm
      </Button>
      */}
    </div>
  );
}