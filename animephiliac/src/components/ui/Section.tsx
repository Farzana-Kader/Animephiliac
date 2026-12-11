import { HTMLAttributes, forwardRef } from "react";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  variant?: "default" | "dark" | "light" | "muted";
  size?: "sm" | "md" | "lg" | "xl";
}

const variantStyles = {
  default: "",
  dark: "bg-navy text-white",
  light: "bg-white dark:bg-slate",
  muted: "bg-light-bg dark:bg-navy/50",
};

const sizeStyles = {
  sm: "py-12 sm:py-16",
  md: "py-16 sm:py-20 lg:py-24",
  lg: "py-20 sm:py-24 lg:py-28",
  xl: "py-24 sm:py-28 lg:py-32",
};

export const Section = forwardRef<HTMLElement, SectionProps>(
  ({ children, variant = "default", size = "md", className = "", ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={`${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
        {...props}
      >
        {children}
      </section>
    );
  }
);

Section.displayName = "Section";

export interface SectionHeaderProps extends HTMLAttributes<HTMLDivElement> {
  align?: "left" | "center";
  maxWidth?: "sm" | "md" | "lg" | "xl" | "full";
}

const maxWidthStyles = {
  sm: "max-w-xl",
  md: "max-w-2xl",
  lg: "max-w-3xl",
  xl: "max-w-4xl",
  full: "max-w-full",
};

export const SectionHeader = forwardRef<HTMLDivElement, SectionHeaderProps>(
  ({ children, align = "left", maxWidth = "lg", className = "", ...props }, ref) => {
    return (
      <div
        ref={ref}
        data-align={align}
        className={`${maxWidthStyles[maxWidth]} ${align === "center" ? "mx-auto text-center" : ""} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  }
);

SectionHeader.displayName = "SectionHeader";

export interface SectionTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: "h1" | "h2" | "h3" | "h4";
  size?: "sm" | "md" | "lg" | "xl";
}

const titleSizeStyles = {
  sm: "text-2xl sm:text-3xl",
  md: "text-3xl sm:text-4xl lg:text-5xl",
  lg: "text-4xl sm:text-5xl lg:text-6xl",
  xl: "text-5xl sm:text-6xl lg:text-7xl",
};

export const SectionTitle = forwardRef<HTMLHeadingElement, SectionTitleProps>(
  ({ as: Component = "h2", size = "md", className = "", children, ...props }, ref) => {
    return (
      <Component
        ref={ref}
        className={`${titleSizeStyles[size]} font-bold tracking-tight text-main-text dark:text-white ${className}`}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

SectionTitle.displayName = "SectionTitle";

export interface SectionSubtitleProps extends HTMLAttributes<HTMLParagraphElement> {
  size?: "sm" | "md" | "lg";
  /** Use "onDark" for subtitles placed on navy/dark sections. */
  tone?: "default" | "onDark";
}

const subtitleSizeStyles = {
  sm: "text-base",
  md: "text-lg sm:text-xl",
  lg: "text-xl sm:text-2xl",
};

const subtitleToneStyles = {
  default: "text-muted-text dark:text-slate-300",
  onDark: "text-slate-200",
};

export const SectionSubtitle = forwardRef<HTMLParagraphElement, SectionSubtitleProps>(
  ({ size = "md", tone = "default", className = "", children, ...props }, ref) => {
    return (
      <p
        ref={ref}
        className={`section-subtitle ${subtitleSizeStyles[size]} ${subtitleToneStyles[tone]} mt-4 max-w-2xl ${alignCenter(className)} ${className}`}
        {...props}
      >
        {children}
      </p>
    );
  }
);

function alignCenter(className: string) {
  return className.includes("text-center") ? "mx-auto" : "";
}

SectionSubtitle.displayName = "SectionSubtitle";