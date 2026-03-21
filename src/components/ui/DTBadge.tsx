import { cn } from "@/lib/utils";

interface DTBadgeProps {
  children: React.ReactNode;
  className?: string;
}

export default function DTBadge({ children, className }: DTBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-500 font-[var(--font-body)]",
        className
      )}
    >
      {children}
    </span>
  );
}
