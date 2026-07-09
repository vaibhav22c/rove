"use client";

import { useSession } from "next-auth/react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function Header({ title }: { title: string }) {
  const { data: session } = useSession();
  const initials = session?.user?.name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase() || "HR";

  return (
    <header className="flex h-16 items-center justify-between border-b border-border/80 px-8 bg-card/40 backdrop-blur-md sticky top-0 z-20">
      <h1 className="text-base font-semibold tracking-tight text-foreground">{title}</h1>
      <div className="flex items-center gap-4">
        {session?.user && (
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-muted-foreground hidden sm:inline-block">
              {session.user.name}
            </span>
            <Avatar className="h-7 w-7 border border-border">
              <AvatarFallback className="text-[10px] font-bold bg-primary/5 text-primary">
                {initials}
              </AvatarFallback>
            </Avatar>
          </div>
        )}
      </div>
    </header>
  );
}
