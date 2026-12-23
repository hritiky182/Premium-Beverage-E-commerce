import React from "react";
import {
  AlertCircle,
  CheckCircle2,
  Droplets,
  Package,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { useBusinessSettings } from "@/context/BusinessSettingsContext";
import { useLanguage } from "@/context/LanguageContext";
import { useOrder } from "@/context/OrderContext";
import { cn } from "@/lib/utils";

export const OrderSummary: React.FC = () => {
  const { business } = useBusinessSettings();
  const { language, t } = useLanguage();
  const { summary, setProductQuantity, clearOrder } = useOrder();

  const remainingWord =
    summary.remainingBottles === 1
      ? t.common.bottleSingular
      : t.common.bottlePlural;

  const progressText = t.order.bottlesProgress
    .replace("{current}", String(summary.totalBottles))
    .replace("{min}", String(summary.minimumBottles));

  const needMoreText = t.order.needMoreBottles
    .replace("{remaining}", String(summary.remainingBottles))
    .replace("{bottleWord}", remainingWord)
    .replace("{minLitres}", String(summary.minimumLitres))
    .replace("{minBottles}", String(summary.minimumBottles));

  const minimumReachedText = t.order.minimumReached.replace(
    "{minLitres}",
    String(summary.minimumLitres)
  );

  const segmentCount = summary.minimumBottles;

  return (
    <aside
      id="order-summary"
      className="overflow-hidden rounded-3xl border border-surface-border bg-white shadow-card"
    >
      {/* Editorial Top Banner */}
      <div className="border-b border-surface-border bg-surface/80 px-6 py-5 sm:px-7">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-white shadow-sm">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-ink">
                {t.order.summaryTitle}
              </h3>
              <p className="text-xs font-medium text-ink-muted">
                {business.bottleSizeLitres} {t.common.litreUnit} •{" "}
                {business.bottlePriceMad} {t.common.currency} {t.common.perBottle}
              </p>
            </div>
          </div>

          {summary.totalBottles > 0 && (
            <button
              type="button"
              onClick={clearOrder}
              className="inline-flex items-center gap-1.5 rounded-full border border-surface-border bg-white px-3 py-1.5 text-xs font-medium text-ink-secondary hover:bg-surface-muted hover:text-rose-700 transition-colors"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>{t.common.clearOrder}</span>
            </button>
          )}
        </div>
      </div>

      <div className="p-6 sm:p-7">
        {/* Segmented Minimum Order Progress */}
        <div className="rounded-2xl border border-surface-border bg-surface/75 p-4">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold">
            <span className="text-ink-secondary">{t.order.progressLabel}</span>
            <span
              className={cn(
                summary.isMinimumMet ? "text-emerald-700" : "text-ink"
              )}
            >
              {progressText}
            </span>
          </div>

          <div
            className="mt-3 grid gap-2"
            style={{
              gridTemplateColumns: `repeat(${segmentCount}, minmax(0, 1fr))`,
            }}
          >
            {Array.from({ length: segmentCount }).map((_, idx) => {
              const filled = idx < summary.totalBottles;
              return (
                <div
                  key={idx}
                  className={cn(
                    "h-2.5 rounded-full transition-all duration-300",
                    filled
                      ? summary.isMinimumMet
                        ? "bg-emerald-600"
                        : "bg-brass"
                      : "bg-surface-border"
                  )}
                />
              );
            })}
          </div>

          {summary.isMinimumMet ? (
            <div className="mt-3 flex items-start gap-2 text-xs font-medium text-emerald-800">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>{minimumReachedText}</span>
            </div>
          ) : (
            <div className="mt-3 flex items-start gap-2 text-xs font-medium text-amber-900">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <span>{needMoreText}</span>
            </div>
          )}
        </div>

        {/* Selected Items or Empty State */}
        {summary.items.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-surface-border bg-surface/50 px-5 py-9 text-center">
            <Package className="mx-auto h-8 w-8 text-ink-muted" />
            <p className="mt-3 text-sm font-semibold text-ink">
              {t.order.emptyTitle}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
              {t.order.emptyDesc}
            </p>
          </div>
        ) : (
          <ul className="mt-6 divide-y divide-surface-border">
            {summary.items.map(
              ({ product, quantity, lineTotalMad, lineLitres }) => {
                const flavourName =
                  language === "ar" ? product.nameAr : product.nameFr;
                const unitLabel =
                  quantity === 1
                    ? t.common.bottleSingular
                    : t.common.bottlePlural;

                return (
                  <li
                    key={product.id}
                    className="flex items-center justify-between gap-3 py-3.5"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="h-4 w-4 shrink-0 rounded-full border border-black/10 shadow-sm"
                        style={{ backgroundColor: product.theme.dot }}
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-ink">
                          {flavourName}
                        </p>
                        <p className="text-xs text-ink-muted">
                          {quantity} {unitLabel} • {lineLitres}{" "}
                          {t.common.litreUnit}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="text-sm font-bold text-ink">
                        {lineTotalMad} {t.common.currency}
                      </span>
                      <button
                        type="button"
                        onClick={() => setProductQuantity(product.id, 0)}
                        aria-label={`${t.common.remove} ${flavourName}`}
                        className="rounded-full p-1.5 text-ink-muted hover:bg-surface-muted hover:text-rose-700 transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </li>
                );
              }
            )}
          </ul>
        )}

        {/* Totals Receipt Box */}
        <div className="mt-6 space-y-2.5 rounded-2xl border border-surface-border bg-surface p-4 text-sm">
          <div className="flex items-center justify-between text-ink-secondary">
            <span>{t.order.totalBottles}</span>
            <span className="font-semibold text-ink">
              {summary.totalBottles}
            </span>
          </div>
          <div className="flex items-center justify-between text-ink-secondary">
            <span className="inline-flex items-center gap-1.5">
              <Droplets className="h-3.5 w-3.5 text-brass-deep" />
              {t.order.totalVolume}
            </span>
            <span className="font-semibold text-ink">
              {summary.totalLitres} {t.common.litreUnit}
            </span>
          </div>
          <div className="flex items-center justify-between text-ink-secondary">
            <span>{t.order.pricePerBottle}</span>
            <span className="font-medium text-ink">
              {business.bottlePriceMad} {t.common.currency}
            </span>
          </div>

          <div className="mt-3 border-t border-dashed border-surface-border pt-3 flex items-center justify-between">
            <span className="text-base font-bold text-ink">
              {t.order.totalPrice}
            </span>
            <span className="font-display text-3xl font-bold text-ink">
              {summary.totalPriceMad} {t.common.currency}
            </span>
          </div>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-ink-muted">
          {t.common.preparedAfterConfirm}
        </p>
      </div>
    </aside>
  );
};
