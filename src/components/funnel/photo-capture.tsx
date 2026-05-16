"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { Wordmark } from "@/components/wordmark";
import { Icon } from "@/components/funnel/icons";

type ScanType = "face" | "body";

const SHOTS: Record<ScanType, string[]> = {
  face: ["front", "left", "right"],
  body: ["side"],
};

const TIPS: Record<ScanType, string[]> = {
  face: ["lighting", "expression", "clean"],
  body: ["sideView", "posture", "clothing"],
};

const FLOW: Record<ScanType, { progress: string; back: string; next: string }> = {
  face: { progress: "92%", back: "/scan/start", next: "/scan/body" },
  body: { progress: "100%", back: "/scan/face", next: "/results" },
};

const STORAGE_PREFIX = "aesthetiq:photo:";
const CONSENT_KEY = "aesthetiq:consent";

/** Downscale + compress an uploaded image to a storable, softer data URL. */
function processImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("read"));
    reader.onload = () => {
      const img = document.createElement("img");
      img.onerror = () => reject(new Error("decode"));
      img.onload = () => {
        const max = 1100;
        let { width, height } = img;
        if (width > max || height > max) {
          const r = Math.min(max / width, max / height);
          width = Math.round(width * r);
          height = Math.round(height * r);
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("ctx"));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

const strokeProps = {
  stroke: "#f4f4f5",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function FrontFace({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 140" className={className} fill="none" aria-hidden="true" {...strokeProps}>
      <path d="M60 16c22 0 35 16 35 38 0 30-18 53-35 64C43 107 25 84 25 54c0-22 13-38 35-38Z" />
      <path d="M40 52q10-7 20 0M60 52q10-7 20 0" />
      <path d="M60 60v18q0 5 6 7" />
      <circle cx="50" cy="58" r="3" fill="#f4f4f5" stroke="none" />
      <circle cx="70" cy="58" r="3" fill="#f4f4f5" stroke="none" />
    </svg>
  );
}

function ProfileFace({ className, flip }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 120 140"
      className={className}
      fill="none"
      aria-hidden="true"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      {...strokeProps}
    >
      <path d="M54 14C70 12 84 22 89 40C91 48 90 54 88 60L103 70L87 77C89 82 89 87 87 92C85 100 82 106 79 110C72 116 62 117 54 115C44 113 37 108 33 100C26 86 23 60 27 40C30 24 40 16 54 14Z" />
      <path d="M63 47q8-3 14 1" />
      <circle cx="73" cy="57" r="2.6" fill="#f4f4f5" stroke="none" />
    </svg>
  );
}

function BodySide({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 210" className={className} fill="none" aria-hidden="true" {...strokeProps}>
      <circle cx="64" cy="34" r="15" />
      <path d="M78 30l7 4-7 4" />
      <path d="M64 49v62" />
      <path d="M64 66q10 20 6 42" />
      <path d="M64 111q10 30 10 70" />
      <path d="M64 111q-7 30-6 70" />
    </svg>
  );
}

function AngleSketch({ id, className }: { id: string; className?: string }) {
  if (id === "side") return <BodySide className={className} />;
  if (id === "front") return <FrontFace className={className} />;
  return <ProfileFace className={className} flip={id === "left"} />;
}

function HowToModal({ type, onClose }: { type: ScanType; onClose: () => void }) {
  const t = useTranslations("Scan");
  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-md overflow-y-auto border border-line bg-surface"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <span className="font-display text-sm font-bold uppercase tracking-wide">
            {t("howToTitle")}
          </span>
          <button
            onClick={onClose}
            className="cursor-pointer text-muted transition hover:text-paper"
            aria-label={t("howToClose")}
          >
            <Icon name="close" className="h-5 w-5" />
          </button>
        </div>

        <div className="px-6 py-6">
          <p className="border-l border-paper pl-4 text-[15px] leading-relaxed">
            {t(`${type}.howToLead`)}
          </p>
          <p className="mt-6 text-xs uppercase tracking-[0.16em] text-muted">
            {t(`${type}.howToIntro`)}
          </p>
          <div className="mt-3 flex justify-center gap-3">
            {SHOTS[type].map((id) => (
              <div key={id} className="flex flex-1 flex-col items-center">
                <div className="flex h-32 w-full items-center justify-center border border-line bg-ink">
                  <AngleSketch id={id} className="h-24 w-auto" />
                </div>
                <p className="mt-2 text-center text-[11px] uppercase tracking-[0.1em] text-muted">
                  {t(`${type}.shots.${id}`)}
                </p>
              </div>
            ))}
          </div>
          <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
            {TIPS[type].map((tip) => (
              <li key={tip} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-paper" />
                {t(`${type}.tips.${tip}`)}
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-line p-4">
          <button
            onClick={onClose}
            className="w-full cursor-pointer bg-paper py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ink transition hover:opacity-85"
          >
            {t("howToClose")}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function PhotoCapture({ type }: { type: ScanType }) {
  const t = useTranslations("Scan");
  const tb = useTranslations("Brand");
  const router = useRouter();
  const flow = FLOW[type];
  const shots = SHOTS[type];

  const [slotPhotos, setSlotPhotos] = useState<Record<string, string>>({});
  const [consent, setConsent] = useState(false);
  const [showHowTo, setShowHowTo] = useState(true);
  const [loadingSlot, setLoadingSlot] = useState<string | null>(null);

  const fileRef = useRef<HTMLInputElement>(null);
  const activeSlot = useRef<string | null>(null);

  // Restore locally saved photos + consent so they survive navigation.
  useEffect(() => {
    const restored: Record<string, string> = {};
    for (const id of SHOTS[type]) {
      const v = localStorage.getItem(`${STORAGE_PREFIX}${type}:${id}`);
      if (v) restored[id] = v;
    }
    setSlotPhotos(restored);
    setConsent(localStorage.getItem(CONSENT_KEY) === "1");
  }, [type]);

  function pickSlot(id: string) {
    activeSlot.current = id;
    fileRef.current?.click();
  }

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    const id = activeSlot.current;
    e.target.value = "";
    if (!file || !id) return;
    setLoadingSlot(id);
    try {
      const dataUrl = await processImage(file);
      setSlotPhotos((prev) => ({ ...prev, [id]: dataUrl }));
      try {
        localStorage.setItem(`${STORAGE_PREFIX}${type}:${id}`, dataUrl);
      } catch {
        /* storage full — keep it in memory at least */
      }
    } catch {
      /* ignore unreadable file */
    } finally {
      setLoadingSlot(null);
    }
  }

  function toggleConsent() {
    const next = !consent;
    setConsent(next);
    localStorage.setItem(CONSENT_KEY, next ? "1" : "0");
  }

  const done = shots.filter((id) => slotPhotos[id]).length;
  const ready = done === shots.length && consent;

  return (
    <main className="flex flex-1 flex-col">
      <div className="border-b border-line">
        <div className="mx-auto flex max-w-xl items-center justify-between px-6 py-4">
          <button
            onClick={() => router.push(flow.back)}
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
        <div className="h-px w-full bg-line">
          <div className="h-full bg-paper" style={{ width: flow.progress }} />
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-6 py-12">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-muted">
            {t(`${type}.eyebrow`)}
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-4xl">
            {t(`${type}.title`)}
          </h1>
          <p className="mx-auto mt-3 max-w-sm text-muted">{t(`${type}.subtitle`)}</p>
          <button
            onClick={() => setShowHowTo(true)}
            className="mt-5 border border-line px-3 py-2 text-xs uppercase tracking-[0.14em] text-muted transition hover:border-muted hover:text-paper"
          >
            {t("howTo")}
          </button>
        </div>

        <div className="mt-8 flex flex-col gap-3">
          {shots.map((id) => {
            const photo = slotPhotos[id];
            const filled = !!photo;
            const loading = loadingSlot === id;
            return (
              <button
                key={id}
                onClick={() => pickSlot(id)}
                className={`flex cursor-pointer items-center gap-4 border px-4 py-4 text-left transition hover:border-muted ${
                  filled ? "border-paper bg-surface-2" : "border-line bg-surface"
                }`}
              >
                <div className="relative h-[72px] w-[72px] shrink-0 overflow-hidden border border-line bg-ink">
                  {filled ? (
                    <div
                      className="h-full w-full bg-cover bg-center"
                      style={{
                        backgroundImage: `url(${photo})`,
                        filter: "saturate(0.92) contrast(0.96) brightness(1.03)",
                      }}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <AngleSketch id={id} className="h-12 w-auto opacity-30" />
                    </div>
                  )}
                  {filled && (
                    <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center bg-paper">
                      <Icon name="check" className="h-3.5 w-3.5 text-ink" />
                    </span>
                  )}
                </div>
                <div className="flex-1">
                  <div className="font-medium">{t(`${type}.shots.${id}`)}</div>
                  <div className="mt-0.5 text-sm text-muted">
                    {loading
                      ? t("slotProcessing")
                      : filled
                        ? t("slotFilled")
                        : t("slotEmpty")}
                  </div>
                </div>
                <Icon
                  name={filled ? "replace" : "upload"}
                  className="h-5 w-5 shrink-0 text-muted"
                />
              </button>
            );
          })}
          <p className="text-center text-xs uppercase tracking-[0.15em] text-muted">
            {t("uploadProgress", { done, total: shots.length })}
          </p>
        </div>

        <button
          onClick={toggleConsent}
          className="mt-7 flex cursor-pointer items-start gap-3 text-left"
        >
          <span
            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border transition ${
              consent ? "border-paper bg-paper" : "border-line"
            }`}
          >
            {consent && <Icon name="check" className="h-3.5 w-3.5 text-ink" />}
          </span>
          <span className="text-xs leading-relaxed text-muted">{t("consent")}</span>
        </button>

        <button
          onClick={() => ready && router.push(flow.next)}
          disabled={!ready}
          className="mt-6 w-full cursor-pointer bg-paper py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ink transition hover:opacity-85 disabled:cursor-not-allowed disabled:bg-surface-2 disabled:text-muted disabled:hover:opacity-100"
        >
          {t("continue")}
        </button>
      </div>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={onFile}
      />

      {showHowTo && <HowToModal type={type} onClose={() => setShowHowTo(false)} />}
    </main>
  );
}
