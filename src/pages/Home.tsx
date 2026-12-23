import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CalendarHeart,
  CheckCircle2,
  Droplets,
  MapPin,
  MessageCircle,
  ShoppingBag,
  Sparkles,
  Store,
  Truck,
  Users,
} from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { MobileOrderBar } from "@/components/order/MobileOrderBar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useBusinessSettings } from "@/context/BusinessSettingsContext";
import { useLanguage } from "@/context/LanguageContext";
import { useOrder } from "@/context/OrderContext";

export const Home: React.FC = () => {
  const { business } = useBusinessSettings();
  const { language, isRtl, t } = useLanguage();
  const { products, summary } = useOrder();

  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  const whyIcons = [
    Sparkles,
    CalendarHeart,
    Store,
    Droplets,
    CheckCircle2,
    Truck,
  ];

  const occasionIcons = [
    CalendarHeart,
    Sparkles,
    Users,
    Store,
    CheckCircle2,
  ];

  return (
    <div className="pb-20 lg:pb-0">
      {/* A. Hero Section */}
      <section className="relative overflow-hidden border-b border-surface-border bg-surface bg-atelier-grid">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 end-0 h-[420px] w-[420px] rounded-full bg-brass/10 blur-3xl"
        />
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6 animate-fade-up">
              <Badge
                variant="neutral"
                className="border-brass-border bg-brass-soft/80 text-brass-deep shadow-sm"
              >
                <MapPin className="h-3.5 w-3.5" />
                <span>{t.hero.eyebrow}</span>
              </Badge>

              <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.75rem]">
                {t.hero.headline}
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                {t.hero.subheadline}
              </p>

              {/* Flavour palette chips */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {products.map((flavour) => (
                  <span
                    key={flavour.id}
                    className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold shadow-sm"
                    style={{
                      backgroundColor: flavour.theme.softBg,
                      borderColor: flavour.theme.border,
                      color: flavour.theme.deepText,
                    }}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: flavour.theme.dot }}
                    />
                    {language === "ar" ? flavour.nameAr : flavour.nameFr}
                  </span>
                ))}
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <Button asChild size="lg" className="w-full sm:w-auto">
                  <Link to="/products#order-section">
                    <span>{t.hero.ctaPrimary}</span>
                    <DirectionalArrow className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <a href="#our-flavours">{t.hero.ctaSecondary}</a>
                </Button>
              </div>

              {/* Key Selling Highlights */}
              <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4">
                <div className="rounded-2xl border border-surface-border bg-white/95 p-3.5 shadow-sm">
                  <p className="font-display text-xl font-bold text-ink">
                    {t.hero.highlights.capacityTitle}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    {t.hero.highlights.capacityDesc}
                  </p>
                </div>
                <div className="rounded-2xl border border-surface-border bg-white/95 p-3.5 shadow-sm">
                  <p className="font-display text-xl font-bold text-ink">
                    {t.hero.highlights.priceTitle}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    {t.hero.highlights.priceDesc}
                  </p>
                </div>
                <div className="rounded-2xl border border-surface-border bg-white/95 p-3.5 shadow-sm">
                  <p className="font-display text-xl font-bold text-ink">
                    {t.hero.highlights.minTitle}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    {t.hero.highlights.minDesc}
                  </p>
                </div>
                <div className="rounded-2xl border border-brass-border bg-brass-soft/60 p-3.5 shadow-sm">
                  <p className="font-display text-xl font-bold text-ink">
                    {t.hero.highlights.deliveryTitle}
                  </p>
                  <p className="mt-0.5 text-xs text-brass-deep">
                    {t.hero.highlights.deliveryDesc}
                  </p>
                </div>
              </div>
            </div>

            {/* Hero Editorial Visual Frame */}
            <div className="lg:col-span-6">
              <div className="relative">
                <div className="overflow-hidden rounded-[2rem] border border-surface-border bg-white p-3.5 shadow-elevated">
                  <div className="overflow-hidden rounded-3xl bg-surface-muted">
                    <img
                      src={business.heroImage}
                      alt={business.brandName[language]}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 px-3 pt-3.5 pb-1">
                    <p className="text-xs text-ink-muted">
                      {t.hero.visualCaption}
                    </p>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-muted px-3 py-1 text-[11px] font-semibold text-ink">
                      {business.bottleSizeLitres} {t.common.litreShort} •{" "}
                      {business.bottlePriceMad} {t.common.currency}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. Our Flavours (Balanced 3x2 Editorial Grid) */}
      <section
        id="our-flavours"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brass-deep">
              {t.flavoursSection.eyebrow}
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-ink sm:text-5xl">
              {t.flavoursSection.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              {t.flavoursSection.subtitle}
            </p>
          </div>

          <Button asChild variant="outline" className="self-start md:self-auto">
            <Link to="/products#order-section">
              <span>{t.flavoursSection.viewAllCta}</span>
              {summary.totalBottles > 0 && (
                <span className="rounded-full bg-ink px-2 py-0.5 text-xs text-white">
                  {summary.totalBottles}
                </span>
              )}
              <DirectionalArrow className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}

          {/* 6th Editorial Order Summary Card to balance 3x2 grid */}
          <div className="flex flex-col justify-between rounded-3xl border border-ink/10 bg-ink p-7 text-white shadow-elevated">
            <div className="space-y-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-brass-border">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brass-border">
                {t.common.minOrderLabel}
              </p>
              <h3 className="font-display text-3xl font-bold leading-tight">
                {t.flavoursSection.viewAllCta}
              </h3>
              <p className="text-sm leading-relaxed text-stone-300">
                {t.common.preparedAfterConfirm}
              </p>
            </div>

            <div className="mt-8 space-y-4 border-t border-white/15 pt-5">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-stone-300">
                  {t.order.totalBottles} / {t.order.totalVolume}
                </span>
                <span className="text-sm font-bold">
                  {summary.totalBottles} • {summary.totalLitres}{" "}
                  {t.common.litreUnit}
                </span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-stone-300">
                  {t.order.totalPrice}
                </span>
                <span className="font-display text-3xl font-bold text-brass-border">
                  {summary.totalPriceMad} {t.common.currency}
                </span>
              </div>

              <Button asChild variant="whatsapp" size="lg" className="w-full">
                <Link to="/products#order-section">
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.nav.whatsappCta}</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* C. Why Choose Us */}
      <section className="border-y border-surface-border bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brass-deep">
              {t.whyChooseUs.eyebrow}
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-ink sm:text-5xl">
              {t.whyChooseUs.title}
            </h2>
            <p className="mt-3 text-base text-ink-secondary">
              {t.whyChooseUs.subtitle}
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.whyChooseUs.items.map((item, idx) => {
              const Icon = whyIcons[idx % whyIcons.length];
              return (
                <div
                  key={item.title}
                  className="group rounded-3xl border border-surface-border bg-surface/65 p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-brass-border hover:bg-white hover:shadow-card"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-surface-border bg-white text-ink shadow-sm transition-colors group-hover:bg-ink group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* D. Occasions Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[2rem] border border-surface-border bg-white p-3.5 shadow-elevated">
              <img
                src={business.occasionsImage}
                alt={t.occasions.title}
                loading="lazy"
                className="aspect-[16/10] w-full rounded-3xl object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brass-deep">
                {t.occasions.eyebrow}
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold text-ink sm:text-5xl">
                {t.occasions.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                {t.occasions.subtitle}
              </p>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              {t.occasions.list.map((occ, idx) => {
                const Icon = occasionIcons[idx % occasionIcons.length];
                return (
                  <div
                    key={occ.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-surface-border bg-white p-4 shadow-sm transition-colors hover:border-brass-border"
                  >
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brass-soft text-brass-deep">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-ink">
                        {occ.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                        {occ.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* E. How to Order Preview */}
      <section className="border-y border-surface-border bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brass-deep">
                {t.howToOrderPreview.eyebrow}
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold text-ink sm:text-5xl">
                {t.howToOrderPreview.title}
              </h2>
              <p className="mt-2 text-base text-ink-secondary">
                {t.howToOrderPreview.subtitle}
              </p>
            </div>
            <Button asChild variant="outline">
              <Link to="/how-to-order">
                <span>{t.howToOrderPreview.fullGuideCta}</span>
                <DirectionalArrow className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {t.howToOrderPreview.steps.map((s) => (
              <div
                key={s.step}
                className="relative rounded-3xl border border-surface-border bg-surface/70 p-7 transition-all hover:bg-white hover:shadow-card"
              >
                <span className="font-display text-5xl font-bold text-brass/45">
                  {s.step}
                </span>
                <h3 className="mt-3 text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {s.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-brass-border bg-brass-soft/60 px-5 py-4 text-center text-sm font-medium text-ink">
            {t.howToOrderPreview.confirmationNotice}
          </div>
        </div>
      </section>

      {/* F. Final CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-12 text-center text-white shadow-elevated sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 start-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-brass/20 blur-3xl"
          />
          <div className="relative mx-auto max-w-2xl space-y-5">
            <h2 className="font-display text-3xl font-bold sm:text-4xl lg:text-5xl">
              {t.finalCta.title}
            </h2>
            <p className="text-sm leading-relaxed text-stone-300 sm:text-base">
              {t.finalCta.subtitle}
            </p>
            <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
              <Button
                asChild
                variant="whatsapp"
                size="lg"
                className="w-full sm:w-auto"
              >
                <Link to="/products#order-section">
                  <MessageCircle className="h-5 w-5" />
                  <span>{t.finalCta.button}</span>
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white sm:w-auto"
              >
                <Link to="/contact">{t.finalCta.whatsappDirect}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <MobileOrderBar />
    </div>
  );
};
