import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Wordmark } from "@/components/wordmark";
import { Icon } from "@/components/funnel/icons";

export default async function SuccessPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Success");
  const tb = await getTranslations("Brand");

  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <div className="mb-8 flex h-20 w-20 items-center justify-center border border-paper">
        <Icon name="check" className="h-9 w-9 text-paper" />
      </div>
      <Wordmark name={tb("name")} className="mb-8" />
      <h1 className="max-w-md font-display text-3xl font-extrabold uppercase leading-[1.05] tracking-tight sm:text-4xl">
        {t("title")}
      </h1>
      <p className="mt-4 max-w-md leading-relaxed text-muted">{t("text")}</p>
      <p className="mt-8 max-w-sm border border-line bg-surface px-4 py-3 text-xs text-muted">
        {t("note")}
      </p>
      <Link
        href="/"
        className="mt-8 bg-paper px-9 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ink transition hover:opacity-85"
      >
        {t("cta")}
      </Link>
    </main>
  );
}
