import { getTranslations } from "next-intl/server";
import { Wordmark } from "@/components/wordmark";

export async function SiteFooter() {
  const t = await getTranslations();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-3">
          <Wordmark name={t("Brand.name")} />
          <p className="max-w-xs text-sm text-muted">{t("Footer.tagline")}</p>
        </div>
        <div className="flex flex-col gap-4 sm:items-end">
          <nav className="flex gap-6 text-xs uppercase tracking-[0.15em] text-muted">
            <a href="#" className="transition hover:text-paper">
              {t("Footer.privacy")}
            </a>
            <a href="#" className="transition hover:text-paper">
              {t("Footer.terms")}
            </a>
            <a href="#" className="transition hover:text-paper">
              {t("Footer.contact")}
            </a>
          </nav>
          <p className="text-xs uppercase tracking-[0.12em] text-muted/70">
            © {year} {t("Brand.name")} — {t("Footer.rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
