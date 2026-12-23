import React from "react";
import { Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

export const LanguageSwitcher: React.FC<{ className?: string }> = ({
  className,
}) => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.languageLabel}
      className={cn(
        "inline-flex items-center rounded-full border border-surface-border bg-white p-1 shadow-sm",
        className
      )}
    >
      <Globe className="ms-2 me-1 h-3.5 w-3.5 text-ink-muted hidden sm:block" />
      <button
        type="button"
        onClick={() => setLanguage("fr")}
        className={cn(
          "rounded-full px-3 py-1 text-xs font-semibold transition-all",
          language === "fr"
            ? "bg-ink text-white shadow-sm"
            : "text-ink-secondary hover:text-ink"
        )}
        aria-pressed={language === "fr"}
      >
        FR
      </button>
      <button
        type="button"
        onClick={() => setLanguage("ar")}
        className={cn(
          "rounded-full px-3 py-1 text-xs font-semibold transition-all",
          language === "ar"
            ? "bg-ink text-white shadow-sm"
            : "text-ink-secondary hover:text-ink"
        )}
        aria-pressed={language === "ar"}
      >
        العربية
      </button>
    </div>
  );
};
