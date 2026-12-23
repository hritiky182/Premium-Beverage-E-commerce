import { BusinessConfig, LanguageCode } from "@/config/business";
import { TRANSLATIONS } from "@/data/translations";
import { OrderSummaryMetrics } from "./pricing";
import { CustomerDetails } from "./validation";

export function sanitizeWhatsAppNumber(rawNumber: string): string {
  return rawNumber.replace(/\D/g, "");
}

export function isWhatsAppConfigured(rawNumber: string): boolean {
  const trimmed = rawNumber.trim();
  if (!trimmed) return false;
  const upper = trimmed.toUpperCase();
  if (
    upper.includes("X") ||
    upper.includes("PLACEHOLDER") ||
    upper.includes("CONFIGURE")
  ) {
    return false;
  }
  const digits = sanitizeWhatsAppNumber(trimmed);
  return digits.length >= 9 && digits.length <= 15;
}

export function buildOrderWhatsAppMessage(
  customer: CustomerDetails,
  summary: OrderSummaryMetrics,
  businessConfig: BusinessConfig,
  language: LanguageCode
): string {
  const msgT = TRANSLATIONS[language].order.whatsappMessage;
  const commonT = TRANSLATIONS[language].common;

  const lines: string[] = [
    msgT.greeting,
    "",
    msgT.customerSection,
    `${msgT.nameLabel}: ${customer.name.trim()}`,
    `${msgT.phoneLabel}: ${customer.phone.trim()}`,
    `${msgT.addressLabel}: ${customer.address.trim()}`,
    `${msgT.dateLabel}: ${customer.deliveryDate}`,
  ];

  if (customer.notes.trim()) {
    lines.push(`${msgT.notesLabel}: ${customer.notes.trim()}`);
  }

  lines.push("", msgT.orderSection);

  for (const item of summary.items) {
    const flavourLabel =
      language === "ar" ? item.product.nameAr : item.product.nameFr;
    const unitWord =
      item.quantity === 1 ? commonT.bottleSingular : commonT.bottlePlural;
    lines.push(`- ${flavourLabel}: ${item.quantity} ${unitWord}`);
  }

  lines.push(
    "",
    `${msgT.totalBottlesLabel}: ${summary.totalBottles}`,
    `${msgT.totalVolumeLabel}: ${summary.totalLitres} ${commonT.litreUnit}`,
    `${msgT.pricePerBottleLabel}: ${businessConfig.bottlePriceMad} ${commonT.currency}`,
    "",
    `${msgT.totalAmountLabel}: ${summary.totalPriceMad} ${commonT.currency}`,
    "",
    msgT.closing
  );

  return lines.join("\n");
}

export function buildWhatsAppUrl(
  rawNumber: string,
  message: string
): string | null {
  if (!isWhatsAppConfigured(rawNumber)) {
    return null;
  }
  const cleanNumber = sanitizeWhatsAppNumber(rawNumber);
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function openWhatsAppWithMessage(
  rawNumber: string,
  message: string
): { opened: boolean; url: string | null } {
  const url = buildWhatsAppUrl(rawNumber, message);
  if (!url) {
    return { opened: false, url: null };
  }
  window.open(url, "_blank", "noopener,noreferrer");
  return { opened: true, url };
}
