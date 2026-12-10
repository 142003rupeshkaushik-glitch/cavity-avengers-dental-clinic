import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "dark" | "outline" | "light";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 min-h-12 text-[0.98rem] font-semibold leading-none transition-[background-color,color,transform,box-shadow] duration-200 ease-out active:scale-[0.98] whitespace-nowrap";

const variants: Record<Variant, string> = {
  // Yellow is reserved for appointment actions.
  primary: "bg-yellow text-charcoal shadow-[inset_0_0_0_2px_var(--color-charcoal)] hover:bg-yellow-deep hover:shadow-[inset_0_0_0_2px_var(--color-charcoal),0_6px_0_-1px_var(--color-charcoal)] hover:-translate-y-0.5",
  dark: "bg-charcoal text-ivory hover:bg-charcoal-soft",
  outline: "bg-transparent text-charcoal shadow-[inset_0_0_0_2px_var(--color-charcoal)] hover:bg-charcoal hover:text-ivory",
  light: "bg-ivory text-charcoal hover:bg-white",
};

type Props = {
  href: string;
  variant?: Variant;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
  external?: boolean;
} & Omit<ComponentProps<"a">, "href" | "className" | "children">;

export function ButtonLink({ href, variant = "primary", icon, children, className = "", external, ...rest }: Props) {
  const cls = `${base} ${variants[variant]} ${className}`;
  const isPlain = external || href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http");
  if (isPlain) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {icon}
        <span>{children}</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {icon}
      <span>{children}</span>
    </Link>
  );
}

export const buttonClasses = (variant: Variant = "primary", className = "") => `${base} ${variants[variant]} ${className}`;
