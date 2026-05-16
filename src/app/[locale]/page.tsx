import { getTranslations, setRequestLocale } from "next-intl/server";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { HeroTransform } from "@/components/hero-transform";
import { CtaLink } from "@/components/cta-link";

const ANALYSIS_ITEMS = [
  "jawline",
  "symmetry",
  "skin",
  "eyes",
  "hair",
  "posture",
] as const;

const TRANSFORMS = [
  { before: "6.1", after: "8.7" },
  { before: "5.8", after: "9.0" },
  { before: "6.5", after: "8.9" },
] as const;

const REVIEWS = ["1", "2", "3"] as const;

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        {/* HERO */}
        <section>
          <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-24 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10 lg:pt-20">
            <div>
              <span className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-muted">
                <span className="h-px w-10 bg-muted" />
                {t("Hero.eyebrow")}
              </span>
              <h1 className="mt-7 font-display text-[2.7rem] font-extrabold uppercase leading-[0.95] tracking-[-0.02em] sm:text-7xl">
                {t("Hero.titleTop")} {t("Hero.titleAccent")}
              </h1>
              <p className="mt-7 max-w-md text-lg leading-relaxed text-muted">
                {t("Hero.subhead")}
              </p>
              <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <CtaLink href="/quiz/1" emphasis>
                  {t("Hero.cta")}
                </CtaLink>
                <span className="text-xs uppercase tracking-[0.14em] text-muted">
                  {t("Hero.ctaNote")}
                </span>
              </div>
              <div className="mt-10 flex items-center gap-3 border-t border-line pt-6">
                <Stars />
                <span className="text-xs uppercase tracking-[0.12em] text-muted">
                  {t("Hero.rating")}
                </span>
              </div>
            </div>

            <HeroTransform />
          </div>
        </section>

        {/* BEFORE / AFTER */}
        <section className="border-t border-line">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <SectionHead
              eyebrow={t("BeforeAfter.eyebrow")}
              title={t("BeforeAfter.title")}
            />
            <p className="mt-4 max-w-md text-muted">{t("BeforeAfter.subtitle")}</p>
            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {TRANSFORMS.map((tr, i) => (
                <div key={i} className="grid grid-cols-2 border border-line">
                  <TransformHalf
                    label={t("BeforeAfter.before")}
                    score={tr.before}
                  />
                  <TransformHalf
                    label={t("BeforeAfter.after")}
                    score={tr.after}
                    after
                  />
                </div>
              ))}
            </div>
            <div className="mt-12 flex justify-center">
              <CtaLink href="/quiz/1" emphasis>
                {t("Hero.cta")}
              </CtaLink>
            </div>
          </div>
        </section>

        {/* ANALYSIS */}
        <section className="border-t border-line">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <SectionHead
              eyebrow={t("Analysis.eyebrow")}
              title={t("Analysis.title")}
            />
            <div className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {ANALYSIS_ITEMS.map((item, i) => (
                <div key={item} className="bg-ink p-8">
                  <span className="text-xs uppercase tracking-[0.2em] text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold uppercase tracking-tight">
                    {t(`Analysis.items.${item}.title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {t(`Analysis.items.${item}.text`)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROOF */}
        <section className="border-t border-line">
          <div className="mx-auto max-w-6xl px-6 py-24 text-center">
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-extrabold uppercase leading-[1.02] tracking-tight sm:text-5xl">
              {t("Proof.title")}
            </h2>
            <div className="mt-16 grid gap-px border border-line bg-line sm:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div key={n} className="bg-ink px-6 py-12">
                  <p className="font-display text-5xl font-extrabold tracking-tight sm:text-6xl">
                    {t(`Proof.stat${n}Value`)}
                  </p>
                  <p className="mt-3 text-xs uppercase tracking-[0.16em] text-muted">
                    {t(`Proof.stat${n}Label`)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BLOGGER */}
        <section className="border-t border-line">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <div className="border border-line bg-surface p-8 sm:p-12">
              <span className="text-xs uppercase tracking-[0.22em] text-muted">
                {t("Blogger.eyebrow")}
              </span>
              <p className="mt-6 max-w-2xl font-display text-xl font-bold leading-snug sm:text-2xl">
                «{t("Blogger.quote")}»
              </p>
              <div className="mt-8 flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-line bg-ink font-display text-sm font-bold">
                  AV
                </span>
                <div>
                  <p className="font-medium">{t("Blogger.name")}</p>
                  <p className="text-sm text-muted">{t("Blogger.handle")}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section className="border-t border-line">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <SectionHead eyebrow={t("Reviews.ratingLine")} title={t("Reviews.title")} />
            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {REVIEWS.map((n) => (
                <div key={n} className="border border-line bg-surface p-6">
                  <Stars />
                  <p className="mt-3 text-sm leading-relaxed">
                    {t(`Reviews.items.${n}.text`)}
                  </p>
                  <p className="mt-4 text-xs uppercase tracking-[0.12em] text-muted">
                    {t(`Reviews.items.${n}.author`)} · {t(`Reviews.items.${n}.time`)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="border-t border-line">
          <div className="mx-auto max-w-6xl px-6 py-28 text-center">
            <h2 className="mx-auto max-w-3xl font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-[-0.02em] sm:text-6xl">
              {t("Cta.title")}
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-muted">{t("Cta.subhead")}</p>
            <div className="mt-10 flex flex-col items-center gap-3">
              <CtaLink href="/quiz/1" emphasis>
                {t("Cta.button")}
              </CtaLink>
              <span className="text-xs uppercase tracking-[0.14em] text-muted">
                {t("Cta.note")}
              </span>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function SectionHead({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="max-w-3xl">
      <span className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-muted">
        <span className="h-px w-10 bg-muted" />
        {eyebrow}
      </span>
      <h2 className="mt-5 font-display text-3xl font-extrabold uppercase leading-[1.02] tracking-tight sm:text-5xl">
        {title}
      </h2>
    </div>
  );
}

function Stars() {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 16 16" fill="#f4f4f5" aria-hidden="true">
          <path d="M8 1.5l1.8 3.9 4.2.5-3.1 2.9.8 4.2L8 11.4 4.3 13.4l.8-4.2L2 6.3l4.2-.5L8 1.5z" />
        </svg>
      ))}
    </div>
  );
}

function TransformHalf({
  label,
  score,
  after = false,
}: {
  label: string;
  score: string;
  after?: boolean;
}) {
  return (
    <div
      className={`relative flex aspect-[3/4] flex-col items-center justify-center ${
        after ? "border-l border-line bg-surface-2" : "bg-surface"
      }`}
    >
      <span className="absolute left-3 top-3 text-[10px] uppercase tracking-[0.14em] text-muted">
        {label}
      </span>
      <svg width="72" height="72" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="23" r="13" fill={after ? "#7c7c7c" : "#3c3c3c"} />
        <path
          d="M9 60c2-14 11-21 23-21s21 7 23 21z"
          fill={after ? "#7c7c7c" : "#3c3c3c"}
        />
      </svg>
      <span
        className={`absolute bottom-3 font-display text-lg font-extrabold tabular-nums ${
          after ? "text-paper" : "text-muted"
        }`}
      >
        {score}
      </span>
    </div>
  );
}
