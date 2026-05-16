import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Wordmark } from "@/components/wordmark";
import { QuizTimer } from "@/components/funnel/quiz-timer";
import { FaceFocus } from "@/components/funnel/face-focus";
import { TOTAL_STEPS } from "@/lib/quiz";

export default async function ScanStartPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Insight");
  const tb = await getTranslations("Brand");

  return (
    <main className="flex flex-1 flex-col">
      <div className="border-b border-line">
        <div className="mx-auto flex max-w-xl items-center justify-between px-6 py-4">
          <Link
            href={`/quiz/${TOTAL_STEPS}`}
            className="flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-muted transition hover:text-paper"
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
          </Link>
          <Wordmark name={tb("name")} />
          <QuizTimer />
        </div>
        <div className="h-px w-full bg-line">
          <div className="h-full bg-paper" style={{ width: "88%" }} />
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center px-6 py-12 text-center">
        <FaceFocus className="w-44 sm:w-52" />
        <p className="mt-8 text-xs uppercase tracking-[0.22em] text-muted">
          {t("eyebrow")}
        </p>
        <p className="mt-3 font-display text-[5.5rem] font-extrabold leading-none tracking-[-0.03em] sm:text-[7rem]">
          {t("stat")}
        </p>
        <p className="mt-5 max-w-sm text-lg leading-relaxed">{t("claim")}</p>
        <Link
          href="/scan/face"
          className="mt-9 bg-paper px-9 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ink transition hover:opacity-85"
        >
          {t("cta")}
        </Link>
        <p className="mt-6 max-w-xs text-xs leading-relaxed text-muted/70">
          {t("source")}
        </p>
      </div>
    </main>
  );
}
