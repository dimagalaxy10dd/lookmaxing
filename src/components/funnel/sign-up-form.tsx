"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { Wordmark } from "@/components/wordmark";
import { AppleMark, GoogleMark } from "@/components/funnel/brand-marks";

const inputCls =
  "w-full border border-line bg-surface px-4 py-3.5 text-paper placeholder:text-muted focus:border-paper focus:outline-none";

export default function SignUpForm() {
  const t = useTranslations("SignUp");
  const tb = useTranslations("Brand");
  const router = useRouter();
  const go = () => router.push("/preview");

  return (
    <main className="flex flex-1 flex-col">
      <div className="border-b border-line">
        <div className="mx-auto flex max-w-md items-center justify-between px-6 py-4">
          <button
            onClick={() => router.push("/offer")}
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
          <span className="w-12" />
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-md flex-1 flex-col px-6 py-12 sm:py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-muted">
          {t("eyebrow")}
        </p>
        <h1 className="mt-4 font-display text-3xl font-extrabold uppercase leading-[1.05] tracking-tight sm:text-4xl">
          {t("title")}
        </h1>
        <p className="mt-3 text-muted">{t("subtitle")}</p>

        <div className="mt-8 flex flex-col gap-3">
          <button
            onClick={go}
            className="flex w-full cursor-pointer items-center justify-center gap-3 border border-line py-3.5 text-sm font-medium transition hover:border-paper"
          >
            <GoogleMark className="h-5 w-5" />
            {t("google")}
          </button>
          <button
            onClick={go}
            className="flex w-full cursor-pointer items-center justify-center gap-3 border border-line py-3.5 text-sm font-medium transition hover:border-paper"
          >
            <AppleMark className="h-5 w-5" />
            {t("apple")}
          </button>
        </div>

        <div className="my-6 flex items-center gap-4">
          <span className="h-px flex-1 bg-line" />
          <span className="text-xs uppercase tracking-[0.15em] text-muted">
            {t("or")}
          </span>
          <span className="h-px flex-1 bg-line" />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            go();
          }}
          className="flex flex-col gap-3"
        >
          <input
            type="email"
            required
            autoComplete="email"
            placeholder={t("email")}
            className={inputCls}
          />
          <input
            type="password"
            required
            autoComplete="new-password"
            placeholder={t("password")}
            className={inputCls}
          />
          <button
            type="submit"
            className="mt-2 w-full cursor-pointer bg-paper py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ink transition hover:opacity-85"
          >
            {t("submit")}
          </button>
        </form>

        <p className="mt-6 text-center text-xs leading-relaxed text-muted">
          {t("legal")}
        </p>
      </div>
    </main>
  );
}
