import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  MessageCircle,
  PackageCheck,
  SlidersHorizontal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";

export const HowToOrder: React.FC = () => {
  const { isRtl, t } = useLanguage();
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  const stepIcons = [
    PackageCheck,
    SlidersHorizontal,
    ClipboardList,
    MessageCircle,
  ];

  return (
    <div className="pb-16">
      <section className="border-b border-surface-border bg-white bg-atelier-grid py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brass-deep">
            {t.howToOrderPage.eyebrow}
          </p>
          <h1 className="font-display mt-2 text-3xl font-bold text-ink sm:text-5xl">
            {t.howToOrderPage.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary">
            {t.howToOrderPage.subtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {t.howToOrderPage.steps.map((step, index) => {
            const Icon = stepIcons[index % stepIcons.length];
            return (
              <div
                key={step.number}
                className="flex flex-col justify-between rounded-3xl border border-surface-border bg-white p-7 shadow-card transition-all hover:border-brass-border"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brass-soft text-brass-deep">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-display text-5xl font-bold text-brass/40">
                      {step.number}
                    </span>
                  </div>
                  <h2 className="mt-5 text-xl font-bold text-ink">
                    {step.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Important Information Section */}
        <div className="mt-10 rounded-3xl border border-surface-border bg-white p-7 shadow-card sm:p-9">
          <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            {t.howToOrderPage.infoTitle}
          </h2>
          <ul className="mt-6 grid gap-3.5 sm:grid-cols-2">
            {t.howToOrderPage.rules.map((rule) => (
              <li
                key={rule}
                className="flex items-start gap-3 rounded-2xl border border-surface-border/70 bg-surface p-4 text-sm text-ink"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-surface-border pt-6">
            <p className="text-sm font-medium text-ink-secondary">
              {t.common.preparedAfterConfirm}
            </p>
            <Button asChild size="lg">
              <Link to="/products#order-section">
                <span>{t.howToOrderPage.ctaStart}</span>
                <DirectionalArrow className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
