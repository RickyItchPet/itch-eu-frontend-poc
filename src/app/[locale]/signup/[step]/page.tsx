import StepForm from "@/components/forms/StepForms";
import { redirect } from "next/navigation";
import type { Metadata } from "next";

type SignupStepPageProps = {
  params: { locale: string; step: string };
};

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = await params;
  const isItalian = locale === "it";

  return {
    title: isItalian ? "Domande sul tuo piano | Itch" : "Your Plan Questions | Itch",
    description: isItalian
      ? "Itch è una combinazione vincente di prodotti per la salute e il benessere degli animali domestici, inclusi trattamenti antiparassitari altamente efficaci contro pulci, zecche, pidocchi e vermi."
      : "Itch is a winning combination of pet health and well-being products, including highly effective parasite treatments for fleas, ticks, lice and worms.",
  };
}

const SignupStepPage = async (props: SignupStepPageProps) => {
  const { step, locale } = await props.params;

  switch (step) {
    case "step-1":
      return (
        <StepForm
          locale={locale}
          fields={[
            { type: "text", placeholder: { en: "Pet name", it: "Nome dell'animale" } },
            { type: "text", placeholder: { en: "Breed", it: "Razza" } },
            { type: "number", placeholder: { en: "Age", it: "Età" } },
          ]}
          nextHref="step-2"
          buttonLabel={{ en: "Next", it: "Avanti" }}
        />
      );

    case "step-2":
      return (
        <StepForm
          locale={locale}
          fields={[{ type: "number", placeholder: { en: "Weight", it: "Peso" } }]}
          submit
          buttonLabel={{ en: "Finish", it: "Finisci" }}
        />
      );

    default:
      redirect("/signup");
  }
};

export default SignupStepPage;
