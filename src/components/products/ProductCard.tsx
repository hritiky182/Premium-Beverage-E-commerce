import React from "react";
import { Check, Plus, Trash2 } from "lucide-react";
import { FlavourProduct } from "@/config/products";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { useOrder } from "@/context/OrderContext";
import { useToast } from "@/context/ToastContext";
import { cn } from "@/lib/utils";
import { QuantitySelector } from "./QuantitySelector";

interface ProductCardProps {
  product: FlavourProduct;
  compact?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  compact = false,
}) => {
  const { language, t } = useLanguage();
  const {
    quantities,
    setProductQuantity,
    incrementProduct,
    decrementProduct,
  } = useOrder();
  const { showToast } = useToast();

  const quantity = quantities[product.id] ?? 0;
  const flavourName = language === "ar" ? product.nameAr : product.nameFr;
  const flavourNote = language === "ar" ? product.noteAr : product.noteFr;
  const lineTotal = quantity * product.priceMad;
  const lineLitres = quantity * product.bottleSizeLitres;

  const handleAddButton = () => {
    incrementProduct(product.id, 1);
    showToast({
      variant: "success",
      title: `${flavourName} — ${t.common.addedToOrder}`,
      description: `${quantity + 1} × ${product.bottleSizeLitres} ${t.common.litreUnit}`,
    });
  };

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-3xl border bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated",
        quantity > 0 ? "ring-2 ring-offset-2 ring-offset-surface" : "border-surface-border"
      )}
      style={{
        borderColor: quantity > 0 ? product.theme.accent : undefined,
        boxShadow:
          quantity > 0
            ? `0 16px 36px -14px ${product.theme.accent}40`
            : undefined,
      }}
    >
      {/* Studio Product Stage */}
      <div
        className="relative aspect-[4/4.3] w-full overflow-hidden"
        style={{ backgroundColor: product.theme.softBg }}
      >
        <img
          src={product.image}
          alt={flavourName}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />

        {/* Top badges */}
        <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur-md"
            style={{
              backgroundColor: "rgba(255,255,255,0.92)",
              borderColor: product.theme.border,
              color: product.theme.deepText,
            }}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: product.theme.dot }}
            />
            {product.bottleSizeLitres} {t.common.litreUnit}
          </span>

          {quantity > 0 && (
            <span
              className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold text-white shadow-sm"
              style={{ backgroundColor: product.theme.deepText }}
            >
              <Check className="h-3.5 w-3.5" />
              {quantity}
            </span>
          )}
        </div>
      </div>

      {/* Editorial Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]">
              {flavourName}
            </h3>
            <span className="shrink-0 rounded-full border border-surface-border bg-surface px-3 py-1 text-sm font-bold text-ink">
              {product.priceMad} {t.common.currency}
            </span>
          </div>

          {!compact && (
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
              {flavourNote}
            </p>
          )}

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-ink-muted">
            <span>{t.common.singleFlavourNote}</span>
            {quantity > 0 && (
              <span
                className="font-semibold"
                style={{ color: product.theme.deepText }}
              >
                {lineLitres} {t.common.litreShort} • {lineTotal}{" "}
                {t.common.currency}
              </span>
            )}
          </div>
        </div>

        {/* Interactive Quantity Controls */}
        <div className="mt-5 pt-4 border-t border-surface-border flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <QuantitySelector
              value={quantity}
              onChange={(val) => setProductQuantity(product.id, val)}
              onDecrement={() => decrementProduct(product.id)}
              onIncrement={() => incrementProduct(product.id, 1)}
              label={flavourName}
              disabled={!product.isAvailable}
            />

            {quantity > 0 ? (
              <button
                type="button"
                onClick={() => setProductQuantity(product.id, 0)}
                aria-label={`${t.common.remove} ${flavourName}`}
                className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-xs font-medium text-ink-muted hover:bg-surface-muted hover:text-rose-700 transition-colors"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>{t.common.remove}</span>
              </button>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {product.isAvailable
                  ? t.productsPage.availableBadge
                  : t.productsPage.unavailableBadge}
              </span>
            )}
          </div>

          <Button
            type="button"
            variant={quantity > 0 ? "soft" : "default"}
            className="w-full"
            disabled={!product.isAvailable}
            onClick={handleAddButton}
          >
            <Plus className="h-4 w-4" />
            <span>
              {quantity > 0
                ? t.productsPage.addOneBottle
                : t.common.addToOrder}
            </span>
          </Button>
        </div>
      </div>
    </article>
  );
};
