import React, { useState } from "react";
import {
  AlertTriangle,
  Building2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Settings2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { useBusinessSettings } from "@/context/BusinessSettingsContext";
import { useLanguage } from "@/context/LanguageContext";
import { useToast } from "@/context/ToastContext";
import { isValidPhoneNumber } from "@/utils/validation";
import { isWhatsAppConfigured, openWhatsAppWithMessage } from "@/utils/whatsapp";

export const Contact: React.FC = () => {
  const { business, openSettingsModal } = useBusinessSettings();
  const { language, t } = useLanguage();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedOnce, setSubmittedOnce] = useState(false);

  const whatsappConfigured = isWhatsAppConfigured(business.whatsappNumber);
  const addressText = business.businessAddress[language].trim();
  const availabilityText = business.businessAvailability[language].trim();

  const handleWhatsAppDirect = () => {
    const greeting =
      language === "ar"
        ? "السلام عليكم، أود الاستفسار عن طلب مشروبات."
        : "Bonjour, je souhaite obtenir des renseignements pour une commande de boissons.";

    const res = openWhatsAppWithMessage(business.whatsappNumber, greeting);
    if (!res.opened) {
      showToast({
        variant: "warning",
        title: t.order.unconfiguredTitle,
        description: t.order.unconfiguredBody,
      });
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = t.contactPage.formErrors.name;
    }
    if (!isValidPhoneNumber(form.phone)) {
      nextErrors.phone = t.contactPage.formErrors.phone;
    }
    if (form.message.trim().length < 5) {
      nextErrors.message = t.contactPage.formErrors.message;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmittedOnce(true);
    setForm({ name: "", phone: "", subject: "", message: "" });
    showToast({
      variant: "success",
      title: t.contactPage.sentToastTitle,
      description: t.contactPage.sentToastDesc,
    });
  };

  return (
    <div className="pb-16">
      <section className="border-b border-surface-border bg-white bg-atelier-grid py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brass-deep">
            {t.contactPage.eyebrow}
          </p>
          <h1 className="font-display mt-2 text-3xl font-bold text-ink sm:text-5xl">
            {t.contactPage.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary">
            {t.contactPage.subtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Business Contact Information */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl border border-surface-border bg-white p-6 shadow-card sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-2xl font-bold text-ink">
                  {t.contactPage.detailsTitle}
                </h2>
                <button
                  type="button"
                  onClick={openSettingsModal}
                  className="inline-flex items-center gap-1.5 rounded-full border border-surface-border bg-surface px-3 py-1 text-xs font-medium text-ink-secondary hover:bg-surface-muted hover:text-ink"
                >
                  <Settings2 className="h-3.5 w-3.5" />
                  <span>{t.footer.demoConfigBtn}</span>
                </button>
              </div>

              <div className="mt-6 space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brass-soft text-brass-deep">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-ink-muted">
                      {business.brandTagline[language]}
                    </p>
                    <p className="text-base font-bold text-ink">
                      {business.brandName[language]}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brass-soft text-brass-deep">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-ink-muted">
                      {t.contactPage.locationLabel}
                    </p>
                    <p className="text-sm font-semibold text-ink">
                      {business.city[language]}, {business.country[language]}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-secondary">
                      {t.common.deliveryCity}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brass-soft text-brass-deep">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-xs font-medium text-ink-muted">
                        {t.contactPage.phoneLabel}
                      </p>
                      <Badge variant="neutral" className="py-0.5 text-[10px]">
                        {t.contactPage.placeholderBadge}
                      </Badge>
                    </div>
                    <p
                      dir="ltr"
                      className="mt-0.5 text-sm font-semibold text-ink text-start"
                    >
                      {business.businessPhone.trim() ||
                        t.common.editablePlaceholder}
                    </p>
                  </div>
                </div>

                {addressText && (
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brass-soft text-brass-deep">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-ink-muted">
                        {t.contactPage.addressLabel}
                      </p>
                      <p className="text-sm font-semibold text-ink">
                        {addressText}
                      </p>
                    </div>
                  </div>
                )}

                {business.businessEmail.trim() && (
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brass-soft text-brass-deep">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-ink-muted">
                        {t.contactPage.emailLabel}
                      </p>
                      <p
                        dir="ltr"
                        className="text-sm font-semibold text-ink text-start"
                      >
                        {business.businessEmail}
                      </p>
                    </div>
                  </div>
                )}

                {availabilityText && (
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brass-soft text-brass-deep">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-ink-muted">
                        {t.contactPage.availabilityLabel}
                      </p>
                      <p className="text-sm font-semibold text-ink">
                        {availabilityText}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-7 pt-6 border-t border-surface-border space-y-3">
                {!whatsappConfigured && (
                  <div className="flex items-start gap-2 rounded-2xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    <span>{t.order.unconfiguredTitle}</span>
                  </div>
                )}
                <Button
                  type="button"
                  variant="whatsapp"
                  size="lg"
                  className="w-full"
                  onClick={handleWhatsAppDirect}
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>{t.contactPage.whatsappCardBtn}</span>
                </Button>
              </div>
            </div>
          </div>

          {/* Frontend Mock Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-surface-border bg-white p-6 shadow-card sm:p-8">
              <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                {t.contactPage.formTitle}
              </h2>
              <p className="mt-1.5 text-sm text-ink-secondary">
                {t.contactPage.formSubtitle}
              </p>

              {submittedOnce && (
                <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-900">
                  <p className="font-semibold">
                    {t.contactPage.sentToastTitle}
                  </p>
                  <p className="mt-1 text-xs text-emerald-800">
                    {t.contactPage.sentToastDesc}
                  </p>
                </div>
              )}

              <form
                onSubmit={handleContactSubmit}
                noValidate
                className="mt-6 space-y-4"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-sm font-semibold text-ink"
                    >
                      {t.contactPage.formFields.name}
                    </label>
                    <Input
                      id="contact-name"
                      placeholder={t.contactPage.formFields.namePlaceholder}
                      value={form.name}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, name: e.target.value }));
                        setErrors((p) => ({ ...p, name: "" }));
                      }}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-rose-600">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1.5 block text-sm font-semibold text-ink"
                    >
                      {t.contactPage.formFields.phone}
                    </label>
                    <Input
                      id="contact-phone"
                      type="tel"
                      dir="ltr"
                      className="text-start"
                      placeholder={t.contactPage.formFields.phonePlaceholder}
                      value={form.phone}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, phone: e.target.value }));
                        setErrors((p) => ({ ...p, phone: "" }));
                      }}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-rose-600">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 flex items-center justify-between text-sm font-semibold text-ink"
                  >
                    <span>{t.contactPage.formFields.subject}</span>
                    <span className="text-xs font-normal text-ink-muted">
                      {t.common.optional}
                    </span>
                  </label>
                  <Input
                    id="contact-subject"
                    placeholder={t.contactPage.formFields.subjectPlaceholder}
                    value={form.subject}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, subject: e.target.value }))
                    }
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-sm font-semibold text-ink"
                  >
                    {t.contactPage.formFields.message}
                  </label>
                  <Textarea
                    id="contact-message"
                    placeholder={t.contactPage.formFields.messagePlaceholder}
                    value={form.message}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, message: e.target.value }));
                      setErrors((p) => ({ ...p, message: "" }));
                    }}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-rose-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                <Button type="submit" size="lg" className="w-full sm:w-auto">
                  <Send className="h-4 w-4" />
                  <span>{t.contactPage.sendBtn}</span>
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
