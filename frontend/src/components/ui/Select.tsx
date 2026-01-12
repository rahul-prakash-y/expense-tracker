import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";
import { cn } from "../../utils/cn";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  label?: string;
  error?: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
  placeholder?: string;
}

export function Select({
  label,
  error,
  options,
  value,
  onChange,
  className,
  placeholder = "Select an option",
}: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={cn("space-y-2", className)} ref={containerRef}>
      {label && (
        <label className="text-sm font-medium text-gray-700 ml-1">
          {label}
        </label>
      )}
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "w-full px-5 py-3 rounded-2xl bg-white/50 border border-gray-200 text-left flex items-center justify-between",
            "transition-all duration-300",
            "hover:bg-white hover:border-primary-300 hover:shadow-sm",
            "focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 focus:bg-white",
            isOpen && "border-primary-500 bg-white ring-2 ring-primary-500/20",
            error && "border-red-500 focus:border-red-500 ring-red-500/20"
          )}
        >
          <span
            className={cn("block truncate", !selectedOption && "text-gray-400")}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <ChevronDown
            className={cn(
              "w-4 h-4 text-gray-400 transition-transform duration-300",
              isOpen && "transform rotate-180 text-primary-500"
            )}
          />
        </button>

        {isOpen && (
          <div className="absolute z-50 w-full mt-2 overflow-hidden bg-white/90 backdrop-blur-xl border border-white/50 rounded-2xl shadow-xl animate-in fade-in zoom-in-95 duration-200 origin-top">
            <ul className="max-h-60 overflow-auto py-2">
              {options.map((option) => (
                <li key={option.value}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(option.value);
                      setIsOpen(false);
                    }}
                    className={cn(
                      "w-full px-5 py-2.5 text-left text-sm flex items-center justify-between transition-colors",
                      "hover:bg-primary-50 hover:text-primary-700",
                      option.value === value
                        ? "bg-primary-50 text-primary-700 font-medium"
                        : "text-gray-700"
                    )}
                  >
                    <span>{option.label}</span>
                    {option.value === value && (
                      <Check className="w-4 h-4 text-primary-500" />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      {error && (
        <p className="text-sm text-red-500 ml-1 animate-in slide-in-from-left-1">
          {error}
        </p>
      )}
    </div>
  );
}
