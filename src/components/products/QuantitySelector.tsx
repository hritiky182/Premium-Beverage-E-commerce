import React from "react";
import { Minus, Plus } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

interface QuantitySelectorProps {
  value: number;
  onChange: (nextValue: number) => void;
  onDecrement: () => void;
  onIncrement: () => void;
  label?: string;
  accentColor?: string;
  disabled?: boolean;
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  value,
  onChange,
  onDecrement,
  onIncrement,
  label,
  disabled = false,
}) => {
  const { t } = useLanguage();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^\d]/g, "");
    if (raw === "") {
      onChange(0);
      return;
    }
    const parsed = parseInt(raw, 10);
    if (!Number.isNaN(parsed)) {
      onChange(Math.max(0, Math.min(999, parsed)));
    }
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-surface-border bg-white p-1 shadow-sm",
        disabled && "opacity-50 pointer-events-none"
      )}
    >
      <button
        type="button"
        onClick={onDecrement}
        disabled={disabled || value <= 0}
        aria-label={
          label
            ? `${t.productsPage.decreaseQty} - ${label}`
            : t.productsPage.decreaseQty
        }
        className="flex h-9 w-9 items-center justify-center rounded-full text-ink transition-colors hover:bg-surface-muted disabled:opacity-35 disabled:hover:bg-transparent"
      >
        <Minus className="h-4 w-4" />
      </button>

      <input
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        aria-label={label ?? t.productsPage.quantityLabel}
        value={value}
        onChange={handleInputChange}
        onFocus={(e) => e.target.select()}
        className="w-12 bg-transparent text-center text-sm font-bold text-ink focus:outline-none"
      />

      <button
        type="button"
        onClick={onIncrement}
        disabled={disabled}
        aria-label={
          label
            ? `${t.productsPage.increaseQty} - ${label}`
            : t.productsPage.increaseQty
        }
        className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-white transition-colors hover:bg-stone-800"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
};
