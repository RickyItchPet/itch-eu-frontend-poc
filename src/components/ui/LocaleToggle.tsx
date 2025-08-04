"use client";

import { usePathname, useRouter } from "next/navigation";

const LocaleToggle = () => {
  const pathname = usePathname();
  const router = useRouter();

  const currentLocale = pathname.startsWith("/it") ? "it" : "en";
  const newLocale = currentLocale === "en" ? "it" : "en";
  const newPath = pathname.replace(/^\/(en|it)/, `/${newLocale}`);

  const handleToggle = () => {
    router.push(newPath);
  };

  return (
    <button
      onClick={handleToggle}
      className="fixed bottom-4 left-4 z-50 px-4 py-2 bg-black text-white text-xs rounded shadow-md hover:bg-gray-800 transition-colors cursor-pointer"
    >
      Switch to {newLocale.toUpperCase()}
    </button>
  );
};

export default LocaleToggle;
