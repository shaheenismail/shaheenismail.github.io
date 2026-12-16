import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

interface BadgeProps {
  children: ReactNode;
  tone?: "neutral" | "blue" | "violet" | "cyan";
  className?: string;
}

const tones = {
  neutral: "border-line bg-ink-800/60 text-fg-muted",
  blue: "border-brand-blue/30 bg-brand-blue/10 text-brand-blue",
  violet: "border-brand-violet/30 bg-brand-violet/10 text-brand-violet",
  cyan: "border-brand-cyan/30 bg-brand-cyan/10 text-brand-cyan",
};

export function Badge({ children, tone = "neutral", className }: BadgeProps) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium", tones[tone], className)}>
      {children}
    </span>
  );
}
