"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Props {
  src?: string;
  fallback: string;
  onClick?: () => void;
  classname?: string;
}

export function UserAvatar({ src, fallback, onClick, classname = "" }: Props) {
  return (
    <Avatar
      className={classname}
      onClick={() => { if (onClick) onClick() }}
    >
      <AvatarImage src={src || undefined} />
      <AvatarFallback className="bg-primary font-semibold text-primary-foreground">
        {fallback}
      </AvatarFallback>
    </Avatar>
  );
}