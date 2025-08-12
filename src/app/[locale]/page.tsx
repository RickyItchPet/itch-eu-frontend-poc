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

  const sections = data?.sections as unknown as Array<HeroSectionEntry>;
  const hero = sections.find((s) => s.sys?.contentType?.sys?.id === "heroSection");

  const {
    title,
    description,
    ctaText,
    ctaHref,
    imageDesktopLeft,
    imageDesktopRight,
    imageMobileBottom,
    trustPilotText,
    trustPilotLogo,
    trustPilotStars,
  } = hero?.fields as HeroFields;

  type CFAsset = { fields?: { file?: { url?: string }; title?: string } };

  return (
    <HeroSection
      title={title}
      description={description}
      ctaText={ctaText}
      ctaHref={ctaHref}
      imageDesktopLeft={imageDesktopLeft as CFAsset}
      imageDesktopRight={imageDesktopRight as CFAsset}
      imageMobileBottom={imageMobileBottom as CFAsset}
      trustPilotText={trustPilotText as string}
      trustPilotLogo={trustPilotLogo as CFAsset}
      trustPilotStars={trustPilotStars as CFAsset}
    />
  );
};

export default Home;
