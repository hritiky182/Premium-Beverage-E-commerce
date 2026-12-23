import React, { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { Menu, MessageCircle, ShoppingBag, X } from "lucide-react";
import { BrandLogo } from "@/components/common/BrandLogo";
import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { useOrder } from "@/context/OrderContext";
import { cn } from "@/lib/utils";

export const Navbar: React.FC = () => {
  const { t } = useLanguage();
  const { summary } = useOrder();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { to: "/", label: t.nav.home },
    { to: "/products", label: t.nav.flavours },
    { to: "/how-to-order", label: t.nav.howToOrder },
    { to: "/contact", label: t.nav.contact },
  ];

  const handleOrderNavigate = () => {
    setMobileOpen(false);
    navigate("/products#order-section");
  };

  return (
    <header className="sticky top-0 z-40">
      {/* Subtle hospitality top strip */}
      <div className="bg-ink text-[11px] font-medium text-stone-200">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 sm:px-6 lg:px-8">
          <span className="truncate">{t.common.deliveryCity}</span>
          <span className="hidden sm:inline text-brass-border">
            {t.common.minOrderLabel} • {t.common.capacityPerBottle}
          </span>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <div className="border-b border-surface-border/80 bg-surface/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="shrink-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/20"
          >
            <BrandLogo />
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "rounded-full px-4 py-2 text-sm font-medium transition-all",
                    isActive
                      ? "bg-ink text-white shadow-sm"
                      : "text-ink-secondary hover:bg-surface-muted hover:text-ink"
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <LanguageSwitcher />
            <Button
              type="button"
              variant="whatsapp"
              size="sm"
              onClick={handleOrderNavigate}
              className="h-10 px-5 text-xs sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{t.nav.whatsappCta}</span>
              {summary.totalBottles > 0 && (
                <span className="ms-1 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-white/25 px-1.5 text-[11px] font-bold">
                  {summary.totalBottles}
                </span>
              )}
            </Button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitcher className="scale-95" />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-surface-border bg-white text-ink shadow-sm hover:bg-surface-muted"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-surface-border bg-white px-4 py-4 shadow-lg lg:hidden">
            <nav className="flex flex-col gap-1.5" aria-label="Mobile">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-ink text-white"
                        : "text-ink-secondary hover:bg-surface-muted hover:text-ink"
                    )
                  }
                >
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </nav>

            <div className="mt-4 pt-4 border-t border-surface-border flex flex-col gap-2.5">
              <Button
                type="button"
                variant="whatsapp"
                className="w-full justify-center"
                onClick={handleOrderNavigate}
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.nav.whatsappCta}</span>
                {summary.totalBottles > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 text-xs font-semibold">
                    <ShoppingBag className="h-3 w-3" />
                    {summary.totalBottles}
                  </span>
                )}
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
