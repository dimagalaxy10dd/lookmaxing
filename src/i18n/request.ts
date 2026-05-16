import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";
import en from "../../messages/en.json";
import ru from "../../messages/ru.json";

// Locales with their own translation files. Any other locale falls back to English.
const MESSAGES: Record<string, unknown> = { en, ru };

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  return {
    locale,
    messages: (MESSAGES[locale] ?? en) as typeof en,
  };
});
