import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Wordmark } from "@/components/wordmark";
import { Icon } from "@/components/funnel/icons";

const REPORT = ["strengths", "rank", "focus", "plan"];

export default async function OfferPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Offer");
  const tb = await getTranslations("Brand");

  return (
    <main className="flex flex-1 flex-col">
      <div className="border-b border-line">
        <div className="mx-auto flex max-w-xl items-center justify-center px-6 py-4">
          <Wordmark name={tb("name")} />
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-xl flex-1 flex-col px-6 py-12 sm:py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-muted">
          {t("eyebrow")}
        </p>
        <h1 className="mt-4 font-display text-3xl font-extrabold uppercase leading-[1.03] tracking-tight sm:text-5xl">
          {t("title")}
        </h1>
        <p className="mt-6 border-l border-paper pl-4 text-lg leading-relaxed">
          {t("lead")}
        </p>

        <p className="mt-10 text-xs uppercase tracking-[0.18em] text-muted">
          {t("reportTitle")}
        </p>
        <ul className="mt-4 flex flex-col gap-3">
          {REPORT.map((r) => (
            <li
              key={r}
              className="flex items-center gap-3 border border-line bg-surface px-4 py-4"
            >
              <Icon name="check" className="h-5 w-5 shrink-0 text-paper" />
              <span className="font-medium">{t(`report.${r}`)}</span>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-sm leading-relaxed text-muted">{t("trust")}</p>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto max-w-xl px-6 py-5">
          <Link
            href="/sign-up"
            className="block w-full bg-paper py-4 text-center text-xs font-semibold uppercase tracking-[0.16em] text-ink transition hover:opacity-85"
          >
            {t("cta")}
          </Link>
        </div>
      </div>
    </main>
  );
}
