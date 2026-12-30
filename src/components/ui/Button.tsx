import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const variants = {
  principal: "carga bg-lima text-noche hover:shadow-[0_0_34px_rgb(198_242_78/0.45)]",
  contorno: "border-[1.5px] border-current hover:bg-carbon hover:text-white hover:border-carbon",
  contornoClaro: "border-[1.5px] border-white/50 text-white hover:border-fosforo hover:text-fosforo",
} as const;
type Variant = keyof typeof variants;

export const buttonClass = (variant: Variant = "principal", className = "") =>
  `inline-flex min-h-13 items-center justify-center rounded-placa px-6 py-3 text-center font-medium leading-tight transition-[background-color,color,border-color,box-shadow,scale] duration-300 active:scale-[0.98] ${variants[variant]} ${className}`;

type LinkProps = Omit<ComponentProps<typeof Link>, "className"> & { variant?: Variant; className?: string; children: ReactNode };
export const ButtonLink = ({ variant, className, ...props }: LinkProps) => <Link {...props} className={buttonClass(variant, className)} />;

type ButtonProps = ComponentProps<"button"> & { variant?: Variant };
export const Button = ({ variant, className, type = "button", ...props }: ButtonProps) => <button {...props} type={type} className={buttonClass(variant, className)} />;
