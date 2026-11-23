import { Loader2 } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary"
  | "accent"
  | "outline"
  | "text"
  | "inverse"
  | "inverseOutline";

type ButtonSize = "md" | "lg";

type ButtonBaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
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
  primary: "btn-primary",
  accent: "btn-accent",
  outline: "btn-outline",
  text: "btn-text",
  inverse: "btn-inverse",
  inverseOutline: "btn-inverse-outline",
};

const sizeClasses: Record<ButtonSize, string> = {
  md: "min-h-11 px-5 py-2.5",
  lg: "min-h-12 px-6 py-3",
};

function ButtonContent({ loading, children }: { loading: boolean; children: ReactNode }) {
  return (
    <>
      {loading ? <Loader2 aria-hidden="true" className="size-4 shrink-0 animate-spin" /> : null}
      {children}
    </>
  );
}

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    fullWidth,
    loading = false,
    className,
    children,
  } = props;

  const classes = cn(
    "btn type-button inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-control transition-colors",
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

    const linkProps = {
      "aria-busy": loading || undefined,
      "aria-disabled": loading || undefined,
      onClick: loading ? undefined : onClick,
      className: classes,
    };

    if (isExternal) {
      return (
        <a
          href={href}
          target={target}
          rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
          {...linkProps}
        >
          <ButtonContent loading={loading}>{children}</ButtonContent>
        </a>
      );
    }

    return (
      <Link href={href} prefetch={false} {...linkProps}>
        <ButtonContent loading={loading}>{children}</ButtonContent>
      </Link>
    );
  }

  const {
    variant: _variant,
    size: _size,
    fullWidth: _fullWidth,
    loading: _loading,
    className: _className,
    children: _children,
    disabled,
    ...buttonProps
  } = props;

  return (
    <button
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...buttonProps}
    >
      <ButtonContent loading={loading}>{children}</ButtonContent>
    </button>
  );
}
