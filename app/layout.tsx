import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import AppToaster from "@/components/shared/app-toaster";
import Footer from "@/components/shared/footer";
import Navbar from "@/components/shared/navbar";
import { arabicFont, montserrat } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Expert Medical | Redefining Excellence in Healthcare",
  description:
    "Experience a new standard of bespoke medical care where clinical precision meets uncompromising luxury.",
  icons: { icon: "/logo.svg" },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  const messages = await getMessages();
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={dir} className={`${montserrat.variable} ${arabicFont.variable}`}>
      <body className="antialiased">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <AppToaster dir={dir} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
