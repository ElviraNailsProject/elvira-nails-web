import { cookies } from "next/headers";
import Header from "../components/layout/Header";
import type { Metadata } from "next";
import { PublicAdminLink } from "@/cms/components/PublicAdminLink";
import ScrollReveal from "../components/effects/ScrollReveal";
import { cormorant, manrope } from "../fonts";
import "../globals.css";

const SUPPORTED_LOCALES = ["en", "nl", "ru", "uk"] as const;
type HtmlLocale = (typeof SUPPORTED_LOCALES)[number];

function htmlLang(value: string | undefined): HtmlLocale {
  return SUPPORTED_LOCALES.includes(value as HtmlLocale)
    ? (value as HtmlLocale)
    : "en";
}

export const metadata: Metadata = {
  title: "Elvira — Nail Studio & Education",
  description: "Nail studio and education in Leiderdorp.",
};

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const lang = htmlLang(cookieStore.get("locale")?.value);

  return (
    <html lang={lang} className={`${manrope.variable} ${cormorant.variable}`}>
      <body>
        <Header adminLink={<PublicAdminLink />} />
        <ScrollReveal />
        {children}
      </body>
    </html>
  );
}
