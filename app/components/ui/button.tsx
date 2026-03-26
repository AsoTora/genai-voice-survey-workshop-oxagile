import * as React from "react";

import { cn } from "../../lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

const baseStyles =
  "inline-flex items-center justify-center rounded-full border px-5 py-3 text-sm font-semibold tracking-[0.08em] uppercase transition duration-200 disabled:cursor-not-allowed disabled:opacity-55";

const variants = {
  primary:
    "border-[var(--color-accent)] bg-[var(--color-accent)] text-white shadow-[0_14px_30px_rgba(31,143,106,0.22)] hover:-translate-y-0.5 hover:bg-[var(--color-accent-ink)]",
  secondary:
    "border-[var(--color-line)] bg-[var(--color-panel-strong)] text-[var(--color-ink)] hover:-translate-y-0.5 hover:border-[var(--color-accent)]",
  ghost:
    "border-transparent bg-transparent text-[var(--color-muted)] hover:text-[var(--color-ink)]",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", type = "button", ...props }, ref) => (
    <button
      className={cn(baseStyles, variants[variant], className)}
      ref={ref}
      type={type}
      {...props}
    />
  ),
);

Button.displayName = "Button";
