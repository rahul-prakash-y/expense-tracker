import React from "react";
import { cn } from "../../utils/cn";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label && (
          <label className="text-sm font-medium text-gray-700 ml-1">
            {label}
          </label>
        )}
        <div className="relative group">
          <input
            ref={ref}
            className={cn(
              "w-full px-5 py-3 rounded-2xl bg-white/50 border border-gray-200 text-gray-900",
              "placeholder:text-gray-400",
              "transition-all duration-300",
              "hover:bg-white hover:border-primary-300 hover:shadow-sm",
              "focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 focus:bg-white",
              "disabled:opacity-50 disabled:cursor-not-allowed",
              error &&
                "border-red-500 focus:border-red-500 focus:ring-red-500/20",
              className
            )}
            {...props}
          />
          {/* Subtle glow effect on focus - CSS only solution would be better but this works for now */}
          <div className="absolute inset-0 rounded-2xl bg-primary-500/0 ring-0 transition-all duration-300 pointer-events-none group-focus-within:bg-primary-500/0" />
        </div>
        {error && (
          <p className="text-sm text-red-500 ml-1 animate-in slide-in-from-left-1">
            {error}
          </p>
        )}
      </div>
    );
  }
);
