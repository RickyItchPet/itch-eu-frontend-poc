import { Entry } from "contentful";

export type HeroFields = {
  title: string;
  description: string;
  ctaText: string;
  ctaHref?: string;
};

export type HeroSectionSkeleton = {
  contentTypeId: "heroSection";
  fields: {
    title: string;
    description: string;
    ctaText: string;
  };
};

export type HeroSectionEntry = Entry<HeroSectionSkeleton>;
