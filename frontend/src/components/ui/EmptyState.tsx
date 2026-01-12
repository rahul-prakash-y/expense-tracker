import React from "react";
import { LucideIcon } from "lucide-react";
import { cn } from "../../utils/cn";

interface EmptyStateProps {
  title: string;
  description: string;
  icon: LucideIcon;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  title,
  description,
  icon: Icon,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center p-8 animate-in fade-in zoom-in duration-500",
        className
      )}
    >
      <div className="relative mb-6 group">
        <div className="absolute inset-0 bg-primary-500/20 blur-2xl rounded-full scale-0 group-hover:scale-150 transition-transform duration-700" />
        <div className="bg-gradient-to-br from-primary-50 to-white p-4 rounded-3xl shadow-lg border border-white/50 relative z-10 transition-transform duration-500 group-hover:-translate-y-2">
          <Icon className="w-8 h-8 text-primary-500" />
        </div>
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-500 max-w-xs mb-6 leading-relaxed">
        {description}
      </p>
      {action}
    </div>
  );
}
