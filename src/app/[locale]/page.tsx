import HeroSection from "@/components/sections/HeroSection";
import { getPageData } from "@/lib/contentful/getPageData";
import { HeroSectionEntry, HeroFields } from "@/types/contentful";
import { Metadata } from "next";

export const generateMetadata = async ({ params }: { params: { locale: string } }): Promise<Metadata> => {
  const { locale } = await params;
  const data = await getPageData(locale, "/");

  const title = typeof data?.meta?.title === "string" ? data.meta.title : undefined;
  const description = typeof data?.meta?.description === "string" ? data.meta.description : undefined;

  return {
    title,
    description,
  };
};

const Home = async ({ params }: { params: { locale: string } }) => {
  const { locale } = await params;
  const data = await getPageData(locale, "/");

  const sections = data?.sections as Array<HeroSectionEntry>;
  const hero = sections.find((s) => s.sys?.contentType?.sys?.id === "heroSection");

  const { title, description, ctaText } = hero?.fields as HeroFields;

  return <HeroSection title={title} description={description} ctaText={ctaText} />;
};

export default Home;
