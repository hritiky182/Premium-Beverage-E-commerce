import React, { useEffect, useState } from "react";
import { RotateCcw, Save, Settings2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  EditableBusinessFields,
  useBusinessSettings,
} from "@/context/BusinessSettingsContext";
import { useLanguage } from "@/context/LanguageContext";
import { useToast } from "@/context/ToastContext";

export const SettingsModal: React.FC = () => {
  const {
    editableFields,
    updateSettings,
    resetSettings,
    isSettingsModalOpen,
    closeSettingsModal,
  } = useBusinessSettings();
  const { t } = useLanguage();
  const { showToast } = useToast();

  const [draft, setDraft] = useState<EditableBusinessFields>(editableFields);

  useEffect(() => {
    if (isSettingsModalOpen) {
      setDraft(editableFields);
    }
  }, [isSettingsModalOpen, editableFields]);

  if (!isSettingsModalOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(draft);
    showToast({
      variant: "success",
      title: t.settingsModal.savedNotice,
    });
    closeSettingsModal();
  };

  const handleReset = () => {
    resetSettings();
    showToast({
      variant: "info",
      title: t.settingsModal.resetNotice,
    });
    closeSettingsModal();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
    >
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-surface-border bg-white p-6 shadow-elevated sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-muted text-ink">
              <Settings2 className="h-5 w-5" />
            </div>
            <div>
              <h2
                id="settings-modal-title"
                className="text-lg font-bold text-ink"
              >
                {t.settingsModal.title}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={closeSettingsModal}
            aria-label={t.common.close}
            className="rounded-full p-2 text-ink-muted hover:bg-surface-muted hover:text-ink"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
          {t.settingsModal.subtitle}
        </p>

        <form onSubmit={handleSave} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-ink">
                {t.settingsModal.brandNameFr}
              </label>
              <Input
                value={draft.brandNameFr}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, brandNameFr: e.target.value }))
                }
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-ink">
                {t.settingsModal.brandNameAr}
              </label>
              <Input
                dir="rtl"
                value={draft.brandNameAr}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, brandNameAr: e.target.value }))
                }
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-ink">
              {t.settingsModal.whatsappNumber}
            </label>
            <Input
              dir="ltr"
              placeholder="212600000000"
              value={draft.whatsappNumber}
              onChange={(e) =>
                setDraft((p) => ({ ...p, whatsappNumber: e.target.value }))
              }
            />
            <p className="mt-1 text-xs text-ink-muted">
              {t.settingsModal.whatsappHint}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-ink">
                {t.settingsModal.businessPhone}
              </label>
              <Input
                dir="ltr"
                value={draft.businessPhone}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, businessPhone: e.target.value }))
                }
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-ink">
                {t.settingsModal.businessEmail}
              </label>
              <Input
                dir="ltr"
                type="email"
                value={draft.businessEmail}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, businessEmail: e.target.value }))
                }
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-ink">
                {t.settingsModal.businessAddressFr}
              </label>
              <Input
                value={draft.businessAddressFr}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, businessAddressFr: e.target.value }))
                }
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-ink">
                {t.settingsModal.businessAddressAr}
              </label>
              <Input
                dir="rtl"
                value={draft.businessAddressAr}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, businessAddressAr: e.target.value }))
                }
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-surface-border">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleReset}
            >
              <RotateCcw className="h-4 w-4" />
              <span>{t.common.reset}</span>
            </Button>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={closeSettingsModal}
              >
                {t.common.close}
              </Button>
              <Button type="submit" size="sm">
                <Save className="h-4 w-4" />
                <span>{t.common.save}</span>
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
