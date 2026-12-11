import { HTMLAttributes, forwardRef } from "react";

export type BadgeVariant =
  | "completed"
  | "in-progress"
  | "prototype"
  | "experimental"
  | "archived"
  | "studio"
  | "academic"
  | "personal"
  | "partner"
  | "open-source"
  | "open-source-contribution";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant: BadgeVariant;
}

const variantStyles: Record<BadgeVariant, string> = {
  completed: "bg-green-100 text-green-900 dark:bg-green-900/30 dark:text-green-300",
  "in-progress": "bg-blue-100 text-blue-900 dark:bg-blue-900/30 dark:text-blue-300",
  prototype: "bg-amber-100 text-amber-900 dark:bg-amber-900/30 dark:text-amber-300",
  experimental: "bg-violet-100 text-violet-900 dark:bg-violet-900/30 dark:text-violet-300",
  archived: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
  studio: "bg-electric-blue text-white",
  academic: "bg-purple-100 text-purple-900 dark:bg-purple-900/30 dark:text-purple-300",
  personal: "bg-pink-100 text-pink-900 dark:bg-pink-900/30 dark:text-pink-300",
  partner: "bg-orange-100 text-orange-900 dark:bg-orange-900/30 dark:text-orange-300",
  "open-source": "bg-indigo-100 text-indigo-900 dark:bg-indigo-900/30 dark:text-indigo-300",
  "open-source-contribution":
    "bg-indigo-100 text-indigo-900 dark:bg-indigo-900/30 dark:text-indigo-300",
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant, className = "", children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variantStyles[variant]} ${className}`}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = "Badge";