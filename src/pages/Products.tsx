import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ArrowDown, Info, Sparkles } from "lucide-react";
import { CustomerOrderForm } from "@/components/order/CustomerOrderForm";
import { MobileOrderBar } from "@/components/order/MobileOrderBar";
import { OrderSummary } from "@/components/order/OrderSummary";
import { ProductCard } from "@/components/products/ProductCard";
import { Button } from "@/components/ui/button";
import { FlavourId } from "@/config/products";
import { useLanguage } from "@/context/LanguageContext";
import { useOrder } from "@/context/OrderContext";
import { useToast } from "@/context/ToastContext";

export const Products: React.FC = () => {
  const { t } = useLanguage();
  const { products, summary, setProductQuantity } = useOrder();
  const { showToast } = useToast();
  const location = useLocation();

  useEffect(() => {
    if (location.hash === "#order-section") {
      const target = document.getElementById("order-section");
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth" });
        }, 80);
      }
    }
  }, [location.hash]);

  const applyPreset = (
    presetLabel: string,
    quantities: Record<FlavourId, number>
  ) => {
    (Object.keys(quantities) as FlavourId[]).forEach((id) => {
      setProductQuantity(id, quantities[id]);
    });
    showToast({
      variant: "success",
      title: presetLabel,
      description: t.common.preparedAfterConfirm,
    });
  };

  const scrollToOrder = () => {
    const target = document.getElementById("order-section");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="pb-24 lg:pb-16">
      {/* Header */}
      <section className="border-b border-surface-border bg-white bg-atelier-grid py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brass-deep">
              {t.productsPage.eyebrow}
            </p>
            <h1 className="font-display mt-2 text-3xl font-bold text-ink sm:text-5xl">
              {t.productsPage.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              {t.productsPage.subtitle}
            </p>
          </div>

          <div className="mt-6 inline-flex items-start gap-2.5 rounded-2xl border border-brass-border bg-brass-soft/60 px-4 py-3 text-xs font-medium text-ink sm:items-center sm:text-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-brass-deep sm:mt-0" />
            <span>{t.productsPage.rulesBanner}</span>
          </div>

          {/* Quick Celebration Presets (freely editable after click) */}
          <div className="mt-7 rounded-2xl border border-surface-border bg-surface p-4 sm:p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink">
              <Sparkles className="h-3.5 w-3.5 text-brass-deep" />
              <span>{t.productsPage.presetsTitle}</span>
            </div>
            <p className="mt-1 text-xs text-ink-secondary">
              {t.productsPage.presetsSubtitle}
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {t.productsPage.presets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset.label, preset.quantities)}
                  className="rounded-full border border-surface-border bg-white px-4 py-2 text-xs font-semibold text-ink shadow-sm transition-all hover:border-ink hover:bg-ink hover:text-white"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Flavour Grid (3x2 balanced on desktop) */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}

          {/* 6th Quick Jump / Live Counter Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-ink/10 bg-ink p-7 text-white shadow-elevated">
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brass-border">
                {t.order.summaryTitle}
              </p>
              <h3 className="font-display text-3xl font-bold leading-tight">
                {summary.totalBottles}{" "}
                {summary.totalBottles === 1
                  ? t.common.bottleSingular
                  : t.common.bottlePlural}
              </h3>
              <p className="text-sm text-stone-300">
                {summary.totalLitres} {t.common.litreUnit} •{" "}
                <span className="font-bold text-white">
                  {summary.totalPriceMad} {t.common.currency}
                </span>
              </p>
            </div>

            <div className="mt-8 space-y-3 border-t border-white/15 pt-5">
              <p className="text-xs text-stone-300">
                {summary.isMinimumMet
                  ? t.order.minimumReached.replace(
                      "{minLitres}",
                      String(summary.minimumLitres)
                    )
                  : t.common.minOrderLabel}
              </p>
              <Button
                type="button"
                variant="whatsapp"
                size="lg"
                className="w-full"
                onClick={scrollToOrder}
              >
                <span>{t.order.sectionTitle}</span>
                <ArrowDown className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Order System: Summary + Customer Form */}
      <section
        id="order-section"
        className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8"
      >
        <div className="mb-8 flex flex-col gap-2 border-t border-surface-border pt-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brass-deep">
            {t.common.minOrderLabel}
          </p>
          <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">
            {t.order.sectionTitle}
          </h2>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <OrderSummary />
          </div>
          <div className="lg:col-span-7">
            <CustomerOrderForm />
          </div>
        </div>
      </section>

      <MobileOrderBar />
    </div>
  );
};
