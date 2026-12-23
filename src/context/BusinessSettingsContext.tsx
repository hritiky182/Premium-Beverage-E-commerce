import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { BusinessConfig, DEFAULT_BUSINESS_CONFIG } from "@/config/business";

const BUSINESS_STORAGE_KEY = "safa_meknes_business_settings_v1";

export interface EditableBusinessFields {
  brandNameFr: string;
  brandNameAr: string;
  whatsappNumber: string;
  businessPhone: string;
  businessEmail: string;
  businessAddressFr: string;
  businessAddressAr: string;
}

interface BusinessSettingsContextValue {
  business: BusinessConfig;
  editableFields: EditableBusinessFields;
  updateSettings: (next: EditableBusinessFields) => void;
  resetSettings: () => void;
  isSettingsModalOpen: boolean;
  openSettingsModal: () => void;
  closeSettingsModal: () => void;
}

const BusinessSettingsContext = createContext<
  BusinessSettingsContextValue | undefined
>(undefined);

function getDefaultEditableFields(): EditableBusinessFields {
  return {
    brandNameFr: DEFAULT_BUSINESS_CONFIG.brandName.fr,
    brandNameAr: DEFAULT_BUSINESS_CONFIG.brandName.ar,
    whatsappNumber: DEFAULT_BUSINESS_CONFIG.whatsappNumber,
    businessPhone: DEFAULT_BUSINESS_CONFIG.businessPhone,
    businessEmail: DEFAULT_BUSINESS_CONFIG.businessEmail,
    businessAddressFr: DEFAULT_BUSINESS_CONFIG.businessAddress.fr,
    businessAddressAr: DEFAULT_BUSINESS_CONFIG.businessAddress.ar,
  };
}

function getInitialEditableFields(): EditableBusinessFields {
  const fallback = getDefaultEditableFields();
  try {
    const raw = localStorage.getItem(BUSINESS_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<EditableBusinessFields>;
    return {
      brandNameFr:
        typeof parsed.brandNameFr === "string"
          ? parsed.brandNameFr
          : fallback.brandNameFr,
      brandNameAr:
        typeof parsed.brandNameAr === "string"
          ? parsed.brandNameAr
          : fallback.brandNameAr,
      whatsappNumber:
        typeof parsed.whatsappNumber === "string"
          ? parsed.whatsappNumber
          : fallback.whatsappNumber,
      businessPhone:
        typeof parsed.businessPhone === "string"
          ? parsed.businessPhone
          : fallback.businessPhone,
      businessEmail:
        typeof parsed.businessEmail === "string"
          ? parsed.businessEmail
          : fallback.businessEmail,
      businessAddressFr:
        typeof parsed.businessAddressFr === "string"
          ? parsed.businessAddressFr
          : fallback.businessAddressFr,
      businessAddressAr:
        typeof parsed.businessAddressAr === "string"
          ? parsed.businessAddressAr
          : fallback.businessAddressAr,
    };
  } catch {
    return fallback;
  }
}

export const BusinessSettingsProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [editableFields, setEditableFields] = useState<EditableBusinessFields>(
    getInitialEditableFields
  );
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(BUSINESS_STORAGE_KEY, JSON.stringify(editableFields));
    } catch {
      // Ignore storage access issues
    }
  }, [editableFields]);

  const business = useMemo<BusinessConfig>(
    () => ({
      ...DEFAULT_BUSINESS_CONFIG,
      brandName: {
        fr: editableFields.brandNameFr.trim() || DEFAULT_BUSINESS_CONFIG.brandName.fr,
        ar: editableFields.brandNameAr.trim() || DEFAULT_BUSINESS_CONFIG.brandName.ar,
      },
      whatsappNumber: editableFields.whatsappNumber,
      businessPhone: editableFields.businessPhone,
      businessEmail: editableFields.businessEmail,
      businessAddress: {
        fr: editableFields.businessAddressFr,
        ar: editableFields.businessAddressAr,
      },
    }),
    [editableFields]
  );

  const updateSettings = (next: EditableBusinessFields) => {
    setEditableFields(next);
  };

  const resetSettings = () => {
    const defaults = getDefaultEditableFields();
    setEditableFields(defaults);
    try {
      localStorage.removeItem(BUSINESS_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const value = useMemo<BusinessSettingsContextValue>(
    () => ({
      business,
      editableFields,
      updateSettings,
      resetSettings,
      isSettingsModalOpen,
      openSettingsModal: () => setIsSettingsModalOpen(true),
      closeSettingsModal: () => setIsSettingsModalOpen(false),
    }),
    [business, editableFields, isSettingsModalOpen]
  );

  return (
    <BusinessSettingsContext.Provider value={value}>
      {children}
    </BusinessSettingsContext.Provider>
  );
};

export function useBusinessSettings(): BusinessSettingsContextValue {
  const ctx = useContext(BusinessSettingsContext);
  if (!ctx) {
    throw new Error(
      "useBusinessSettings must be used within a BusinessSettingsProvider"
    );
  }
  return ctx;
}
