import { contentfulClient } from "./client";

const mapLocale = (locale: string): string => {
  switch (locale) {
    case "en":
      return "en-GB";
    case "it":
      return "it";
    default:
      return "en-GB";
  }
};

export async function getPageData(locale: string, slug: string) {
  
  const entries = await contentfulClient.getEntries({
    content_type: "page",
    "fields.slug": slug,
    locale: mapLocale(locale),
    include: 10,
    limit: 1,
  });

  const entry = entries.items[0];
  if (!entry) return null;

  return {
    meta: {
      title: entry.fields.metaTitle || null,
      description: entry.fields.metaDescription || null,
    },
    slug: entry.fields.slug,
    sections: Array.isArray(entry.fields.sections) ? entry.fields.sections : [],
  };
}