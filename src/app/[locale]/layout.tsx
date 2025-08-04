import Navbar from "@/components/ui/NavBar";
import "../globals.css";
import LocaleToggle from "@/components/ui/LocaleToggle";
import { NextIntlClientProvider } from "next-intl";

// ------- Equivalent to the LayoutModel in C# -------

type Props = {
  children: React.ReactNode; // The rendered HTML of nested pages (like @RenderBody())
  params: { locale: string }; // Route param captured by the [locale] folder
};

// public class LayoutModel
// {
//     public IHtmlContent Body { get; set; }
//     public string Locale { get; set; }
// }

// ------- Eend of equivalent to the LayoutModel in C# -------

export default async function LocaleLayout({ children, params }: Props) {
  // Required await due to Next.js 15 async params
  const { locale } = await params;

  const messages = (await import(`@/messages/${locale}.json`)).default;

  return (
    <html lang={locale}>
      <head>
        <link rel="stylesheet" href="https://use.typekit.net/pxx0axi.css" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon-32x32.png" sizes="32x32" />
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body>
        <main>
          <NextIntlClientProvider locale={params.locale} messages={messages}>
            <Navbar />
            <LocaleToggle />
            {children}
          </NextIntlClientProvider>
        </main>
      </body>
    </html>
  );
}
