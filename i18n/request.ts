import { getRequestConfig } from "next-intl/server";
import { getActiveLocale } from "./locale";

export default getRequestConfig(async () => {
  const locale = await getActiveLocale();

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
