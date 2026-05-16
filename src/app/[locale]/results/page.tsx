import { setRequestLocale } from "next-intl/server";
import Analyzing from "@/components/funnel/analyzing";

export default async function ResultsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Analyzing />;
}
