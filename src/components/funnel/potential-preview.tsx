"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Wordmark } from "@/components/wordmark";
import { Icon } from "@/components/funnel/icons";

const PHOTO_KEY = "aesthetiq:photo:face:front";

function Silhouette() {
  return (
    <svg viewBox="0 0 64 82" className="h-3/4 w-auto" aria-hidden="true">
      <circle cx="32" cy="26" r="15" fill="#3c3c3c" />
      <path d="M8 76c2-16 12-24 24-24s22 8 24 24z" fill="#3c3c3c" />
    </svg>
  );
}

export default function PotentialPreview() {
  const t = useTranslations("Preview");
  const tb = useTranslations("Brand");
  const [photo, setPhoto] = useState<string | null>(null);

  useEffect(() => {
    setPhoto(localStorage.getItem(PHOTO_KEY));
  }, []);

  return (
    <main className="flex flex-1 flex-col">
      <div className="border-b border-line">
        <div className="mx-auto flex max-w-xl items-center justify-center px-6 py-4">
          <Wordmark name={tb("name")} />
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center px-6 py-12 text-center">
        <p className="text-xs uppercase tracking-[0.22em] text-muted">
          {t("eyebrow")}
        </p>
        <h1 className="mt-3 font-display text-3xl font-extrabold uppercase leading-[1.05] tracking-tight sm:text-4xl">
          {t("title")}
        </h1>

        <div className="mt-8 grid w-full grid-cols-2 gap-3">
          <div className="relative aspect-[3/4] overflow-hidden border border-line bg-surface">
            {photo ? (
              <div
                className="h-full w-full bg-cover bg-center"
                style={{
                  backgroundImage: `url(${photo})`,
                  filter: "saturate(0.92) contrast(0.96) brightness(1.03)",
                }}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <Silhouette />
              </div>
            )}
            <span className="absolute left-3 top-3 text-[10px] uppercase tracking-[0.14em] text-muted">
              {t("now")}
            </span>
            <span className="absolute bottom-3 left-1/2 -translate-x-1/2 font-display text-lg font-extrabold tabular-nums text-muted">
              6.2
            </span>
          </div>

          <div className="relative aspect-[3/4] overflow-hidden border border-paper bg-surface-2">
            {photo ? (
              <div
                className="h-full w-full bg-cover bg-center"
                style={{
                  backgroundImage: `url(${photo})`,
                  filter: "blur(16px) saturate(0.9)",
                }}
              />
            ) : (
              <div
                className="flex h-full w-full items-center justify-center"
                style={{ filter: "blur(10px)" }}
              >
                <Silhouette />
              </div>
            )}
            <div className="absolute inset-0 flex items-center justify-center bg-ink/45">
              <Icon name="lock" className="h-9 w-9 text-paper" />
            </div>
            <span className="absolute left-3 top-3 text-[10px] uppercase tracking-[0.14em] text-paper">
              {t("potential")}
            </span>
          </div>
        </div>

        <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
          {t("locked")}
        </p>

        <Link
          href="/checkout"
          className="mt-7 bg-paper px-9 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ink transition hover:opacity-85"
        >
          {t("cta")}
        </Link>
      </div>
    </main>
  );
}
