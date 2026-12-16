import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

type Variant = "primary" | "secondary" | "ghost";

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  external?: boolean;
  children: ReactNode;
}

const styles: Record<Variant, string> = {
  primary:
    "bg-linear-to-r from-brand-blue to-brand-violet text-white shadow-lg shadow-brand-blue/20 hover:brightness-110",
  secondary: "border border-line bg-ink-900 text-fg hover:border-brand-blue/60 hover:bg-ink-800",
  ghost: "text-fg-muted hover:text-fg",
};

export function Button({ variant = "primary", external, className, children, ...rest }: ButtonProps) {
  return (
    <a
      {...rest}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition",
        styles[variant],
        className,
      )}
    >
      {children}
    </a>
  );
}
