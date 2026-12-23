import React from "react";
import { ArrowDown, CheckCircle2, ShoppingBag } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useOrder } from "@/context/OrderContext";

export const MobileOrderBar: React.FC = () => {
  const { t } = useLanguage();
  const { summary } = useOrder();

  if (summary.totalBottles === 0) return null;

  const scrollToOrder = () => {
    const el = document.getElementById("order-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="fixed bottom-3 inset-x-3 z-30 lg:hidden">
      <button
        type="button"
        onClick={scrollToOrder}
        className="flex w-full items-center justify-between gap-3 rounded-2xl border border-ink/10 bg-ink px-4 py-3 text-white shadow-elevated"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15">
            {summary.isMinimumMet ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-300" />
            ) : (
              <ShoppingBag className="h-4 w-4" />
            )}
          </div>
          <div className="text-start min-w-0">
            <p className="truncate text-xs font-medium text-white/80">
              {summary.totalBottles}{" "}
              {summary.totalBottles === 1
                ? t.common.bottleSingular
                : t.common.bottlePlural}{" "}
              • {summary.totalLitres} {t.common.litreUnit}
            </p>
            <p className="text-sm font-bold">
              {summary.totalPriceMad} {t.common.currency}
            </p>
          </div>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-ink">
          <span>{t.order.mobileSummaryToggle}</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </span>
      </button>
    </div>
  );
};
