"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Icon } from "@/components/funnel/icons";

const START_KEY = "quizStartedAt";
const DURATION_KEY = "quizDurationMs";

function format(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** Live, ticking timer shown in every funnel header. Pass stepIndex on the
 *  quiz so it resets at step 1; omit it on later screens to keep counting. */
export function QuizTimer({ stepIndex }: { stepIndex?: number }) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    let start = Number(sessionStorage.getItem(START_KEY));
    if (stepIndex === 1 || !start || Number.isNaN(start)) {
      start = Date.now();
      sessionStorage.setItem(START_KEY, String(start));
      if (stepIndex === 1) sessionStorage.removeItem(DURATION_KEY);
    }
    const tick = () => setElapsed((Date.now() - (start as number)) / 1000);
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [stepIndex]);

  return (
    <span className="flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] tabular-nums text-muted">
      <Icon name="clock" className="h-3.5 w-3.5" />
      {format(elapsed)}
    </span>
  );
}

/** Records the finished quiz duration. Call when the last quiz step is answered. */
export function recordQuizDuration() {
  const start = Number(sessionStorage.getItem(START_KEY));
  if (start && !Number.isNaN(start)) {
    sessionStorage.setItem(DURATION_KEY, String(Date.now() - start));
  }
}

/** Frozen total quiz time, shown after the quiz. */
export function QuizDurationBadge() {
  const t = useTranslations("Insight");
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const ms = Number(sessionStorage.getItem(DURATION_KEY));
    if (ms && !Number.isNaN(ms)) setTime(format(ms / 1000));
  }, []);

  if (!time) return null;

  return (
    <span className="mb-8 inline-flex items-center gap-2 border border-line px-3 py-1.5 text-xs uppercase tracking-[0.14em] tabular-nums text-muted">
      <Icon name="clock" className="h-3.5 w-3.5 text-paper" />
      {t("quizTime", { time })}
    </span>
  );
}
