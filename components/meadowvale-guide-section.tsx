import Link from "next/link"
import { BUILDER } from "@/lib/site"
import { NEARBY_AMENITIES, PROJECT } from "@/lib/seo"
import { SiteDisclaimer } from "./site-disclaimer"

export function MeadowvaleGuideSection() {
  return (
    <section
      id="meadowvale-guide"
      className="border-t border-border bg-secondary/30 py-24 lg:py-32"
      aria-labelledby="meadowvale-guide-heading"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-medium tracking-widest text-primary uppercase">
            Neighbourhood Guide
          </span>
          <h2
            id="meadowvale-guide-heading"
            className="mt-4 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            <span className="text-balance">
              Living in Meadowvale, Mississauga — why buyers choose Novella
            </span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Meadowvale is one of Mississauga&apos;s most established northwest
            communities — known for tree-lined streets, strong schools, and quick
            access to the wider GTA. Novella by{" "}
            <Link
              href={BUILDER.novellaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Greenpark Group
            </Link>{" "}
            adds rare new single-detached inventory at{" "}
            <strong>{PROJECT.address}</strong>, where resale detached homes
            seldom come to market.
          </p>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          <article className="rounded-lg border border-border bg-card p-8">
            <h3 className="font-serif text-xl font-semibold text-foreground">
              Commute & connectivity from Novella
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Residents benefit from two nearby GO stations —{" "}
              <strong>Lisgar GO</strong> and <strong>Meadowvale GO</strong> —
              for train service toward Toronto Union Station. Highways{" "}
              <strong>401</strong>, <strong>403</strong>, and the tolled{" "}
              <strong>407</strong> connect Meadowvale to employment centres,
              Square One, downtown Toronto, and{" "}
              <strong>Toronto Pearson International Airport</strong> (typically
              20–30 minutes by car). Mississauga&apos;s Hazel McCallion LRT
              improves east–west transit across the city for daily errands and
              work trips.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              For buyers comparing preconstruction communities across Peel Region,
              Novella&apos;s combination of{" "}
              <strong>freehold detached lots</strong> plus mature infrastructure
              is difficult to match in newer suburban nodes farther from transit.
            </p>
          </article>

          <article className="rounded-lg border border-border bg-card p-8">
            <h3 className="font-serif text-xl font-semibold text-foreground">
              Schools, parks & daily life
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Families researching <strong>Novella homes Mississauga</strong>{" "}
              often prioritize education and outdoor space. Meadowvale is home to
              highly regarded schools including St. Julia Catholic Elementary,
              Lisgar Middle School, Meadowvale Secondary, and Mississauga
              Secondary. Nature lovers enjoy{" "}
              <strong>Osprey Marsh</strong>, Meadowvale Conservation Area, and
              Lake Aquitaine Park — all within a short drive or walk of the
              community.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Retail and healthcare are equally convenient: Erin Mills Town
              Centre, Meadowvale Town Centre, Heartland Town Centre, and Credit
              Valley Hospital serve day-to-day needs without leaving the
              neighbourhood.
            </p>
          </article>
        </div>

        <div className="mt-12 overflow-hidden rounded-lg border border-border bg-card">
          <h3 className="border-b border-border bg-muted/50 px-6 py-4 font-serif text-lg font-semibold text-foreground">
            Nearby amenities from {PROJECT.name} at {PROJECT.address}
          </h3>
          <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-3">
            {NEARBY_AMENITIES.map((group) => (
              <div
                key={group.category}
                className="border-b border-border p-6 sm:border-r sm:last:border-r-0 lg:border-b-0"
              >
                <h4 className="text-sm font-semibold uppercase tracking-wide text-primary">
                  {group.category}
                </h4>
                <ul className="mt-3 space-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="text-sm leading-relaxed text-muted-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <SiteDisclaimer className="mx-auto mt-10 max-w-3xl text-center" />
      </div>
    </section>
  )
}
