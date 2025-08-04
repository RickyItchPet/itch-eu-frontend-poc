import { HeroFields } from "@/types/contentful";
import Button from "../ui/Button";

const HeroSection = ({ title, description, ctaText, ctaHref = "/signup" }: HeroFields) => (
  <section className="flex flex-col justify-center items-center text-center space-y-6 bg-[#fbf7f5] p-12 md:p-20">
    <h1 className="text-5xl max-w-2xl">{title}</h1>
    <p className="max-w-md font-medium">{description}</p>
    <Button href={ctaHref} color="yellow">
      {ctaText}
    </Button>
  </section>
);

export default HeroSection;
