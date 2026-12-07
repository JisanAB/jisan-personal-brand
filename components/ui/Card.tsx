import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-2xl border border-ink/10 bg-white p-6 shadow-[0_2px_16px_rgba(18,33,26,0.06)] sm:p-8", className)}>
      {children}
    </div>
  );
}
