"use client";

import { cn } from "@/lib/utils";

type TextVariant =
  | "display-xl"
  | "display-lg"
  | "heading-lg"
  | "heading-md"
  | "heading-sm"
  | "body-lg"
  | "body-md"
  | "body-sm"
  | "label";

type TextElement = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";

interface DTTextProps {
  variant?: TextVariant;
  as?: TextElement;
  className?: string;
  children: React.ReactNode;
}

const variantStyles: Record<TextVariant, string> = {
  "display-xl":
    "font-[var(--font-display)] text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] text-neutral-900",
  "display-lg":
    "font-[var(--font-display)] text-4xl md:text-5xl font-bold leading-[1.15] text-neutral-900",
  "heading-lg":
    "font-[var(--font-display)] text-3xl md:text-4xl font-semibold leading-[1.2] text-neutral-900",
  "heading-md":
    "font-[var(--font-display)] text-2xl font-semibold leading-[1.3] text-neutral-900",
  "heading-sm":
    "font-[var(--font-display)] text-xl font-semibold leading-[1.3] text-neutral-900",
  "body-lg":
    "font-[var(--font-body)] text-lg font-normal leading-[1.6] text-neutral-500",
  "body-md":
    "font-[var(--font-body)] text-base font-normal leading-[1.6] text-neutral-500",
  "body-sm":
    "font-[var(--font-body)] text-sm font-normal leading-[1.5] text-neutral-400",
  label:
    "font-[var(--font-body)] text-xs font-medium leading-[1.4] uppercase tracking-wider text-neutral-400",
};

const defaultElement: Record<TextVariant, TextElement> = {
  "display-xl": "h1",
  "display-lg": "h2",
  "heading-lg": "h3",
  "heading-md": "h4",
  "heading-sm": "h5",
  "body-lg": "p",
  "body-md": "p",
  "body-sm": "p",
  label: "span",
};

export default function DTText({
  variant = "body-md",
  as,
  className,
  children,
}: DTTextProps) {
  const Component = as ?? defaultElement[variant];

  return (
    <Component className={cn(variantStyles[variant], className)}>
      {children}
    </Component>
  );
}
