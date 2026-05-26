import Image from "next/image"
import Link from "next/link"
import { BUILDER, SITE_NAME } from "@/lib/site"
import { SiteDisclaimer } from "./site-disclaimer"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <a href="#" className="block">
              <Image
                src="https://cfzuypbljirmibmxpabi.supabase.co/storage/v1/object/public/rental-documents/1771030384993_Novella.png"
                alt="Novella preconstruction detached homes in Meadowvale Mississauga"
                width={140}
                height={52}
                className="h-9 w-auto"
              />
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Independent VIP registration for Novella preconstruction detached
              homes in Meadowvale, Mississauga. Developed by{" "}
              <Link
                href={BUILDER.novellaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                {BUILDER.name}
              </Link>
              .
            </p>
          </div>

          <div className="flex flex-col items-center gap-4 md:items-end">
            <nav className="flex flex-wrap items-center justify-center gap-6" aria-label="Footer navigation">
              <a
                href="#about"
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                About
              </a>
              <a
                href="#homes"
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                Homes
              </a>
              <a
                href="#documents"
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                Documents
              </a>
              <a
                href="#location"
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                Location
              </a>
              <a
                href="#meadowvale-guide"
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                Guide
              </a>
              <a
                href="#faq"
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                FAQ
              </a>
              <a
                href="#register"
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                Register
              </a>
            </nav>
            <p className="text-xs text-muted-foreground">
              {"Prices and specifications subject to change without notice. Renderings are artist's concept. E.&O.E."}
            </p>
            <p className="text-xs text-muted-foreground">
              Builder:{" "}
              <Link
                href={BUILDER.homeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                greenparkgroup.ca
              </Link>
            </p>
            <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
            </p>
          </div>
        </div>
        <SiteDisclaimer className="mt-8 text-center" />
      </div>
    </footer>
  )
}
