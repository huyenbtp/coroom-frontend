"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Props {
  src?: string;
  fallback?: string;
  onClick?: () => void;
  classname?: string;
}

function getInitials(name?: string): string {
  if (!name) return "?";
  return name
    .split(" ")
    .filter(Boolean)
    .slice(-2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function UserAvatar({ src, fallback = "coroom", onClick, classname = "" }: Props) {
  return (
    <Avatar
      className={classname}
      onClick={() => { if (onClick) onClick() }}
    >
      <AvatarImage src={src || undefined} />
      <AvatarFallback className="bg-primary font-semibold text-primary-foreground">
        {getInitials(fallback)}
      </AvatarFallback>
    </Avatar>
  );
}