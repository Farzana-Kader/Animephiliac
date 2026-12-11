import { AnchorHTMLAttributes, forwardRef } from "react";

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "default" | "underline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const variantStyles = {
  default: "text-electric-blue hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors",
  underline: "text-electric-blue relative after:absolute after:bottom-[-2px] after:left-0 after:w-full after:h-[1px] after:bg-current after:scale-x-0 after:origin-right after:transition-transform hover:after:scale-x-100 hover:after:origin-left font-medium",
  ghost: "text-main-text dark:text-white hover:text-electric-blue dark:hover:text-blue-400 font-medium transition-colors",
};

const sizeStyles = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
};

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(
  ({ children, variant = "default", size = "md", className = "", ...props }, ref) => {
    return (
      <a
        ref={ref}
        className={`${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
        {...props}
      >
        {children}
      </a>
    );
  }
);

Link.displayName = "Link";