"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { Wordmark } from "@/components/wordmark";
import { Icon } from "@/components/funnel/icons";
import { QuizDurationBadge } from "@/components/funnel/quiz-timer";

const STEPS = ["proportions", "symmetry", "skin", "jawline", "compare"];
const DURATION = 4600;

function Stars() {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 16 16" fill="#f4f4f5" aria-hidden="true">
          <path d="M8 1.5l1.8 3.9 4.2.5-3.1 2.9.8 4.2L8 11.4 4.3 13.4l.8-4.2L2 6.3l4.2-.5L8 1.5z" />
        </svg>
      ))}
    </div>
  );
}

export default function Analyzing() {
  const t = useTranslations("Analyzing");
  const tb = useTranslations("Brand");
  const router = useRouter();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const startedAt = Date.now();
    const id = setInterval(() => {
      const p = Math.min(100, ((Date.now() - startedAt) / DURATION) * 100);
      setProgress(p);
      if (p >= 100) {
        clearInterval(id);
        setTimeout(() => router.push("/offer"), 500);
      }
    }, 50);
    return () => clearInterval(id);
  }, [router]);

  const activeIndex = STEPS.findIndex(
    (_, i) => progress < ((i + 1) / STEPS.length) * 100,
  );

  return (
    <main className="flex flex-1 flex-col">
      <div className="border-b border-line">
        <div className="mx-auto flex max-w-xl items-center justify-center px-6 py-4">
          <Wordmark name={tb("name")} />
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-xl flex-1 flex-col px-6 py-12 sm:py-16">
        <QuizDurationBadge />
        <p className="text-xs uppercase tracking-[0.2em] text-muted">
          {t("eyebrow")}
        </p>
        <h1 className="mt-4 font-display text-3xl font-extrabold uppercase leading-[1.05] tracking-tight sm:text-4xl">
          {t("title")}
        </h1>
        <p className="mt-3 text-muted">{t("subtitle")}</p>

        <div className="mt-8 flex items-center gap-3">
          <div className="h-1.5 flex-1 bg-line">
            <div className="h-full bg-paper" style={{ width: `${progress}%` }} />
          </div>
          <span className="w-10 text-right text-sm tabular-nums text-muted">
            {Math.round(progress)}%
          </span>
        </div>

        <ul className="mt-8 space-y-4">
          {STEPS.map((s, i) => {
            const done = progress >= ((i + 1) / STEPS.length) * 100;
            const active = i === activeIndex;
            return (
              <li key={s} className="flex items-center gap-3">
                <span
                  className={`flex h-6 w-6 items-center justify-center border ${
                    done
                      ? "border-paper bg-paper"
                      : active
                        ? "animate-pulse border-paper"
                        : "border-line"
                  }`}
                >
                  {done && <Icon name="check" className="h-3.5 w-3.5 text-ink" />}
                </span>
                <span className={done || active ? "text-paper" : "text-muted"}>
                  {t(`steps.${s}`)}
                </span>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 border border-line bg-surface p-5">
          <div className="flex items-center gap-2">
            <Stars />
            <span className="text-xs uppercase tracking-[0.12em] text-muted">
              Trustpilot
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed">{t("reviewText")}</p>
          <p className="mt-1 text-xs uppercase tracking-[0.12em] text-muted">
            {t("reviewAuthor")}
          </p>
        </div>
      </div>
    </main>
  );
}
