"use client";

import { forwardRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

const variants = {
  primary:
    "bg-primary text-white hover:bg-primary/90",
  secondary:
    "bg-on-surface text-white hover:bg-on-surface/80",
  white:
    "bg-white text-primary hover:bg-white/90",
  ghost:
    "bg-transparent border-2 border-on-surface text-on-surface hover:bg-on-surface hover:text-white",
} as const;

const sizes = {
  default: "px-6 py-3",
  lg: "px-10 py-5 text-base",
  xl: "px-12 py-6 text-lg",
} as const;

type ButtonBaseProps = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButton = ButtonBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    href?: undefined;
  };

type ButtonAsLink = ButtonBaseProps &
  Omit<React.ComponentPropsWithoutRef<typeof Link>, keyof ButtonBaseProps> & {
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsLink;

const Button = forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ButtonProps
>(function Button(
  { variant = "primary", size = "default", className, children, ...props },
  ref
) {
  const classes = cn(
    "inline-flex items-center justify-center rounded-none uppercase tracking-wider font-bold text-sm",
    "transition-all duration-150 active:scale-95",
    variants[variant],
    sizes[size],
    className
  );

  if ("href" in props && props.href !== undefined) {
    const { href, ...rest } = props as ButtonAsLink;
    return (
      <Link
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        className={classes}
        {...rest}
      >
        {children}
      </Link>
    );
  }

  const buttonProps = props as ButtonAsButton;
  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      className={classes}
      {...buttonProps}
    >
      {children}
    </button>
  );
});

Button.displayName = "Button";

export { Button };
export type { ButtonProps };
