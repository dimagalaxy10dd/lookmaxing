"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { LOCALES } from "@/i18n/locales";
import { Icon } from "@/components/funnel/icons";

export function LocaleSwitch() {
  const pathname = usePathname();
  const active = useLocale();
  const [open, setOpen] = useState(false);
  const current = LOCALES.find((l) => l.code === active) ?? LOCALES[0];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex cursor-pointer items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-muted transition hover:text-paper"
        aria-label="Language"
      >
        <Icon name="globe" className="h-4 w-4" />
        {current.code}
      </button>

      {open && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute right-0 top-full z-50 mt-3 max-h-[60vh] w-52 overflow-y-auto border border-line bg-surface">
            {LOCALES.map((l) => (
              <Link
                key={l.code}
                href={pathname}
                locale={l.code}
                onClick={() => setOpen(false)}
                className={`block px-4 py-2.5 text-sm transition ${
                  l.code === active
                    ? "bg-surface-2 text-paper"
                    : "text-muted hover:bg-surface-2 hover:text-paper"
                }`}
              >
                {l.name}
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
