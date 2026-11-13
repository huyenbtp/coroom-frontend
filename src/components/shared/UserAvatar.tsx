"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Props {
  imageUrl?: string;
  fallback: string;
  onClick?: () => void;
}

export function UserAvatar({ imageUrl, fallback, onClick }: Props) {
  return (
    <Avatar
      className="size-8 sm:size-10"
      onClick={() => { if (onClick) onClick() }}
    >
      <AvatarImage src={imageUrl || undefined} />
      <AvatarFallback className="bg-primary font-semibold text-primary-foreground">
        {fallback}
      </AvatarFallback>
    </Avatar>
  );
}