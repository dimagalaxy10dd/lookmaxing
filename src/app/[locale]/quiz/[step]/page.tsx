import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import QuizStep from "@/components/funnel/quiz-step";
import { QUIZ_STEPS } from "@/lib/quiz";

export function generateStaticParams() {
  return QUIZ_STEPS.map((_, i) => ({ step: String(i + 1) }));
}

export default async function QuizStepPage({
  params,
}: {
  params: Promise<{ locale: string; step: string }>;
}) {
  const { locale, step } = await params;
  setRequestLocale(locale);

  const stepIndex = Number(step);
  if (
    !Number.isInteger(stepIndex) ||
    stepIndex < 1 ||
    stepIndex > QUIZ_STEPS.length
  ) {
    notFound();
  }

  return <QuizStep stepIndex={stepIndex} />;
}
