import { setRequestLocale } from "next-intl/server";
import PhotoCapture from "@/components/funnel/photo-capture";

export default async function BodyScanPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <PhotoCapture type="body" />;
}
