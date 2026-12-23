import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { FLAVOUR_PRODUCTS, FlavourId, FlavourProduct } from "@/config/products";
import {
  calculateOrderSummary,
  OrderQuantities,
  OrderSummaryMetrics,
  sanitizeQuantity,
} from "@/utils/pricing";
import { CustomerDetails } from "@/utils/validation";
import { useBusinessSettings } from "./BusinessSettingsContext";

const ORDER_STORAGE_KEY = "safa_meknes_order_state_v1";

interface PersistedOrderState {
  quantities: OrderQuantities;
  customer: CustomerDetails;
}

interface OrderContextValue {
  products: FlavourProduct[];
  quantities: OrderQuantities;
  customer: CustomerDetails;
  summary: OrderSummaryMetrics;
  setProductQuantity: (flavourId: FlavourId, quantity: number) => void;
  incrementProduct: (flavourId: FlavourId, delta?: number) => void;
  decrementProduct: (flavourId: FlavourId) => void;
  clearOrder: () => void;
  updateCustomerField: <K extends keyof CustomerDetails>(
    field: K,
    value: CustomerDetails[K]
  ) => void;
}

const DEFAULT_QUANTITIES: OrderQuantities = {
  pistachio: 0,
  orange: 0,
  peach: 0,
  lemon: 0,
  strawberry: 0,
};

const DEFAULT_CUSTOMER: CustomerDetails = {
  name: "",
  phone: "",
  address: "",
  deliveryDate: "",
  notes: "",
};

const OrderContext = createContext<OrderContextValue | undefined>(undefined);

function getInitialOrderState(): PersistedOrderState {
  try {
    const raw = localStorage.getItem(ORDER_STORAGE_KEY);
    if (!raw) {
      return { quantities: DEFAULT_QUANTITIES, customer: DEFAULT_CUSTOMER };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedOrderState>;
    const nextQuantities: OrderQuantities = { ...DEFAULT_QUANTITIES };
    if (parsed.quantities) {
      for (const id of Object.keys(DEFAULT_QUANTITIES) as FlavourId[]) {
        nextQuantities[id] = sanitizeQuantity(parsed.quantities[id] ?? 0);
      }
    }
    const nextCustomer: CustomerDetails = {
      name: typeof parsed.customer?.name === "string" ? parsed.customer.name : "",
      phone:
        typeof parsed.customer?.phone === "string" ? parsed.customer.phone : "",
      address:
        typeof parsed.customer?.address === "string"
          ? parsed.customer.address
          : "",
      deliveryDate:
        typeof parsed.customer?.deliveryDate === "string"
          ? parsed.customer.deliveryDate
          : "",
      notes:
        typeof parsed.customer?.notes === "string" ? parsed.customer.notes : "",
    };
    return { quantities: nextQuantities, customer: nextCustomer };
  } catch {
    return { quantities: DEFAULT_QUANTITIES, customer: DEFAULT_CUSTOMER };
  }
}

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { business } = useBusinessSettings();
  const initial = useMemo(getInitialOrderState, []);

  const [quantities, setQuantities] = useState<OrderQuantities>(
    initial.quantities
  );
  const [customer, setCustomer] = useState<CustomerDetails>(initial.customer);

  const products = useMemo<FlavourProduct[]>(
    () =>
      FLAVOUR_PRODUCTS.map((item) => ({
        ...item,
        bottleSizeLitres: business.bottleSizeLitres,
        priceMad: business.bottlePriceMad,
      })),
    [business.bottlePriceMad, business.bottleSizeLitres]
  );

  useEffect(() => {
    try {
      localStorage.setItem(
        ORDER_STORAGE_KEY,
        JSON.stringify({ quantities, customer })
      );
    } catch {
      // Ignore storage access errors
    }
  }, [quantities, customer]);

  const setProductQuantity = (flavourId: FlavourId, quantity: number) => {
    const cleanQty = sanitizeQuantity(quantity);
    setQuantities((prev) => ({ ...prev, [flavourId]: cleanQty }));
  };

  const incrementProduct = (flavourId: FlavourId, delta = 1) => {
    setQuantities((prev) => ({
      ...prev,
      [flavourId]: sanitizeQuantity((prev[flavourId] ?? 0) + delta),
    }));
  };

  const decrementProduct = (flavourId: FlavourId) => {
    setQuantities((prev) => ({
      ...prev,
      [flavourId]: sanitizeQuantity((prev[flavourId] ?? 0) - 1),
    }));
  };

  const clearOrder = () => {
    setQuantities({ ...DEFAULT_QUANTITIES });
  };

  const updateCustomerField = <K extends keyof CustomerDetails>(
    field: K,
    value: CustomerDetails[K]
  ) => {
    setCustomer((prev) => ({ ...prev, [field]: value }));
  };

  const summary = useMemo(
    () => calculateOrderSummary(products, quantities, business),
    [products, quantities, business]
  );

  const value = useMemo<OrderContextValue>(
    () => ({
      products,
      quantities,
      customer,
      summary,
      setProductQuantity,
      incrementProduct,
      decrementProduct,
      clearOrder,
      updateCustomerField,
    }),
    [products, quantities, customer, summary]
  );

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
};

export function useOrder(): OrderContextValue {
  const ctx = useContext(OrderContext);
  if (!ctx) {
    throw new Error("useOrder must be used within an OrderProvider");
  }
  return ctx;
}
