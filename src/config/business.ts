import heroCollectionImg from "@/assets/images/hero-collection.svg";
import occasionsCelebrationImg from "@/assets/images/occasions-celebration.svg";

export type LanguageCode = "fr" | "ar";

export interface LocalizedText {
  fr: string;
  ar: string;
}

export interface BusinessConfig {
  brandName: LocalizedText;
  brandTagline: LocalizedText;
  logoUrl: string;
  /**
   * PLACEHOLDER WHATSAPP NUMBER:
   * Replace with your real Moroccan WhatsApp number in international format without '+' or spaces
   * (example: "212612345678"). Set to "" to disable WhatsApp links and show a configuration notice.
   */
  whatsappNumber: string;
  /**
   * PLACEHOLDER PHONE NUMBER:
   * Replace with the business phone number or leave empty to display an editable placeholder notice.
   */
  businessPhone: string;
  /** Optional email — leave empty if unavailable. */
  businessEmail: string;
  /** Optional street address in Meknes — leave empty if unavailable. */
  businessAddress: LocalizedText;
  /** Optional availability note — leave empty if unavailable. */
  businessAvailability: LocalizedText;
  city: LocalizedText;
  country: LocalizedText;
  currency: "MAD";
  bottleSizeLitres: number;
  bottlePriceMad: number;
  minimumBottles: number;
  supportedLanguages: readonly LanguageCode[];
  defaultLanguage: LanguageCode;
  heroImage: string;
  occasionsImage: string;
}

/**
 * Centralized business configuration.
 * All pricing rules, minimum order limits, brand labels, and contact placeholders live here.
 * Customer-editable overrides can also be saved in localStorage via BusinessSettingsContext.
 */
export const DEFAULT_BUSINESS_CONFIG: BusinessConfig = {
  brandName: {
    fr: "Maison Safa",
    ar: "دار الصفا",
  },
  brandTagline: {
    fr: "Boissons non gazeuses • Meknès",
    ar: "مشروبات غير غازية • مكناس",
  },
  logoUrl: "",
  // PLACEHOLDER: Replace "212600000000" with the real business WhatsApp number (e.g. "212612345678").
  whatsappNumber: "212600000000",
  // PLACEHOLDER: Replace with your real business phone number.
  businessPhone: "+212 6 00 00 00 00",
  // Leave empty until a real business email is configured.
  businessEmail: "",
  // Leave empty until a specific street address is configured.
  businessAddress: {
    fr: "",
    ar: "",
  },
  // Leave empty until official hours/availability are configured.
  businessAvailability: {
    fr: "",
    ar: "",
  },
  city: {
    fr: "Meknès",
    ar: "مكناس",
  },
  country: {
    fr: "Maroc",
    ar: "المغرب",
  },
  currency: "MAD",
  bottleSizeLitres: 5,
  bottlePriceMad: 30,
  minimumBottles: 4,
  supportedLanguages: ["fr", "ar"] as const,
  defaultLanguage: "fr",
  heroImage: heroCollectionImg,
  occasionsImage: occasionsCelebrationImg,
};

export const MINIMUM_ORDER_LITRES =
  DEFAULT_BUSINESS_CONFIG.minimumBottles * DEFAULT_BUSINESS_CONFIG.bottleSizeLitres;
