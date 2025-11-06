import Navbar from "@/components/ui/NavBar";
import "../globals.css";
import LocaleToggle from "@/components/ui/LocaleToggle";
import { NextIntlClientProvider } from "next-intl";

type Props = {
  children: React.ReactNode;
  params: { locale: string };
};

export default async function LocaleLayout({ children, params }: Props) {
  // Required await due to Next.js 15 async params
  const { locale } = await params;

  const messages = (await import(`@/messages/${locale}.json`)).default;

  return (
    <html lang={locale}>
      <head>
        <link rel="stylesheet" href="https://use.typekit.net/pxx0axi.css" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body>
        <main>
          <NextIntlClientProvider locale={locale} messages={messages}>
            <Navbar />
            <LocaleToggle />
            {children}
          </NextIntlClientProvider>
        </main>
      </body>
    </html>
  );
}
