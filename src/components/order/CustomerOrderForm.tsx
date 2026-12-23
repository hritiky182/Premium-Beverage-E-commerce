import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  Settings2,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { useBusinessSettings } from "@/context/BusinessSettingsContext";
import { useLanguage } from "@/context/LanguageContext";
import { useOrder } from "@/context/OrderContext";
import { useToast } from "@/context/ToastContext";
import {
  getTodayLocalISO,
  OrderValidationErrors,
  validateOrderSubmission,
} from "@/utils/validation";
import {
  buildOrderWhatsAppMessage,
  isWhatsAppConfigured,
  openWhatsAppWithMessage,
} from "@/utils/whatsapp";

export const CustomerOrderForm: React.FC = () => {
  const { business, openSettingsModal } = useBusinessSettings();
  const { language, t } = useLanguage();
  const { customer, summary, updateCustomerField } = useOrder();
  const { showToast } = useToast();

  const [errors, setErrors] = useState<OrderValidationErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [submissionStatus, setSubmissionStatus] = useState<
    "idle" | "opened" | "unconfigured"
  >("idle");
  const [copied, setCopied] = useState(false);

  const minDate = useMemo(getTodayLocalISO, []);
  const whatsappConfigured = isWhatsAppConfigured(business.whatsappNumber);

  const clearFieldError = (field: keyof OrderValidationErrors) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validateOrderSubmission(
      customer,
      summary.totalBottles,
      summary.minimumBottles,
      summary.minimumLitres,
      language
    );

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast({
        variant: "warning",
        title:
          validationErrors.minimumOrder ??
          Object.values(validationErrors)[0] ??
          t.common.requiredField,
      });
      return;
    }

    setErrors({});
    const message = buildOrderWhatsAppMessage(
      customer,
      summary,
      business,
      language
    );
    setSubmittedMessage(message);

    const result = openWhatsAppWithMessage(business.whatsappNumber, message);
    if (result.opened) {
      setSubmissionStatus("opened");
      showToast({
        variant: "success",
        title: t.order.afterSubmitTitle,
        description: t.common.preparedAfterConfirm,
      });
    } else {
      setSubmissionStatus("unconfigured");
      showToast({
        variant: "warning",
        title: t.order.unconfiguredTitle,
      });
    }
  };

  const handleCopyMessage = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      showToast({
        variant: "success",
        title: t.common.copied,
      });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  return (
    <div className="rounded-3xl border border-surface-border bg-white p-6 shadow-card sm:p-8">
      <div>
        <h3 className="font-display text-2xl font-bold text-ink sm:text-3xl">
          {t.order.formTitle}
        </h3>
        <p className="mt-1.5 text-sm text-ink-secondary">
          {t.order.formSubtitle}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        {/* Minimum order inline alert if user submits before 4 bottles */}
        {errors.minimumOrder && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <span>{errors.minimumOrder}</span>
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          {/* Name */}
          <div>
            <label
              htmlFor="order-customer-name"
              className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-ink"
            >
              <User className="h-4 w-4 text-ink-muted" />
              <span>{t.order.fields.name}</span>
              <span className="text-rose-600">*</span>
            </label>
            <Input
              id="order-customer-name"
              type="text"
              autoComplete="name"
              placeholder={t.order.fields.namePlaceholder}
              value={customer.name}
              onChange={(e) => {
                updateCustomerField("name", e.target.value);
                clearFieldError("name");
              }}
              aria-invalid={Boolean(errors.name)}
              className={errors.name ? "border-rose-400 focus:border-rose-500" : ""}
            />
            {errors.name && (
              <p className="mt-1.5 text-xs font-medium text-rose-600">
                {errors.name}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label
              htmlFor="order-customer-phone"
              className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-ink"
            >
              <Phone className="h-4 w-4 text-ink-muted" />
              <span>{t.order.fields.phone}</span>
              <span className="text-rose-600">*</span>
            </label>
            <Input
              id="order-customer-phone"
              type="tel"
              dir="ltr"
              autoComplete="tel"
              placeholder={t.order.fields.phonePlaceholder}
              value={customer.phone}
              onChange={(e) => {
                updateCustomerField("phone", e.target.value);
                clearFieldError("phone");
              }}
              aria-invalid={Boolean(errors.phone)}
              className={`text-start ${
                errors.phone ? "border-rose-400 focus:border-rose-500" : ""
              }`}
            />
            {errors.phone && (
              <p className="mt-1.5 text-xs font-medium text-rose-600">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        {/* Address */}
        <div>
          <label
            htmlFor="order-customer-address"
            className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-ink"
          >
            <MapPin className="h-4 w-4 text-ink-muted" />
            <span>{t.order.fields.address}</span>
            <span className="text-rose-600">*</span>
          </label>
          <Input
            id="order-customer-address"
            type="text"
            autoComplete="street-address"
            placeholder={t.order.fields.addressPlaceholder}
            value={customer.address}
            onChange={(e) => {
              updateCustomerField("address", e.target.value);
              clearFieldError("address");
            }}
            aria-invalid={Boolean(errors.address)}
            className={
              errors.address ? "border-rose-400 focus:border-rose-500" : ""
            }
          />
          {errors.address && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.address}
            </p>
          )}
        </div>

        {/* Preferred Delivery Date */}
        <div>
          <label
            htmlFor="order-delivery-date"
            className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-ink"
          >
            <Calendar className="h-4 w-4 text-ink-muted" />
            <span>{t.order.fields.deliveryDate}</span>
            <span className="text-rose-600">*</span>
          </label>
          <Input
            id="order-delivery-date"
            type="date"
            min={minDate}
            value={customer.deliveryDate}
            onChange={(e) => {
              updateCustomerField("deliveryDate", e.target.value);
              clearFieldError("deliveryDate");
            }}
            aria-invalid={Boolean(errors.deliveryDate)}
            className={
              errors.deliveryDate ? "border-rose-400 focus:border-rose-500" : ""
            }
          />
          {errors.deliveryDate && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.deliveryDate}
            </p>
          )}
        </div>

        {/* Order Notes */}
        <div>
          <label
            htmlFor="order-customer-notes"
            className="mb-1.5 flex items-center justify-between gap-2 text-sm font-semibold text-ink"
          >
            <span>{t.order.fields.notes}</span>
            <span className="text-xs font-normal text-ink-muted">
              {t.common.optional}
            </span>
          </label>
          <Textarea
            id="order-customer-notes"
            placeholder={t.order.fields.notesPlaceholder}
            value={customer.notes}
            onChange={(e) => updateCustomerField("notes", e.target.value)}
          />
        </div>

        {/* Submit Button + Disabled Explanation */}
        <div className="pt-2 space-y-3">
          {!whatsappConfigured && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs text-amber-900">
              <span>{t.order.unconfiguredTitle}</span>
              <button
                type="button"
                onClick={openSettingsModal}
                className="inline-flex items-center gap-1.5 font-semibold underline hover:text-amber-700"
              >
                <Settings2 className="h-3.5 w-3.5" />
                <span>{t.order.openSettingsCta}</span>
              </button>
            </div>
          )}

          <Button
            type="submit"
            variant="whatsapp"
            size="lg"
            disabled={!summary.isMinimumMet}
            className="w-full text-base"
          >
            <MessageCircle className="h-5 w-5" />
            <span>{t.order.submitBtn}</span>
          </Button>

          {!summary.isMinimumMet && (
            <p className="text-center text-xs font-medium text-amber-800">
              {t.order.validation.minimumNotMet
                .replace("{minBottles}", String(summary.minimumBottles))
                .replace("{minLitres}", String(summary.minimumLitres))}
            </p>
          )}
        </div>
      </form>

      {/* Post-Submit Status & WhatsApp Message Preview */}
      {submittedMessage && submissionStatus !== "idle" && (
        <div
          className={`mt-6 rounded-2xl border p-5 ${
            submissionStatus === "opened"
              ? "border-emerald-200 bg-emerald-50/60"
              : "border-amber-200 bg-amber-50/70"
          }`}
        >
          <div className="flex items-start gap-3">
            {submissionStatus === "opened" ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
            ) : (
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            )}
            <div className="min-w-0 flex-1">
              <h4 className="text-sm font-bold text-ink">
                {submissionStatus === "opened"
                  ? t.order.afterSubmitTitle
                  : t.order.unconfiguredTitle}
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                {submissionStatus === "opened"
                  ? t.order.afterSubmitBody
                  : t.order.unconfiguredBody}
              </p>

              {submissionStatus === "unconfigured" && (
                <button
                  type="button"
                  onClick={openSettingsModal}
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-stone-800"
                >
                  <Settings2 className="h-3.5 w-3.5" />
                  <span>{t.order.openSettingsCta}</span>
                </button>
              )}
            </div>
          </div>

          <div className="mt-4">
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-ink-secondary">
                {t.order.messagePreviewLabel}
              </span>
              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center gap-1 rounded-full border border-surface-border bg-white px-3 py-1 text-xs font-medium text-ink hover:bg-surface-muted transition-colors"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>{copied ? t.common.copied : t.common.copyMessage}</span>
              </button>
            </div>
            <pre className="max-h-56 overflow-y-auto whitespace-pre-wrap rounded-xl border border-surface-border bg-white p-3.5 font-sans text-xs leading-relaxed text-ink">
              {submittedMessage}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};
