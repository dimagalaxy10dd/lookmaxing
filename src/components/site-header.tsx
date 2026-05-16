import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Wordmark } from "@/components/wordmark";
import { LocaleSwitch } from "@/components/locale-switch";
import { CtaLink } from "@/components/cta-link";

export async function SiteHeader() {
  const t = await getTranslations();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" aria-label={t("Brand.name")}>
          <Wordmark name={t("Brand.name")} />
        </Link>
        <div className="flex items-center gap-4 sm:gap-6">
          <a
            href="#how-it-works"
            className="hidden text-xs uppercase tracking-[0.15em] text-muted transition hover:text-paper sm:block"
          >
            {t("Nav.howItWorks")}
          </a>
          <LocaleSwitch />
          <CtaLink href="/quiz/1" size="sm">
            {t("Nav.cta")}
          </CtaLink>
        </div>
      </div>
    </header>
  );
}
