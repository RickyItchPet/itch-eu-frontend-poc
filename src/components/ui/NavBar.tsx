"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useState } from "react";
import { useTranslations } from "next-intl";

const Navbar = () => {
  const pathname = usePathname();
  const isFunnel = pathname.startsWith("/en/signup") || pathname.startsWith("/it/signup");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = useTranslations("navbar");

  if (isFunnel) {
    return (
      <header className="sticky top-0 z-20 w-full bg-white h-[65px] flex items-center justify-center px-8">
        <Link href="/">
          <Image src="/images/icons/itch-logo.svg" alt="Itch logo" width={100} height={24} />
        </Link>
      </header>
    );
  }

  return (
    <header className="relative bg-white h-[65px] flex items-center justify-between px-8 w-full z-20">
      {/* Left Side (Menu) */}
      <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden" aria-label="Toggle Menu">
        <Image src="/images/icons/mobile-menu.svg" alt="Menu" width={24} height={24} />
      </button>

      <nav className="hidden lg:flex gap-4 text-base uppercase font-futura font-bold">
        <Link href="/plans">{t("plans")}</Link>
        <Link href="/products">{t("products")}</Link>
        <Link href="/help">{t("help")}</Link>
        <Link href="/blog">{t("blog")}</Link>
        <Link href="/about-us">{t("about")}</Link>
      </nav>

      {/* Centered Logo */}
      <div className="absolute left-1/2 transform -translate-x-1/2">
        <Link href="/">
          <Image src="/images/icons/Itch-logo.svg" alt="Itch logo" width={100} height={24} />
        </Link>
      </div>

      {/* Right Side (Account) */}
      <Link href="/account">
        <Image src="/images/icons/user.svg" alt="Account" width={45} height={45} className="lg:hidden" />
        <span className="hidden lg:inline-block text-base uppercase font-futura font-bold">{t("account")}</span>
      </Link>

      {/* Mobile Menu */}
      {menuOpen && (
        <nav className="absolute top-full left-0 w-full bg-white border-t flex flex-col p-4 lg:hidden text-sm uppercase z-10">
          <Link href="/plans">{t("plans")}</Link>
          <Link href="/products">{t("products")}</Link>
          <Link href="/help">{t("help")}</Link>
          <Link href="/blog">{t("blog")}</Link>
          <Link href="/about-us">{t("about")}</Link>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
