"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

type Field = {
  type: string;
  placeholder: { en: string; it: string };
};

type StepFormProps = {
  fields: Field[];
  nextHref?: string;
  submit?: boolean;
  locale: string;
  buttonLabel: { en: string; it: string };
};

const StepForm = ({ fields, nextHref, submit, locale, buttonLabel }: StepFormProps) => {
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/${locale}`);
  };

  return (
    <form onSubmit={submit ? handleSubmit : undefined} className="space-y-4">
      {fields.map((field, i) => (
        <input key={i} type={field.type} placeholder={field.placeholder[locale as "it" | "en"]} className="input" />
      ))}

      <div className="flex justify-between">
        {submit && (
          <Link href={`/${locale}/signup/step-1`} className="btn">
            {locale === "it" ? "Indietro" : "Back"}
          </Link>
        )}

        {submit ? (
          <button type="submit" className="btn cursor-pointer">
            {buttonLabel[locale as "it" | "en"]}
          </button>
        ) : (
          <Link href={nextHref || "#"} className="btn ml-auto">
            {buttonLabel[locale as "it" | "en"]}
          </Link>
        )}
      </div>
    </form>
  );
};

export default StepForm;
