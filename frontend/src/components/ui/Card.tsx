import React from "react";
import { cn } from "../../utils/cn";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "glass" | "gradient";
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = "glass", ...props }, ref) => {
    const variants = {
      default: "bg-white border border-gray-100 shadow-sm",
      elevated: "bg-white shadow-xl shadow-gray-200/50 border-transparent",
      glass: "glass-panel",
      gradient:
        "bg-gradient-to-br from-white to-gray-50 border border-white/60 shadow-lg",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-3xl p-6 transition-all duration-300 hover:shadow-glass-hover",
          variants[variant],
          className
        )}
        {...props}
      />
    );
  }
);
