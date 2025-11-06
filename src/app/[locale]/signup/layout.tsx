"use client";
import { usePathname } from "next/navigation";

const steps = ["step-1", "step-2"];

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const currentIndex = steps.findIndex((step) => pathname.includes(step));

  return (
    <div className="min-h-screen bg-funnel flex flex-col items-center px-6 py-12">
      <div className="flex gap-4 my-8">
        {steps.map((step, index) => {
          const isCompletedOrCurrent = index <= currentIndex;
          return (
            <div
              key={step}
              className={`h-3 w-40 rounded transition-colors duration-200 ${
                isCompletedOrCurrent ? "bg-[#4ad282]" : "bg-white"
              }`}
            />
          );
        })}
      </div>
      <div className="w-full max-w-xl">{children}</div>
    </div>
  );
}
