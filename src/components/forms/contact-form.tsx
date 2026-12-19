"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Info, Mail, MessageCircle, Phone } from "lucide-react";
import { contactFormSchema, type ContactFormValues } from "@/lib/validation";
import { SITE } from "@/data/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const INDUSTRIES = [
  "Healthcare",
  "Education",
  "E-commerce",
  "Startup / SaaS",
  "Service Business",
  "Other",
] as const;

const SERVICES = [
  "LVS90 Healthcare Growth System",
  "AGN90 Education Growth System",
  "Performance Marketing (Google & Meta Ads)",
  "SEO & Local SEO",
  "Social Media Management",
  "Creative Design & Branding",
  "Website Design & Development",
  "Public Relations",
  "Lead Generation & Funnels",
  "Lead Nurturing & Automation",
  "Full Growth Strategy Consultation",
] as const;

const inputClass =
  "mt-1.5 w-full rounded-xl border border-border-strong bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-ring min-h-[44px]";

const labelClass = "block text-sm font-semibold text-foreground";
const errorClass = "mt-1.5 text-xs font-medium text-accent-ink";

/**
 * Frontend-only enquiry form with Zod validation and accessible error wiring.
 * Intentionally stores zero personal data in localStorage/sessionStorage and
 * presents an honest demo/prototype submission state until a secure backend
 * endpoint is configured.
 */
export function ContactForm() {
  const [submittedSummary, setSubmittedSummary] = useState<{
    organisation: string;
    serviceRequired: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      workEmail: "",
      phoneNumber: "",
      organisation: "",
      city: "",
      currentChallenge: "",
      desiredOutcome: "",
      additionalMessage: "",
    },
  });

  const onSubmit = (values: ContactFormValues) => {
    // Frontend-only prototype state: nothing transmitted or saved to localStorage
    setSubmittedSummary({
      organisation: values.organisation,
      serviceRequired: values.serviceRequired,
    });
    reset();
  };

  if (submittedSummary) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-3xl border border-brand-orange/45 bg-surface p-6 sm:p-8"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-accent-ink" aria-hidden="true" />
          <div className="space-y-3">
            <h3 className="font-display text-xl font-bold text-foreground">
              Demo Form Validation Complete
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Your enquiry preview for{" "}
              <strong className="text-foreground">{submittedSummary.organisation}</strong> (
              {submittedSummary.serviceRequired}) passed all client-side checks.{" "}
              <strong className="text-foreground">
                Because this website is frontend-only, no message has been sent to a server and no
                personal data was stored in your browser.
              </strong>
            </p>
            <p className="text-sm text-muted-foreground">
              To reach Vriddhi Media directly right now, use any verified contact channel below:
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <Button asChild variant="primary" size="sm">
                <a href={`mailto:${SITE.contact.email}`}>
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email Us
                </a>
              </Button>
              <Button asChild variant="secondary" size="sm">
                <a href={SITE.contact.whatsAppHref} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </Button>
              <Button asChild variant="outline" size="sm">
                <a href={SITE.contact.phoneLinks[0]}>
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {SITE.contact.phones[0]}
                </a>
              </Button>
            </div>
            <div className="pt-3">
              <button
                type="button"
                onClick={() => setSubmittedSummary(null)}
                className="text-sm font-semibold text-primary-ink underline underline-offset-4 hover:text-accent-ink"
              >
                Fill another enquiry preview
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-3xl border border-border bg-surface p-6 sm:p-8"
    >
      <div className="flex items-start gap-2.5 rounded-xl border border-border bg-surface-subtle p-3.5 text-xs leading-relaxed text-muted-foreground">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink" aria-hidden="true" />
        <span>
          <strong>Prototype notice:</strong> This frontend form validates your inputs client-side
          and displays a preview state. No personal details are transmitted or stored in browser
          storage until a secure server endpoint is connected.
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className={labelClass}>
            Full Name <span className="text-accent-ink">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="e.g. Dr. Ananya Rao"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            className={cn(inputClass, errors.fullName && "border-brand-orange")}
            {...register("fullName")}
          />
          {errors.fullName && (
            <p id="fullName-error" role="alert" className={errorClass}>
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="workEmail" className={labelClass}>
            Work Email <span className="text-accent-ink">*</span>
          </label>
          <input
            id="workEmail"
            type="email"
            autoComplete="email"
            placeholder="name@organisation.com"
            aria-invalid={Boolean(errors.workEmail)}
            aria-describedby={errors.workEmail ? "workEmail-error" : undefined}
            className={cn(inputClass, errors.workEmail && "border-brand-orange")}
            {...register("workEmail")}
          />
          {errors.workEmail && (
            <p id="workEmail-error" role="alert" className={errorClass}>
              {errors.workEmail.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phoneNumber" className={labelClass}>
            Phone Number <span className="text-accent-ink">*</span>
          </label>
          <input
            id="phoneNumber"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98XXX XXXXX"
            aria-invalid={Boolean(errors.phoneNumber)}
            aria-describedby={errors.phoneNumber ? "phoneNumber-error" : undefined}
            className={cn(inputClass, errors.phoneNumber && "border-brand-orange")}
            {...register("phoneNumber")}
          />
          {errors.phoneNumber && (
            <p id="phoneNumber-error" role="alert" className={errorClass}>
              {errors.phoneNumber.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="organisation" className={labelClass}>
            Company / Institution Name <span className="text-accent-ink">*</span>
          </label>
          <input
            id="organisation"
            type="text"
            autoComplete="organization"
            placeholder="Hospital, school, clinic or brand"
            aria-invalid={Boolean(errors.organisation)}
            aria-describedby={errors.organisation ? "organisation-error" : undefined}
            className={cn(inputClass, errors.organisation && "border-brand-orange")}
            {...register("organisation")}
          />
          {errors.organisation && (
            <p id="organisation-error" role="alert" className={errorClass}>
              {errors.organisation.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="industry" className={labelClass}>
            Industry <span className="text-accent-ink">*</span>
          </label>
          <select
            id="industry"
            defaultValue=""
            aria-invalid={Boolean(errors.industry)}
            aria-describedby={errors.industry ? "industry-error" : undefined}
            className={cn(inputClass, errors.industry && "border-brand-orange")}
            {...register("industry")}
          >
            <option value="" disabled>
              Select your industry
            </option>
            {INDUSTRIES.map((ind) => (
              <option key={ind} value={ind}>
                {ind}
              </option>
            ))}
          </select>
          {errors.industry && (
            <p id="industry-error" role="alert" className={errorClass}>
              {errors.industry.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="city" className={labelClass}>
            City <span className="text-accent-ink">*</span>
          </label>
          <input
            id="city"
            type="text"
            autoComplete="address-level2"
            placeholder="e.g. Bengaluru"
            aria-invalid={Boolean(errors.city)}
            aria-describedby={errors.city ? "city-error" : undefined}
            className={cn(inputClass, errors.city && "border-brand-orange")}
            {...register("city")}
          />
          {errors.city && (
            <p id="city-error" role="alert" className={errorClass}>
              {errors.city.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="serviceRequired" className={labelClass}>
          Service Required <span className="text-accent-ink">*</span>
        </label>
        <select
          id="serviceRequired"
          defaultValue=""
          aria-invalid={Boolean(errors.serviceRequired)}
          aria-describedby={errors.serviceRequired ? "serviceRequired-error" : undefined}
          className={cn(inputClass, errors.serviceRequired && "border-brand-orange")}
          {...register("serviceRequired")}
        >
          <option value="" disabled>
            Select a primary service or growth system
          </option>
          {SERVICES.map((srv) => (
            <option key={srv} value={srv}>
              {srv}
            </option>
          ))}
        </select>
        {errors.serviceRequired && (
          <p id="serviceRequired-error" role="alert" className={errorClass}>
            {errors.serviceRequired.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="currentChallenge" className={labelClass}>
            Current Business Challenge <span className="text-accent-ink">*</span>
          </label>
          <textarea
            id="currentChallenge"
            rows={3}
            placeholder="e.g. Inconsistent local patient enquiries or high admission CPL"
            aria-invalid={Boolean(errors.currentChallenge)}
            aria-describedby={errors.currentChallenge ? "currentChallenge-error" : undefined}
            className={cn(inputClass, errors.currentChallenge && "border-brand-orange")}
            {...register("currentChallenge")}
          />
          {errors.currentChallenge && (
            <p id="currentChallenge-error" role="alert" className={errorClass}>
              {errors.currentChallenge.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="desiredOutcome" className={labelClass}>
            Desired Growth Outcome <span className="text-accent-ink">*</span>
          </label>
          <textarea
            id="desiredOutcome"
            rows={3}
            placeholder="e.g. Consistent monthly enquiries ahead of next season"
            aria-invalid={Boolean(errors.desiredOutcome)}
            aria-describedby={errors.desiredOutcome ? "desiredOutcome-error" : undefined}
            className={cn(inputClass, errors.desiredOutcome && "border-brand-orange")}
            {...register("desiredOutcome")}
          />
          {errors.desiredOutcome && (
            <p id="desiredOutcome-error" role="alert" className={errorClass}>
              {errors.desiredOutcome.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="additionalMessage" className={labelClass}>
          Additional Message <span className="text-xs font-normal text-muted-foreground">(Optional)</span>
        </label>
        <textarea
          id="additionalMessage"
          rows={3}
          placeholder="Share any website link, timeline or context..."
          aria-invalid={Boolean(errors.additionalMessage)}
          aria-describedby={errors.additionalMessage ? "additionalMessage-error" : undefined}
          className={cn(inputClass, errors.additionalMessage && "border-brand-orange")}
          {...register("additionalMessage")}
        />
        {errors.additionalMessage && (
          <p id="additionalMessage-error" role="alert" className={errorClass}>
            {errors.additionalMessage.message}
          </p>
        )}
      </div>

      <Button type="submit" size="lg" variant="primary" disabled={isSubmitting} className="w-full sm:w-auto">
        Preview Enquiry Submission
      </Button>
    </form>
  );
}
