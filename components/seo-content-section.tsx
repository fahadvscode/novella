import Link from "next/link"
import { BUILDER } from "@/lib/site"
import { SiteDisclaimer } from "./site-disclaimer"

export function SeoContentSection() {
  return (
    <section
      id="novella-mississauga-detached-homes"
      className="border-t border-border bg-card py-24 lg:py-32"
    >
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Novella Mississauga: preconstruction detached homes in Meadowvale
        </h2>

        <div className="prose prose-neutral mt-8 max-w-none text-muted-foreground prose-headings:font-serif prose-headings:text-foreground prose-a:text-primary prose-a:no-underline hover:prose-a:underline">
          <p>
            <strong>Novella</strong> is a new master-planned community of{" "}
            <strong>single-detached preconstruction homes</strong> in{" "}
            <strong>Meadowvale, Mississauga</strong>, developed by{" "}
            <Link
              href={BUILDER.novellaUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {BUILDER.name}
            </Link>
            . The project offers rare new-build detached housing on generous{" "}
            <strong>38-foot, 41-foot, and 50-foot lots</strong>, with home sizes
            from approximately 2,105 to 3,748 square feet and estimated
            occupancy in <strong>2027</strong>. Pricing is listed from
            approximately <strong>$1,399,990 to $2,399,000</strong> (estimated),
            depending on lot size and model.
          </p>

          <h3>Where is Novella located?</h3>
          <p>
            Novella is situated near <strong>Lisgar Drive</strong> and{" "}
            <strong>Doug Leavens Boulevard</strong> in Meadowvale — one of
            Mississauga&apos;s most established family neighbourhoods. Residents
            benefit from proximity to Meadowvale GO Station, Highways 401, 403,
            and 407, top-rated schools, Osprey Marsh trails, Erin Mills Town
            Centre, and Credit Valley Hospital.
          </p>

          <h3>What incentives does Novella offer?</h3>
          <p>
            According to{" "}
            <Link
              href={BUILDER.novellaUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Greenpark Group
            </Link>
            , the current project offer is an{" "}
            <strong>extended deposit structure</strong>. Specific VIP incentives
            are released by the builder and may change over time. Promotions such
            as interest-free mortgages or purchase-price discounts that appear on
            third-party listing sites may be outdated; always confirm current
            incentives directly with the builder or your sales representative.
          </p>

          <h3>About the builder</h3>
          <p>
            {BUILDER.name} has built communities across Ontario since 1967. For
            official project information, visit the{" "}
            <Link
              href={BUILDER.novellaUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Novella page on greenparkgroup.ca
            </Link>
            .
          </p>

          <h3>Register for VIP access</h3>
          <p>
            Use this site to register for priority updates on{" "}
            <strong>Novella detached homes in Mississauga</strong> — including
            pricing, floor plans, deposit schedules, and availability for 38&apos;,
            41&apos;, and 50&apos; singles. Registration is free and does not
            obligate you to purchase.
          </p>
        </div>

        <SiteDisclaimer className="mt-8" />
      </div>
    </section>
  )
}
