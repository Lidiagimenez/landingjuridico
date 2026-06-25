import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

const buttonVariants = cva(
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c59b52]",
  {
    variants: {
      variant: {
        primary:
          "bg-[#1b1d22] text-[#fffbf4] shadow-[0_18px_36px_rgba(27,29,34,0.22)] hover:bg-[#7a3f2c]",
        secondary:
          "border border-[#c59b52]/55 bg-[#fffbf4]/70 text-[#1b1d22] hover:border-[#1b1d22] hover:bg-[#fffbf4]",
        ghost: "text-[#1b1d22] hover:bg-[#1b1d22]/5",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  },
);

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> &
  VariantProps<typeof buttonVariants> & {
    href: string;
    children: ReactNode;
  };

export default function Button({
  href,
  className,
  variant,
  children,
  ...props
}: ButtonProps) {
  return (
    <Link href={href} className={cn(buttonVariants({ variant }), className)} {...props}>
      {children}
    </Link>
  );
}
