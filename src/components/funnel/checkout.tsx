"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { Wordmark } from "@/components/wordmark";
import { Icon } from "@/components/funnel/icons";
import { AppleMark, GoogleMark, PayPalMark } from "@/components/funnel/brand-marks";

const BENEFITS = ["plan", "steps", "content", "trial"];
const FAQ = [1, 2, 3, 4];
const MARKS = ["Visa", "Mastercard", "PayPal", "Apple Pay", "Google Pay"];

function formatTime(s: number): string {
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function PayButton({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-full cursor-pointer items-center justify-center gap-2 border border-line bg-surface-2 py-3.5 text-sm font-semibold transition hover:border-paper"
    >
      {children}
    </button>
  );
}

export default function Checkout() {
  const t = useTranslations("Checkout");
  const tb = useTranslations("Brand");
  const router = useRouter();
  const [left, setLeft] = useState(600);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setLeft((v) => Math.max(0, v - 1)), 1000);
    return () => clearInterval(id);
  }, []);

  function pay() {
    if (processing) return;
    setProcessing(true);
    setTimeout(() => router.push("/checkout/success"), 1700);
  }

  return (
    <main className="flex flex-1 flex-col">
      <div className="border-b border-line">
        <div className="mx-auto flex max-w-xl items-center justify-center px-6 py-4">
          <Wordmark name={tb("name")} />
        </div>
        <div className="border-t border-line bg-surface">
          <div className="mx-auto flex max-w-xl items-center justify-between px-6 py-2 text-xs uppercase tracking-[0.12em]">
            <span className="text-muted">{t("offerStrip")}</span>
            <span className="tabular-nums text-paper">{formatTime(left)}</span>
          </div>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-xl flex-1 flex-col px-6 py-12 sm:py-14">
        <p className="text-xs uppercase tracking-[0.2em] text-muted">
          {t("eyebrow")}
        </p>
        <h1 className="mt-4 font-display text-3xl font-extrabold uppercase leading-[1.05] tracking-tight sm:text-4xl">
          {t("title")}
        </h1>
        <p className="mt-4 text-muted">{t("lead")}</p>

        {/* score now -> potential */}
        <div className="mt-7 flex items-center gap-3">
          <div className="flex-1 border border-line bg-surface px-4 py-4 text-center">
            <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
              {t("scoreNow")}
            </p>
            <p className="mt-1 font-display text-3xl font-extrabold tabular-nums text-muted">
              6.2
            </p>
          </div>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8a8a8a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h13M12 5l7 7-7 7" />
          </svg>
          <div className="flex-1 border border-paper bg-surface-2 px-4 py-4 text-center">
            <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
              {t("scorePotential")}
            </p>
            <p className="mt-1 font-display text-3xl font-extrabold tabular-nums text-paper">
              9.1
            </p>
          </div>
        </div>

        <ul className="mt-7 space-y-3">
          {BENEFITS.map((b) => (
            <li key={b} className="flex items-start gap-3 text-sm leading-relaxed">
              <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-paper" />
              {t(`benefits.${b}`)}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex items-center justify-between border border-line bg-surface px-4 py-3">
          <div>
            <p className="text-sm font-medium">{t("promoLabel")}</p>
            <p className="mt-0.5 text-xs text-muted">{t("promoSave")}</p>
          </div>
          <span className="bg-paper px-2.5 py-1 text-xs font-bold tabular-nums text-ink">
            −86%
          </span>
        </div>

        <div className="mt-4 border border-paper p-5">
          <div className="flex items-baseline justify-between">
            <span className="text-xs uppercase tracking-[0.16em] text-muted">
              {t("toPay")}
            </span>
            <span className="flex items-baseline gap-2">
              <span className="text-sm text-muted line-through">$6.99</span>
              <span className="font-display text-3xl font-extrabold tracking-tight">
                $0.99
              </span>
            </span>
          </div>

          {processing ? (
            <div className="mt-5 flex flex-col items-center gap-3 py-6">
              <span className="h-8 w-8 animate-ping border border-paper/50" />
              <span className="text-sm uppercase tracking-[0.14em] text-muted">
                {t("processing")}
              </span>
            </div>
          ) : (
            <div className="mt-5 flex flex-col gap-2.5">
              <PayButton onClick={pay}>
                <AppleMark className="h-4 w-4" />
                <span>Pay</span>
              </PayButton>
              <PayButton onClick={pay}>
                <GoogleMark className="h-4 w-4" />
                <span>Google&nbsp;Pay</span>
              </PayButton>
              <PayButton onClick={pay}>
                <PayPalMark className="h-4 w-auto" />
                <span>PayPal</span>
              </PayButton>
              <PayButton onClick={pay}>
                <Icon name="card" className="h-4 w-4" />
                <span>{t("payCard")}</span>
              </PayButton>
            </div>
          )}

          <p className="mt-4 flex items-center justify-center gap-2 text-xs text-muted">
            <Icon name="lock" className="h-3.5 w-3.5" />
            {t("secure")}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {MARKS.map((m) => (
            <span
              key={m}
              className="border border-line px-2.5 py-1 text-[10px] uppercase tracking-[0.1em] text-muted"
            >
              {m}
            </span>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted">{t("rating")}</p>

        <p className="mt-10 text-xs uppercase tracking-[0.18em] text-muted">
          {t("faqTitle")}
        </p>
        <div className="mt-3 border-t border-line">
          {FAQ.map((n, i) => {
            const open = openFaq === i;
            return (
              <div key={n} className="border-b border-line">
                <button
                  onClick={() => setOpenFaq(open ? null : i)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left text-sm font-medium"
                >
                  {t(`faq.q${n}`)}
                  <span
                    className={`shrink-0 text-lg leading-none text-muted transition-transform ${
                      open ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                {open && (
                  <p className="pb-4 text-sm leading-relaxed text-muted">
                    {t(`faq.a${n}`)}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
