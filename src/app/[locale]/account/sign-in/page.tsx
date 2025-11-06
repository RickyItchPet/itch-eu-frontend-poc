"use client";

import Button from "@/components/ui/Button";
import Link from "next/link";
import { useState } from "react";
import { useTranslations } from "next-intl";

const SignInForm = () => {
  const t = useTranslations("signin");
  const [inputValue, setInputValue] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue || !password) {
      setError(t("error"));
      return;
    }
    alert(`Logging in: ${inputValue}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-funnel p-6">
      <div className="w-full max-w-sm bg-white shadow-md rounded-lg p-6 space-y-6">
        <h1 className="text-2xl font-bold text-center text-itch-purple">{t("title")}</h1>
        <p className="text-center text-gray-600 text-sm">{t("subtitle")}</p>

        {error && <p className="text-red-500 text-sm bg-red-100 px-3 py-2 rounded">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4 mx-auto">
          <input
            type="email"
            value={inputValue}
            placeholder={t("email")}
            onChange={(e) => {
              setInputValue(e.target.value);
              setError("");
            }}
            className="w-full px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-itch-purple focus:border-itch-purple bg-gray-50"
          />
          <input
            type="password"
            value={password}
            placeholder={t("password")}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            className="w-full px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-itch-purple focus:border-itch-purple bg-gray-50"
          />

          <div className="flex justify-center w-full">
            <Button type="submit" color="black">
              {t("submit")}
            </Button>
          </div>
        </form>

        <div className="text-center text-sm text-gray-600">
          <Link href="/account/forgot-password" className="text-itch-purple hover:underline">
            {t("forgotPassword")}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SignInForm;
