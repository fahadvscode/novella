"use client"

import { useState } from "react"
import { CheckCircle2 } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { Button } from "@/components/ui/button"

interface PriceListLeadFormProps {
  onSuccess?: () => void
  onCancel?: () => void
}

export function PriceListLeadForm({ onSuccess, onCancel }: PriceListLeadFormProps) {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)
    setIsSubmitting(true)

    const form = e.currentTarget
    const formData = new FormData(form)

    const basePayload = {
      first_name: formData.get("firstName") as string,
      last_name: formData.get("lastName") as string,
      email: formData.get("email") as string,
      phone: (formData.get("phone") as string) || null,
      buyer_type: formData.get("buyerType") as string,
      home_interest: formData.get("homeInterest") as string,
      consent: true,
    }

    let insertError = (await supabase.from("novella_leads").insert({
      ...basePayload,
      lead_type: "price_list",
    })).error

    // Fallback if lead_type column doesn't exist (run supabase/novella_leads_lead_type.sql)
    if (insertError?.message?.includes("lead_type")) {
      insertError = (await supabase.from("novella_leads").insert(basePayload)).error
    }

    setIsSubmitting(false)
    if (insertError) {
      setError(insertError.message)
      return
    }
    setIsSubmitted(true)
    // Small delay so user sees success message before dialog closes
    setTimeout(() => onSuccess?.(), 1500)
  }

  if (isSubmitted) {
    return (
      <div className="flex flex-col items-center gap-4 py-4 text-center">
        <CheckCircle2 className="h-14 w-14 text-primary" />
        <div>
          <h3 className="font-serif text-lg font-semibold text-foreground">
            Price list on the way
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            We&apos;ve received your request and will email you the price list shortly.
          </p>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col gap-0">
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-1 -mx-1 sm:mx-0 sm:px-0">
      <div className="flex flex-col gap-4 pb-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="pl-firstName"
            className="text-xs font-medium text-foreground"
          >
            First Name <span className="text-destructive">*</span>
          </label>
          <input
            id="pl-firstName"
            name="firstName"
            type="text"
            required
            className="rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder="First name"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="pl-lastName"
            className="text-xs font-medium text-foreground"
          >
            Last Name <span className="text-destructive">*</span>
          </label>
          <input
            id="pl-lastName"
            name="lastName"
            type="text"
            required
            className="rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder="Last name"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="pl-email" className="text-xs font-medium text-foreground">
          Email <span className="text-destructive">*</span>
        </label>
        <input
          id="pl-email"
          name="email"
          type="email"
          required
          className="rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          placeholder="your@email.com"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="pl-phone" className="text-xs font-medium text-foreground">
          Phone <span className="text-destructive">*</span>
        </label>
        <input
          id="pl-phone"
          name="phone"
          type="tel"
          required
          className="rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          placeholder="Your phone number"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="pl-buyerType"
            className="text-xs font-medium text-foreground"
          >
            I am a... <span className="text-destructive">*</span>
          </label>
          <select
            id="pl-buyerType"
            name="buyerType"
            required
            className="rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="">Select one</option>
            <option value="end-user">Home Buyer</option>
            <option value="investor">Investor</option>
            <option value="agent">Agent</option>
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="pl-homeInterest"
            className="text-xs font-medium text-foreground"
          >
            Home Interest <span className="text-destructive">*</span>
          </label>
          <select
            id="pl-homeInterest"
            name="homeInterest"
            required
            className="rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="">Select size</option>
            <option value="38">38&apos; Singles</option>
            <option value="41">41&apos; Singles</option>
            <option value="50">50&apos; Singles</option>
          </select>
        </div>
      </div>

      <label
        htmlFor="pl-consent"
        className="flex cursor-pointer items-start gap-3 rounded-lg border border-border/50 bg-muted/30 p-4 transition-colors hover:bg-muted/50 active:bg-muted/70"
      >
        <input
          id="pl-consent"
          name="consent"
          type="checkbox"
          required
          className="mt-0.5 h-6 min-h-[24px] w-6 min-w-[24px] shrink-0 rounded border-input text-primary accent-primary"
        />
        <span className="text-xs leading-relaxed text-muted-foreground">
          I agree to receive the price list and relevant updates about Novella
          from New Novella Homes. I can unsubscribe at any time.
        </span>
      </label>

      {error && (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      )}
      </div>
      </div>

      {/* Fixed footer — always visible above browser bar on mobile */}
      <div className="flex shrink-0 flex-col-reverse gap-3 border-t border-border bg-background pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:flex-row sm:pt-4">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="min-h-[48px] flex-1 px-6 sm:flex-none"
        >
          {isSubmitting ? "Submitting..." : "Send me the price list"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isSubmitting}
          className="min-h-[48px]"
        >
          Cancel
        </Button>
      </div>
    </form>
  )
}
