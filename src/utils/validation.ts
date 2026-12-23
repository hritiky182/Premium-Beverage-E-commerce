import { LanguageCode } from "@/config/business";
import { TRANSLATIONS } from "@/data/translations";

export interface CustomerDetails {
  name: string;
  phone: string;
  address: string;
  deliveryDate: string;
  notes: string;
}

export interface OrderValidationErrors {
  minimumOrder?: string;
  name?: string;
  phone?: string;
  address?: string;
  deliveryDate?: string;
}

export function getTodayLocalISO(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function isValidPhoneNumber(phone: string): boolean {
  const trimmed = phone.trim();
  if (!trimmed) return false;
  // Allow +, spaces, dashes, parentheses, dots; require at least 9 digits
  if (!/^[+\d\s().-]+$/.test(trimmed)) return false;
  const digitsOnly = trimmed.replace(/\D/g, "");
  return digitsOnly.length >= 9 && digitsOnly.length <= 15;
}

export function isDateOnOrAfterToday(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const today = getTodayLocalISO();
  return dateStr >= today;
}

export function validateOrderSubmission(
  customer: CustomerDetails,
  totalBottles: number,
  minimumBottles: number,
  minimumLitres: number,
  language: LanguageCode
): OrderValidationErrors {
  const t = TRANSLATIONS[language].order.validation;
  const errors: OrderValidationErrors = {};

  if (totalBottles < minimumBottles) {
    errors.minimumOrder = t.minimumNotMet
      .replace("{minBottles}", String(minimumBottles))
      .replace("{minLitres}", String(minimumLitres));
  }

  if (customer.name.trim().length < 2) {
    errors.name = t.nameRequired;
  }

  if (!customer.phone.trim()) {
    errors.phone = t.phoneRequired;
  } else if (!isValidPhoneNumber(customer.phone)) {
    errors.phone = t.phoneInvalid;
  }

  if (customer.address.trim().length < 4) {
    errors.address = t.addressRequired;
  }

  if (!customer.deliveryDate) {
    errors.deliveryDate = t.dateRequired;
  } else if (!isDateOnOrAfterToday(customer.deliveryDate)) {
    errors.deliveryDate = t.dateInPast;
  }

  return errors;
}
