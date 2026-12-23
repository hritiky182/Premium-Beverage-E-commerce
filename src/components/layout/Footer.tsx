import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Settings2, MessageCircle } from "lucide-react";
import { BrandLogo } from "@/components/common/BrandLogo";
import { useBusinessSettings } from "@/context/BusinessSettingsContext";
import { useLanguage } from "@/context/LanguageContext";

export const Footer: React.FC = () => {
  const { business, openSettingsModal } = useBusinessSettings();
  const { language, t } = useLanguage();

  return (
    <footer className="border-t border-surface-border bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <BrandLogo />
            <p className="text-sm leading-relaxed text-ink-secondary">
              {t.footer.tagline}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-surface-border bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-secondary">
              <MapPin className="h-3.5 w-3.5 text-ink" />
              <span>
                {business.city[language]}, {business.country[language]}
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink">
              {t.footer.navTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
              <li>
                <Link to="/" className="hover:text-ink transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="hover:text-ink transition-colors"
                >
                  {t.nav.flavours}
                </Link>
              </li>
              <li>
                <Link
                  to="/how-to-order"
                  className="hover:text-ink transition-colors"
                >
                  {t.nav.howToOrder}
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-ink transition-colors"
                >
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink">
              {t.footer.rulesTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
              <li>{t.common.capacityPerBottle}</li>
              <li>
                {business.bottlePriceMad} {t.common.currency} {t.common.perBottle}
              </li>
              <li>{t.common.minOrderLabel}</li>
              <li>{t.common.singleFlavourNote}</li>
              <li className="text-ink font-medium">
                {t.footer.confirmReminder}
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-ink">
              {t.footer.contactTitle}
            </h3>
            <div className="space-y-2 text-sm text-ink-secondary">
              <p>{t.common.deliveryCity}</p>
              {business.businessPhone.trim() && (
                <p dir="ltr" className="font-medium text-ink text-start">
                  {business.businessPhone}
                </p>
              )}
              {business.businessEmail.trim() && (
                <p dir="ltr" className="text-start">
                  {business.businessEmail}
                </p>
              )}
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              <Link
                to="/products#order-section"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#168A45] px-4 py-2 text-xs font-semibold text-white hover:bg-[#13743A] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>{t.nav.whatsappCta}</span>
              </Link>
              <button
                type="button"
                onClick={openSettingsModal}
                className="inline-flex items-center gap-1.5 rounded-full border border-surface-border bg-surface px-3.5 py-2 text-xs font-medium text-ink-secondary hover:bg-surface-muted hover:text-ink transition-colors"
              >
                <Settings2 className="h-3.5 w-3.5" />
                <span>{t.footer.demoConfigBtn}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-surface-border pt-6 text-xs text-ink-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {business.brandName[language]} —{" "}
            {t.footer.copyright}
          </p>
          <p>{t.common.noOnlinePayment}</p>
        </div>
      </div>
    </footer>
  );
};
