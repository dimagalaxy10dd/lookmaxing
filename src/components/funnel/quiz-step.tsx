"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { QUIZ_STEPS, TOTAL_STEPS } from "@/lib/quiz";
import { Wordmark } from "@/components/wordmark";
import { Icon } from "@/components/funnel/icons";
import { QuizTimer } from "@/components/funnel/quiz-timer";

function LevelMeter({ level }: { level: number }) {
  return (
    <span className="flex h-6 w-6 shrink-0 items-end gap-[3px]" aria-hidden="true">
      {[1, 2, 3, 4].map((n) => (
        <span
          key={n}
          className={n <= level ? "flex-1 bg-paper" : "flex-1 bg-line"}
          style={{ height: `${28 + n * 18}%` }}
        />
      ))}
    </span>
  );
}

export default function QuizStep({ stepIndex }: { stepIndex: number }) {
  const t = useTranslations("Quiz");
  const tb = useTranslations("Brand");
  const router = useRouter();
  const step = QUIZ_STEPS[stepIndex - 1];
  const [selected, setSelected] = useState<string | null>(null);
  const progress = Math.round((stepIndex / TOTAL_STEPS) * 100);
  const isGrid = step.layout === "grid";

  function goBack() {
    router.push(stepIndex > 1 ? `/quiz/${stepIndex - 1}` : "/");
  }

  function handleSelect(value: string) {
    if (selected) return;
    setSelected(value);
    setTimeout(() => {
      router.push(
        stepIndex >= TOTAL_STEPS ? "/scan/start" : `/quiz/${stepIndex + 1}`,
      );
    }, 320);
  }

  return (
    <main className="flex flex-1 flex-col">
      <div className="border-b border-line">
        <div className="mx-auto flex max-w-xl items-center justify-between px-6 py-4">
          <button
            onClick={goBack}
            className="flex cursor-pointer items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-muted transition hover:text-paper"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M10 12 6 8l4-4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {t("back")}
          </button>
          <Wordmark name={tb("name")} />
          <QuizTimer stepIndex={stepIndex} />
        </div>
        <div className="h-px w-full bg-line">
          <div
            className="h-full bg-paper transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-xl flex-1 flex-col px-6 py-12 sm:py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-muted">
          {t("stepLabel", { current: stepIndex, total: TOTAL_STEPS })}
        </p>
        <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-4xl">
          {t(`steps.${step.key}.title`)}
        </h1>
        <p className="mt-3 text-muted">{t(`steps.${step.key}.subtitle`)}</p>

        <div className={`mt-8 gap-3 ${isGrid ? "grid grid-cols-2" : "flex flex-col"}`}>
          {step.options.map((opt, i) => {
            const isSelected = selected === opt.value;
            const label = t(`steps.${step.key}.options.${opt.value}`);
            return (
              <button
                key={opt.value}
                onClick={() => handleSelect(opt.value)}
                className={`group flex cursor-pointer border text-left transition ${
                  isGrid
                    ? "flex-col items-center justify-center gap-3 py-8 text-center"
                    : "items-center gap-4 px-5 py-4"
                } ${
                  isSelected
                    ? "border-paper bg-surface-2"
                    : "border-line bg-surface hover:border-muted"
                }`}
              >
                {opt.icon ? (
                  <Icon
                    name={opt.icon}
                    className={
                      isGrid
                        ? "h-9 w-9 text-paper"
                        : "h-6 w-6 shrink-0 text-paper"
                    }
                  />
                ) : step.scale ? (
                  <LevelMeter level={i + 1} />
                ) : null}
                <span
                  className={`font-medium ${
                    isGrid
                      ? opt.icon
                        ? "text-base"
                        : "font-display text-2xl font-bold"
                      : "flex-1 text-base"
                  }`}
                >
                  {label}
                </span>
                {!isGrid && (
                  <svg
                    className="h-4 w-4 shrink-0 text-muted transition group-hover:text-paper"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>

        {step.hasFact && (
          <p className="mt-6 border-l border-paper pl-4 text-sm leading-relaxed text-muted">
            {t(`steps.${step.key}.fact`)}
          </p>
        )}
      </div>
    </main>
  );
}
