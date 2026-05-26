import Link from "next/link"
import { BUILDER } from "@/lib/site"
import { PROJECT } from "@/lib/seo"
import { SiteDisclaimer } from "./site-disclaimer"

export function SeoContentSection() {
  return (
    <section
      id="novella-mississauga-detached-homes"
      className="border-t border-border bg-card py-24 lg:py-32"
      aria-labelledby="seo-content-heading"
    >
      <div className="mx-auto max-w-3xl px-6">
        <h2
          id="seo-content-heading"
          className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
        >
          Novella Mississauga: preconstruction detached homes in Meadowvale
        </h2>

        <div className="prose prose-neutral mt-8 max-w-none text-muted-foreground prose-headings:font-serif prose-headings:text-foreground prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-strong:text-foreground">
          <p>
            <strong>Novella</strong> is a new master-planned community of{" "}
            <strong>{PROJECT.homeType.toLowerCase()}</strong> in{" "}
            <strong>
              {PROJECT.neighbourhood}, {PROJECT.city}
            </strong>
            , developed by{" "}
            <Link
              href={BUILDER.novellaUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {BUILDER.name}
            </Link>
            . The project is <strong>{PROJECT.status.toLowerCase()}</strong>{" "}
            with a signature collection on{" "}
            <strong>{PROJECT.lotSizes.join(", ")} lots</strong>, home sizes from
            approximately <strong>{PROJECT.sqFtRange}</strong>, and estimated
            occupancy in <strong>{PROJECT.occupancy}</strong>. Pricing is listed
            from approximately <strong>
              {PROJECT.priceFrom} to {PROJECT.priceTo}
            </strong>{" "}
            (estimated), depending on lot size and model.
          </p>

          <h3>Where is Novella located?</h3>
          <p>
            Novella is situated at <strong>{PROJECT.address}</strong> in
            Meadowvale — one of Mississauga&apos;s most established family
            neighbourhoods in Peel Region. Residents benefit from proximity to{" "}
            <strong>Lisgar GO Station</strong> and{" "}
            <strong>Meadowvale GO Station</strong>, Highways 401, 403, and 407,
            top-rated schools, Osprey Marsh trails, Erin Mills Town Centre, and
            Credit Valley Hospital. The postal area is commonly referenced as{" "}
            <strong>{PROJECT.postalCode}</strong>.
          </p>

          <h3>38&apos;, 41&apos;, and 50&apos; detached lots — which is right for you?</h3>
          <p>
            Unlike many new Mississauga developments focused on townhomes or
            stacked housing, Novella offers <strong>freehold single-detached</strong>{" "}
            homes only. Lot frontage drives both price and square footage:
          </p>
          <div className="not-prose my-6 overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[320px] text-left text-sm">
              <caption className="sr-only">
                Novella lot sizes, model series, and approximate square footage
              </caption>
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-4 py-3 font-semibold text-foreground">Lot</th>
                  <th className="px-4 py-3 font-semibold text-foreground">Collection</th>
                  <th className="px-4 py-3 font-semibold text-foreground">Approx. size</th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                <tr className="border-b border-border">
                  <td className="px-4 py-3 font-medium text-foreground">38&apos;</td>
                  <td className="px-4 py-3">Fulton series</td>
                  <td className="px-4 py-3">From ~2,105 sq ft</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="px-4 py-3 font-medium text-foreground">41&apos;</td>
                  <td className="px-4 py-3">Garnet series</td>
                  <td className="px-4 py-3">Up to ~3,578 sq ft</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-foreground">50&apos;</td>
                  <td className="px-4 py-3">Estate series</td>
                  <td className="px-4 py-3">Up to 3,748 sq ft</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Greenpark Group publishes individual model names (Fulton 1–12, Garnet
            1–12, Estate 1/2/12, and variants) on their{" "}
            <Link
              href={BUILDER.novellaUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              official Novella page
            </Link>
            . Download floor plans in our{" "}
            <a href="#documents">Documents</a> section or register for VIP
            pricing.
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
            <strong>{PROJECT.offer.toLowerCase()}</strong>. VIP registration may
            include early lot selection and release of pricing before public
            sales. Promotions on third-party listing sites may be outdated —
            always confirm current incentives with the builder or your licensed
            representative.
          </p>

          <h3>About Greenpark Group — the builder behind Novella</h3>
          <p>
            <strong>Greenpark Group</strong> (often searched as &quot;Green Park
            homes&quot;) has built communities across Ontario since 1967. Founded
            by Carlo Baldassarra, the company remains family-led and has delivered
            more than <strong>84,000 homes</strong> across the Greater Toronto
            Area — from townhomes and semis to single-detached communities and
            high-rise condominiums. Novella Singles is listed among Greenpark&apos;s
            current low-rise projects alongside communities such as Arbourwoods,
            Triple Crown Estates, and Taywood Estates.
          </p>
          <p>
            For official project information, floor plans, and builder registration, visit the{" "}
            <Link
              href={BUILDER.novellaUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Novella page on greenparkgroup.ca
            </Link>
            .
          </p>

          <h3>Why buy preconstruction in Meadowvale?</h3>
          <p>
            Mississauga remains one of Canada&apos;s largest cities, with strong
            population and employment growth projected through 2051. Meadowvale
            offers a rare mix: mature schools, parks, and transit with{" "}
            <strong>new detached supply</strong> at Novella. Preconstruction
            buyers may benefit from staged deposits, customization during
            construction, and HST rebate eligibility on primary residences (subject
            to CRA rules — speak with your accountant).
          </p>

          <h3>How to register for VIP access to Novella</h3>
          <p>
            Use this site to register for priority updates on{" "}
            <strong>Novella detached homes in Mississauga</strong> — including
            pricing, floor plans, deposit schedules, and availability for 38&apos;,
            41&apos;, and 50&apos; singles. Registration is free and does not
            obligate you to purchase. You can also browse our{" "}
            <a href="#faq">FAQ</a>, <a href="#meadowvale-guide">Meadowvale guide</a>, and{" "}
            <a href="#location">location map</a> before you sign up.
          </p>
        </div>

        <SiteDisclaimer className="mt-8" />
      </div>
    </section>
  )
}
