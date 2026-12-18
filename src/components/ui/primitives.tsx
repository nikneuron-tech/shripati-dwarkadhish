import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "soft" | "whatsapp" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const variants = {
      primary:
        "btn-gold-gradient text-[#1A1108] shadow-[0_6px_24px_-4px_rgba(240,196,101,0.35)] hover:-translate-y-px active:scale-[0.98]",
      secondary:
        "bg-[#1D150F] text-[#FAF3E3] border border-[#E5AA42]/45 hover:bg-[#2A1E15] hover:border-[#F0C465] active:scale-[0.98]",
      soft:
        "bg-[#E5AA42]/15 text-[#F0C465] border border-[#E5AA42]/30 hover:bg-[#E5AA42]/25 active:scale-[0.98]",
      whatsapp:
        "bg-[#1F8E49] text-white hover:bg-[#19773C] hover:-translate-y-px shadow-sm active:scale-[0.98]",
      ghost:
        "text-[#F0C465] hover:underline underline-offset-4 bg-transparent",
    };

    const sizes = {
      sm: "h-10 px-4 text-xs rounded-full",
      md: "h-11 px-5 text-sm rounded-full",
      lg: "h-12 px-7 text-[15px] rounded-full",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C465] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0A07] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {isLoading ? "Opening WhatsApp…" : children}
      </button>
    );
  }
);
Button.displayName = "Button";

export function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  variant?: "default" | "veg" | "jain" | "gold" | "live" | "outline";
}) {
  const variants = {
    default: "bg-[#E5AA42]/15 text-[#F0C465] border-[#E5AA42]/35",
    veg: "bg-[#2E9B5B]/15 text-[#6EE7A0] border-[#2E9B5B]/40",
    jain: "bg-[#F0C465]/15 text-[#FCE39D] border-[#F0C465]/35",
    gold: "bg-[#F0C465]/15 text-[#FCE39D] border-[#F0C465]/35",
    live: "bg-[#2E9B5B]/15 text-[#6EE7A0] border-[#2E9B5B]/40",
    outline: "bg-[#1D150F] text-[#DFD2BE] border-[#E5AA42]/25",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-[16px] border border-[#E5AA42]/22 bg-[#1D150F] text-[#FAF3E3] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)] transition-all duration-150",
        className
      )}
      {...props}
    />
  );
}

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "flex h-12 w-full rounded-[10px] border border-[#E5AA42]/35 bg-[#140E09] px-3.5 py-2 text-base text-[#FAF3E3] placeholder:text-[#9A8873] focus:outline-none focus:ring-2 focus:ring-[#F0C465] focus:border-[#F0C465] transition-colors",
      className
    )}
    {...props}
  />
));
Input.displayName = "Input";
