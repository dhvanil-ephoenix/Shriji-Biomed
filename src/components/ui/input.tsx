import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-10 w-full rounded-full bg-white px-4 text-[13px] text-ink ring-1 ring-line placeholder:text-muted focus-visible:outline-2 focus-visible:outline-ink aria-invalid:outline-2 aria-invalid:outline-brand-red",
        className,
      )}
      {...props}
    />
  );
}
