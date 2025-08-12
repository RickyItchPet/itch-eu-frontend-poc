import type { Asset, Entry } from "contentful";

export type HeroFields = {
  title: string;
  description: string;
  ctaText: string;
  ctaHref?: string;
  imageDesktopLeft?: Asset;
  imageDesktopRight?: Asset;
  imageMobileBottom?: Asset;
  trustPilotText?: string;
  trustPilotLogo?: Asset;
  trustPilotStars?: Asset;
};

export type HeroSectionSkeleton = {
  contentTypeId: "heroSection";
  fields: HeroFields;
};

export type HeroSectionEntry = Entry<HeroSectionSkeleton>;