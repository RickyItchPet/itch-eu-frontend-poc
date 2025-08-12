import Image from "next/image";
import Link from "next/link";
import Button from "../ui/Button";

type CFAsset = { fields?: { file?: { url?: string }; title?: string } };

export type HeroFields = {
  title: string;
  description?: string;
  ctaText?: string;
  ctaHref?: string;
  imageDesktopLeft?: CFAsset;
  imageDesktopRight?: CFAsset;
  imageMobileBottom?: CFAsset;
  trustPilotText?: string;
  trustPilotLogo?: CFAsset;
  trustPilotStars?: CFAsset;
};

const cfUrl = (a?: CFAsset) =>
  a?.fields?.file?.url
    ? a.fields.file.url.startsWith("http")
      ? a.fields.file.url
      : `https:${a.fields.file.url}`
    : undefined;

export default function HeroSection({
  title,
  description,
  ctaText,
  ctaHref = "/signup",
  imageDesktopLeft,
  imageDesktopRight,
  imageMobileBottom,
  trustPilotText,
  trustPilotLogo,
  trustPilotStars,
}: HeroFields) {
  const leftUrl = cfUrl(imageDesktopLeft);
  const rightUrl = cfUrl(imageDesktopRight);
  const mobileUrl = cfUrl(imageMobileBottom);
  const logoUrl = cfUrl(trustPilotLogo);
  const starsUrl = cfUrl(trustPilotStars);

  return (
    <section className="bg-[#fbf7f5] flex flex-col md:flex-row xl:grid xl:grid-cols-3 items-center md:gap-4">
      {/* Left image desktop */}
      {leftUrl && (
        <div className="justify-center hidden md:flex max-w-[440px] select-none">
          <Image src={leftUrl} alt="" width={400} height={400} className="h-auto w-full max-w-[400px]" priority />
        </div>
      )}

      {/* Text/content */}
      <div className="flex flex-col items-center text-center gap-6 px-6 py-12 ">
        <h1 className="text-5xl max-w-2xl lg:min-w-[600px]">{title}</h1>
        {description && <p className="max-w-md font-medium m-auto w-full">{description}</p>}
        {ctaText && (
          <Button href={ctaHref} color="yellow">
            {ctaText}
          </Button>
        )}

        {/* Trustpilot */}
        {(logoUrl || starsUrl || trustPilotText) && (
          <Link
            href="/itch-pet-reviews"
            className="tp-reviews mt-2 flex flex-col items-center gap-4 z-20"
            aria-label="Trustpilot reviews"
          >
            <span className="inline-flex items-center gap-3">
              {logoUrl && <Image src={logoUrl} alt="Trustpilot" width={84} height={26} className="select-none" />}
              {trustPilotText && <p className="text-sm">{trustPilotText}</p>}
            </span>
            {starsUrl && <Image src={starsUrl} alt="" width={150} height={28} className="select-none" />}
          </Link>
        )}
      </div>

      {/* Right image desktop */}
      {rightUrl && (
        <div className="hidden xl:flex justify-center items-end h-full" aria-hidden="true">
          <Image
            src={rightUrl}
            alt=""
            width={500}
            height={500}
            className="h-auto w-full max-w-[500px] select-none"
            loading="lazy"
            sizes="(min-width:1280px) 33vw, 0px"
          />
        </div>
      )}

      {/* Mobile image */}
      {mobileUrl && (
        <div
          className="md:hidden flex justify-center items-center h-full max-w-[500px] w-full mx-auto -mt-16 sm:mt-0 z-10"
          aria-hidden="true"
        >
          <Image src={mobileUrl} alt="" width={500} height={500} className="h-auto w-full select-none" priority />
        </div>
      )}
    </section>
  );
}
