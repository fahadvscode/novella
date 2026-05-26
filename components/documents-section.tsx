"use client"

import { useState } from "react"
import {
  FileText,
  Download,
  DollarSign,
  ChevronRight,
  Map,
  FileCheck,
  BookOpen,
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { PriceListLeadForm } from "./price-list-lead-form"
import { freeDocuments } from "@/lib/documents"

const documentCards = [
  { ...freeDocuments[0], icon: FileText, fullLabel: "38' Singles Floor Plans" },
  { ...freeDocuments[1], icon: FileText, fullLabel: "41' Singles Floor Plans" },
  { ...freeDocuments[2], icon: FileText, fullLabel: "50' Singles Floor Plans" },
  { ...freeDocuments[3], icon: BookOpen, fullLabel: "Brochure" },
  { ...freeDocuments[4], icon: FileCheck, fullLabel: "Features & Finishes Sheet" },
  { ...freeDocuments[5], icon: Map, fullLabel: "Site Plan" },
]

export function DocumentsSection() {
  const [priceListOpen, setPriceListOpen] = useState(false)

  return (
    <>
      <section id="documents" className="bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-medium tracking-widest text-primary uppercase">
              Resources
            </span>
            <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              <span className="text-balance">Download brochures & floor plans</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Download Novella floor plans, brochures, and community documents —
              free marketing materials for this Meadowvale Mississauga development.
            </p>
          </div>

          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {/* Price List — highlighted, gated */}
            <button
              type="button"
              onClick={() => setPriceListOpen(true)}
              className="group flex flex-col items-start gap-3 overflow-hidden rounded-xl border-2 border-primary bg-primary/10 p-6 text-left shadow-md transition-all hover:border-primary hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <DollarSign className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground">
                  Price List
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Fill out a short form to receive current pricing for Novella homes.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                Get pricing
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </button>

            {/* Free PDFs */}
            {documentCards.map((doc) => (
              <a
                key={doc.href}
                href={doc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-start gap-3 rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <doc.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-foreground">
                    {doc.fullLabel}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Free download · PDF
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                  Download
                  <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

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
    </>
  )
}
