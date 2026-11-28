"use client";

import { useEffect, useId, useRef, useState } from "react";

export const HEADER_LOCALES = [
  { code: "en" },
  { code: "nl" },
  { code: "ru" },
  { code: "uk" },
] as const;

export type LocaleCode = (typeof HEADER_LOCALES)[number]["code"];

type LanguageSwitcherProps = {
  current: LocaleCode;
  onChange: (next: LocaleCode) => void;
  hasSolidBackground: boolean;
};

export default function LanguageSwitcher({
  current,
  onChange,
  hasSolidBackground,
}: LanguageSwitcherProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const triggerColor = hasSolidBackground
    ? "text-header-ink"
    : "text-header-on-photo";

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Change language"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        className={[
          "inline-flex h-10 w-10 items-center justify-center",
          "transition-colors duration-200 hover:text-header-accent",
          triggerColor,
        ].join(" ")}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
        </svg>
      </button>

      {open && (
        <ul
          id={listboxId}
          role="listbox"
          aria-label="Language"
          className={[
            "absolute right-0 top-full z-50 mt-2 min-w-24 overflow-hidden rounded-md",
            "border border-header-ink/8 bg-header-solid-bg shadow-lg",
          ].join(" ")}
        >
          {HEADER_LOCALES.map((locale) => {
            const isActive = locale.code === current;
            return (
              <li key={locale.code} role="option" aria-selected={isActive}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(locale.code);
                    setOpen(false);
                  }}
                  className={[
                    "block w-full px-4 py-2.5 text-left",
                    "font-sans text-[12px] font-medium uppercase tracking-[0.12em]",
                    "transition-colors duration-150",
                    isActive
                      ? "bg-header-ink/5 text-header-accent"
                      : "text-header-ink hover:bg-header-ink/8",
                  ].join(" ")}
                >
                  {locale.code}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
