import type { TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "min-h-36 w-full resize-y rounded-3xl bg-white px-4 py-3 text-[13px] leading-5 text-ink ring-1 ring-line placeholder:text-muted focus-visible:outline-2 focus-visible:outline-ink aria-invalid:outline-2 aria-invalid:outline-brand-red",
        className,
      )}
      {...props}
    />
  );
}
