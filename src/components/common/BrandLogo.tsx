import React from "react";
import { useBusinessSettings } from "@/context/BusinessSettingsContext";
import { useLanguage } from "@/context/LanguageContext";

export const BrandLogo: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { business } = useBusinessSettings();
  const { language } = useLanguage();
  const brandName = business.brandName[language];
  const tagline = business.brandTagline[language];

  return (
    <div className="flex items-center gap-3">
      {business.logoUrl ? (
        <img
          src={business.logoUrl}
          alt={brandName}
          className="h-10 w-10 rounded-xl object-contain"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-surface-border bg-ink text-white shadow-sm"
        >
          <svg
            viewBox="0 0 32 32"
            className="h-5 w-5"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 6H20L21 10C22.5 11.8 24 14 24 17V24C24 25.6569 22.6569 27 21 27H11C9.34315 27 8 25.6569 8 24V17C8 14 9.5 11.8 11 10L12 6Z"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path
              d="M10.5 18.5C13 17 19 20 21.5 18.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </div>
      )}
      <div className="min-w-0">
        <span className="font-display block truncate text-xl font-bold tracking-tight text-ink sm:text-2xl">
          {brandName}
        </span>
        {!compact && (
          <span className="block truncate text-[11px] font-medium text-ink-muted">
            {tagline}
          </span>
        )}
      </div>
    </div>
  );
};
