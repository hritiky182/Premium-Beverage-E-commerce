import { BusinessConfig } from "@/config/business";
import { FlavourId, FlavourProduct } from "@/config/products";

export type OrderQuantities = Record<FlavourId, number>;

export interface OrderLineItem {
  product: FlavourProduct;
  quantity: number;
  lineTotalMad: number;
  lineLitres: number;
}

export interface OrderSummaryMetrics {
  items: OrderLineItem[];
  totalBottles: number;
  totalLitres: number;
  totalPriceMad: number;
  minimumBottles: number;
  minimumLitres: number;
  remainingBottles: number;
  isMinimumMet: boolean;
  progressPercent: number;
}

export function sanitizeQuantity(value: number): number {
  if (!Number.isFinite(value) || Number.isNaN(value)) return 0;
  return Math.max(0, Math.floor(value));
}

export function calculateOrderSummary(
  products: FlavourProduct[],
  quantities: OrderQuantities,
  businessConfig: Pick<
    BusinessConfig,
    "bottleSizeLitres" | "bottlePriceMad" | "minimumBottles"
  >
): OrderSummaryMetrics {
  const { bottleSizeLitres, bottlePriceMad, minimumBottles } = businessConfig;
  const minimumLitres = minimumBottles * bottleSizeLitres;

  const items: OrderLineItem[] = [];
  let totalBottles = 0;

  for (const product of products) {
    const qty = sanitizeQuantity(quantities[product.id] ?? 0);
    if (qty > 0) {
      items.push({
        product,
        quantity: qty,
        lineTotalMad: qty * product.priceMad,
        lineLitres: qty * product.bottleSizeLitres,
      });
      totalBottles += qty;
    }
  }

  const totalLitres = totalBottles * bottleSizeLitres;
  const totalPriceMad = totalBottles * bottlePriceMad;
  const remainingBottles = Math.max(0, minimumBottles - totalBottles);
  const isMinimumMet = totalBottles >= minimumBottles;
  const progressPercent = Math.min(
    100,
    Math.round((totalBottles / Math.max(1, minimumBottles)) * 100)
  );

  return {
    items,
    totalBottles,
    totalLitres,
    totalPriceMad,
    minimumBottles,
    minimumLitres,
    remainingBottles,
    isMinimumMet,
    progressPercent,
  };
}
