import { setRequestLocale } from "next-intl/server";
import PotentialPreview from "@/components/funnel/potential-preview";

export default async function PreviewPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <PotentialPreview />;
}
