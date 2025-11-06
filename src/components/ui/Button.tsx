import Link from "next/link";
import clsx from "clsx";

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  className?: string;
  color?: "yellow" | "primary" | "secondary" | "black";
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
};

export default function Button({
  href = "",
  children,
  className,
  color = "yellow",
  disabled = false,
  type = "button",
}: ButtonProps) {
  const baseStyles =
    "rounded-3xl cursor-pointer transition-colors duration-200 ease-in-out p-3 min-w-64 uppercase font-bold hover:opacity-90";

  const colorMap = {
    yellow: "bg-brand-yellow text-black",
    primary: "bg-primary text-white",
    secondary: "bg-secondary text-white",
    black: "bg-black text-white",
  };

  const classes = clsx(baseStyles, colorMap[color], className, {
    "cursor-not-allowed opacity-60": disabled,
  });

  if (type === "submit" || type === "reset") {
    return (
      <button type={type} className={classes} disabled={disabled}>
        {children}
      </button>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
