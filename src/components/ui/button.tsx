import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost" | "accent" | "inverse" | "inverseOutline";

type ButtonSize = "md" | "lg";

type ButtonBaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
};

type ButtonElementProps = ButtonBaseProps &
  Omit<ComponentPropsWithoutRef<"button">, "className" | "children"> & {
    href?: undefined;
  };

type ButtonLinkProps = ButtonBaseProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
};

export type ButtonProps = ButtonElementProps | ButtonLinkProps;

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-brand-secondary text-on-primary hover:bg-brand-secondary/90",
  secondary: "border border-brand-secondary bg-transparent text-link hover:bg-brand-secondary/5",
  ghost: "bg-transparent text-text hover:bg-raised",
  accent: "bg-accent text-on-accent hover:bg-accent/90",
  inverse: "bg-on-dark text-brand hover:bg-on-dark/90",
  inverseOutline: "border border-on-dark/50 text-on-dark hover:bg-on-dark/10",
};

const sizeClasses: Record<ButtonSize, string> = {
  md: "min-h-11 px-5 py-2.5",
  lg: "min-h-12 px-6 py-3",
};

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", fullWidth, className, children } = props;

  const classes = cn(
    "type-button inline-flex items-center justify-center gap-2 rounded-control transition-colors",
    "disabled:pointer-events-none disabled:opacity-60",
    variantClasses[variant],
    sizeClasses[size],
    fullWidth && "w-full",
    className,
  );

  if (props.href !== undefined) {
    const { href, target, rel, onClick } = props;
    const isExternal =
      /^(https?:)?\/\//.test(href) ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      href.startsWith("#");

    if (isExternal) {
      return (
        <a
          href={href}
          target={target}
          rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
          onClick={onClick}
          className={classes}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} onClick={onClick} prefetch={false} className={classes}>
        {children}
      </Link>
    );
  }

  const {
    variant: _variant,
    size: _size,
    fullWidth: _fullWidth,
    className: _className,
    children: _children,
    ...buttonProps
  } = props;

  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
