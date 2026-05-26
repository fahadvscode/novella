"use client"

import { useState } from "react"
import { CheckCircle2 } from "lucide-react"
import { supabase } from "@/lib/supabase"

interface RegistrationFormProps {
  variant?: "hero" | "footer"
}

export function RegistrationForm({ variant = "hero" }: RegistrationFormProps) {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)
    setIsSubmitting(true)

    const form = e.currentTarget
    const formData = new FormData(form)

    const { error: insertError } = await supabase.from("novella_leads").insert({
      first_name: formData.get("firstName") as string,
      last_name: formData.get("lastName") as string,
      email: formData.get("email") as string,
      phone: (formData.get("phone") as string) || null,
      buyer_type: formData.get("buyerType") as string,
      home_interest: formData.get("homeInterest") as string,
      consent: true,
    })

    setIsSubmitting(false)
    if (insertError) {
      setError(insertError.message)
      return
    }
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div
        className={`flex flex-col items-center gap-3 rounded-lg p-8 text-center ${
          variant === "hero"
            ? "bg-card/80 backdrop-blur-sm"
            : "bg-card"
        }`}
      >
        <CheckCircle2 className="h-12 w-12 text-primary" />
        <h3 className="font-serif text-xl font-semibold text-foreground">
          {"You're on the list!"}
        </h3>
        <p className="text-sm text-muted-foreground">
          {"Thank you for registering. We'll be in touch with exclusive updates about Novella."}
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex flex-col gap-4 rounded-lg p-6 ${
        variant === "hero"
          ? "bg-card/80 backdrop-blur-sm shadow-lg lg:p-8"
          : "bg-card shadow-sm"
      }`}
    >
      <div className="flex flex-col gap-1">
        <h3 className="font-serif text-lg font-semibold text-foreground">
          {variant === "hero" ? "Register for VIP Updates" : "Get Priority Access"}
        </h3>
        <p className="text-sm text-muted-foreground">
          Be first to receive pricing, floor plans, and exclusive offers.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`firstName-${variant}`} className="text-xs font-medium text-foreground">
            First Name <span className="text-destructive">*</span>
          </label>
          <input
            id={`firstName-${variant}`}
            name="firstName"
            type="text"
            required
            className="rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder="First name"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`lastName-${variant}`} className="text-xs font-medium text-foreground">
            Last Name <span className="text-destructive">*</span>
          </label>
          <input
            id={`lastName-${variant}`}
            name="lastName"
            type="text"
            required
            className="rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder="Last name"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={`email-${variant}`} className="text-xs font-medium text-foreground">
          Email <span className="text-destructive">*</span>
        </label>
        <input
          id={`email-${variant}`}
          name="email"
          type="email"
          required
          className="rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          placeholder="your@email.com"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={`phone-${variant}`} className="text-xs font-medium text-foreground">
          Phone <span className="text-destructive">*</span>
        </label>
        <input
          id={`phone-${variant}`}
          name="phone"
          type="tel"
          required
          className="rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          placeholder="Your phone number"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`buyerType-${variant}`} className="text-xs font-medium text-foreground">
            I am a... <span className="text-destructive">*</span>
          </label>
          <select
            id={`buyerType-${variant}`}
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
          <label htmlFor={`homeInterest-${variant}`} className="text-xs font-medium text-foreground">
            Home Interest <span className="text-destructive">*</span>
          </label>
          <select
            id={`homeInterest-${variant}`}
            name="homeInterest"
            required
            className="rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="">Select size</option>
            <option value="38">{"38' Singles"}</option>
            <option value="41">{"41' Singles"}</option>
            <option value="50">{"50' Singles"}</option>
          </select>
        </div>
      </div>

      <label
        htmlFor={`consent-${variant}`}
        className="flex cursor-pointer items-start gap-3 rounded-lg border border-border/50 bg-muted/30 p-4 transition-colors hover:bg-muted/50 active:bg-muted/70"
      >
        <input
          id={`consent-${variant}`}
          name="consent"
          type="checkbox"
          required
          className="mt-0.5 h-6 min-h-[24px] w-6 min-w-[24px] shrink-0 rounded border-input text-primary accent-primary"
        />
        <span className="text-xs leading-relaxed text-muted-foreground">
          I agree to receive communications about Novella preconstruction homes from New Novella Homes. I understand I can unsubscribe at any time. We will never sell your information.
        </span>
      </label>

      {error && (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
      >
        {isSubmitting ? "Submitting..." : "Register for Updates"}
      </button>
    </form>
  )
}
