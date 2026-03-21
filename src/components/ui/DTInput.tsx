"use client";

import { cn } from "@/lib/utils";

interface DTInputProps {
  label?: string;
  name: string;
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  className?: string;
  multiline?: boolean;
  rows?: number;
  required?: boolean;
}

export default function DTInput({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  className,
  multiline = false,
  rows = 4,
  required = false,
}: DTInputProps) {
  const inputStyles = cn(
    "w-full rounded-lg bg-neutral-100 px-4 py-3 text-neutral-900 placeholder:text-neutral-300 font-[var(--font-body)] text-base outline-none transition-all duration-200 focus:ring-2 focus:ring-primary-500 focus:bg-white border border-transparent focus:border-primary-200",
    className
  );

  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label
          htmlFor={name}
          className="text-sm font-medium text-neutral-700 font-[var(--font-body)]"
        >
          {label}
        </label>
      )}
      {multiline ? (
        <textarea
          id={name}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          rows={rows}
          required={required}
          className={cn(inputStyles, "resize-none")}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          className={inputStyles}
        />
      )}
    </div>
  );
}
