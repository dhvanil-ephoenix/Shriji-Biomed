"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { Check, ChevronDown } from "./icons";

export type SelectOption = { value: string; label: string };

type Props = {
  id?: string;
  name: string;
  options: SelectOption[];
  defaultValue?: string;
  className?: string;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
};

/**
 * Themed dropdown (WAI-ARIA select-only combobox pattern) replacing the
 * native <select>: pill trigger, rounded list, brand-red tick on the chosen
 * option. Keyboard: Enter/Space/Arrow keys open; Arrow keys, Home/End and
 * type-ahead move; Enter/Space pick; Escape/Tab close. The value submits with
 * the form through a hidden input.
 */
export function Select({ id, name, options, defaultValue = "", className, ...aria }: Props) {
  const listId = useId();
  const [value, setValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const typed = useRef({ text: "", at: 0 });
  const selected = options.find((o) => o.value === value) ?? options[0];

  // Close on outside click.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, [open]);

  // Keep the active option in view while moving with the keyboard.
  useEffect(() => {
    if (open) document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [open, active, listId]);

  const show = () => {
    setActive(Math.max(0, options.indexOf(selected)));
    setOpen(true);
  };
  const pick = (i: number) => {
    setValue(options[i].value);
    setOpen(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = options.length - 1;
    if (!open) {
      if (["Enter", " ", "ArrowDown", "ArrowUp"].includes(e.key)) {
        e.preventDefault();
        show();
      }
      return;
    }
    const moves: Record<string, number> = { ArrowDown: Math.min(last, active + 1), ArrowUp: Math.max(0, active - 1), Home: 0, End: last };
    if (e.key in moves) {
      e.preventDefault();
      setActive(moves[e.key]);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      pick(active);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === "Tab") {
      setOpen(false);
    } else if (e.key.length === 1) {
      // Type-ahead: jump to the first option starting with what was typed recently.
      const now = Date.now();
      typed.current = { text: (now - typed.current.at < 600 ? typed.current.text : "") + e.key.toLowerCase(), at: now };
      const hit = options.findIndex((o) => o.label.toLowerCase().startsWith(typed.current.text));
      if (hit >= 0) setActive(hit);
    }
  };

  return (
    <div ref={rootRef} className={cn("relative min-w-0", className)}>
      <input type="hidden" name={name} value={value} />
      <button
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        className="flex h-10 w-full min-w-0 items-center justify-between gap-3 rounded-full bg-white px-4 text-left text-[13px] text-ink ring-1 ring-line focus-visible:outline-2 focus-visible:outline-ink aria-invalid:outline-2 aria-invalid:outline-brand-red"
        {...aria}
      >
        <span className="min-w-0 flex-1 truncate">{selected?.label}</span>
        <ChevronDown className={cn("shrink-0 text-xs text-muted transition-transform duration-200", open && "rotate-180")} />
      </button>
      {open && (
        <ul
          id={listId}
          role="listbox"
          tabIndex={-1}
          data-lenis-prevent=""
          className="absolute inset-x-0 top-[calc(100%+6px)] z-20 max-h-72 overflow-y-auto overscroll-contain rounded-2xl bg-white p-1.5 shadow-[0_18px_40px_-16px_rgb(0_0_0/0.25)] ring-1 ring-line"
        >
          {options.map((o, i) => (
            <li
              key={o.value || "__any"}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={o.value === value}
              onPointerMove={() => setActive(i)}
              onClick={() => pick(i)}
              className={cn(
                "flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 text-[13px] leading-5 text-ink",
                i === active && "bg-pill",
              )}
            >
              <span>{o.label}</span>
              {o.value === value && <Check className="shrink-0 text-xs text-brand-red" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
