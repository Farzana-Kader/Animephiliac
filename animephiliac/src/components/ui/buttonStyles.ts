export type ButtonVariant = "primary" | "secondary" | "ghost" | "inverse";
export type ButtonSize = "sm" | "md" | "lg";

export const buttonBaseStyles =
  "inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

export const buttonVariantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-electric-blue text-white hover:bg-blue-600 active:scale-[0.98] shadow-lg shadow-electric-blue/30",
  secondary:
    "bg-transparent border border-slate-border text-main-text dark:text-white hover:bg-light-bg dark:hover:bg-slate hover:border-muted-text",
  ghost:
    "bg-transparent text-main-text dark:text-white hover:bg-light-bg dark:hover:bg-slate",
  inverse:
    "bg-white text-slate-900 border border-white hover:bg-slate-100 active:scale-[0.98] shadow-lg shadow-black/20",
};

export const buttonSizeStyles: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-5 py-2.5 text-base",
  lg: "px-7 py-3 text-lg",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className = "",
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return `${buttonBaseStyles} ${buttonVariantStyles[variant]} ${buttonSizeStyles[size]} ${className}`;
}
