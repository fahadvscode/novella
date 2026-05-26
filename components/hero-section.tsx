"use client"

import { useState } from "react"
import Image from "next/image"
import { Download, DollarSign } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { RegistrationForm } from "./registration-form"
import { PriceListLeadForm } from "./price-list-lead-form"
import { freeDocuments } from "@/lib/documents"

export function HeroSection() {
  const [priceListOpen, setPriceListOpen] = useState(false)

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden"
    >
      <div className="absolute inset-0">
        <Image
          src="https://cfzuypbljirmibmxpabi.supabase.co/storage/v1/object/public/rental-documents/1771030654683_Novella-in-Mississuaga.webp"
          alt="Novella preconstruction detached homes in Meadowvale Mississauga"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-foreground/50" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 pt-20 pb-16 lg:flex-row lg:items-center lg:gap-16">
        <div className="flex flex-1 flex-col items-center gap-6 text-center lg:items-start lg:text-left">
          <span className="inline-block rounded-full border border-primary-foreground/30 px-4 py-1.5 text-xs font-medium tracking-widest text-primary-foreground/90 uppercase">
            Preconstruction Homes in Meadowvale, Mississauga
          </span>
          <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-primary-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="text-balance">Novella Mississauga</span>
            <br />
            <span className="text-balance text-2xl font-normal italic sm:text-3xl md:text-4xl">
              Preconstruction 38&apos;, 41&apos; & 50&apos; detached homes in Meadowvale
            </span>
          </h1>
          <p className="max-w-lg text-2xl font-semibold text-primary-foreground sm:text-3xl">
            From $1,399,990 (estimated)
          </p>
          <div className="flex flex-col gap-2 rounded-lg border border-primary-foreground/30 bg-primary-foreground/10 px-4 py-3">
            <p className="text-sm font-semibold text-primary-foreground">
              Extended Deposit Structure*
            </p>
            <p className="text-xs leading-relaxed text-primary-foreground/80">
              Register for VIP access to current pricing, floor plans, and
              incentives for Novella detached homes in Meadowvale, Mississauga.
            </p>
          </div>
          <p className="max-w-lg text-xs text-primary-foreground/60">
            *Pricing, deposits, and incentives are subject to change. Confirm
            current offers with your sales representative.
          </p>
          <p className="max-w-lg text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
            Novella is a new master-planned community of preconstruction
            single-detached homes on {"38'"}, {"41'"}, and {"50'"} lots in
            Meadowvale, Mississauga — developed by Greenpark Group, near Lisgar
            Drive, Doug Leavens Boulevard, GO transit, and Highways 401 and 407.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#register"
              className="rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Register for Updates
            </a>
            <a
              href="#homes"
              className="rounded-md border border-primary-foreground/30 bg-transparent px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              Explore the Homes
            </a>
          </div>

          {/* Downloads & pricing — visible card */}
          <div className="w-full max-w-2xl rounded-xl border border-primary-foreground/20 bg-primary-foreground/10 px-5 py-4 backdrop-blur-sm">
            <p className="mb-3 text-sm font-semibold text-primary-foreground">
              Downloads & pricing
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => setPriceListOpen(true)}
                className="col-span-2 flex items-center justify-center gap-2 rounded-lg border-2 border-primary bg-primary/90 px-3 py-2.5 text-sm font-semibold text-primary-foreground shadow-md transition-colors hover:bg-primary sm:col-span-1"
              >
                <DollarSign className="h-4 w-4 shrink-0" />
                VIP pricing
              </button>
              {freeDocuments.map((doc) => (
                <a
                  key={doc.href}
                  href={doc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg border border-primary-foreground/20 bg-primary-foreground/10 px-3 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/20 hover:border-primary-foreground/30"
                >
                  <Download className="h-4 w-4 shrink-0" />
                  <span>{doc.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 w-full max-w-md lg:mt-0">
          <RegistrationForm variant="hero" />
        </div>
      </div>

      <Dialog open={priceListOpen} onOpenChange={setPriceListOpen}>
        <DialogContent className="flex max-h-[90dvh] max-w-md flex-col overflow-hidden sm:max-w-md">
          <DialogHeader className="shrink-0">
            <DialogTitle className="font-serif">Get the Price List</DialogTitle>
            <DialogDescription>
              Share your details and we&apos;ll send you current pricing for Novella
              homes. Your information is secure and will only be used to provide the
              price list and relevant updates.
            </DialogDescription>
          </DialogHeader>
          <div className="flex min-h-0 flex-1 flex-col">
            <PriceListLeadForm
              onSuccess={() => setPriceListOpen(false)}
              onCancel={() => setPriceListOpen(false)}
            />
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}
