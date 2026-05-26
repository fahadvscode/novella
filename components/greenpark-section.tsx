import Link from "next/link"
import { ExternalLink, Hammer, Award, HeartHandshake, TrendingUp } from "lucide-react"
import { BUILDER } from "@/lib/site"
import { SiteDisclaimer } from "./site-disclaimer"

const whyGreenpark = [
  {
    icon: Hammer,
    title: "Craftsmanship",
    description:
      "Greenpark Group is known for meticulous attention to detail in new home construction across Ontario.",
  },
  {
    icon: Award,
    title: "Experience",
    description:
      "Founded in 1967, the builder has delivered communities across the GTA for nearly six decades.",
  },
  {
    icon: HeartHandshake,
    title: "Homebuyer Support",
    description:
      "Greenpark guides purchasers through selection, construction, and closing on new build homes.",
  },
  {
    icon: TrendingUp,
    title: "Community Focus",
    description:
      "Master-planned neighbourhoods designed for long-term livability in established Mississauga pockets.",
  },
]

const officialLinks = [
  {
    label: "Novella on Greenpark Group",
    href: BUILDER.novellaUrl,
    description: "Official project overview and community details",
  },
  {
    label: "Greenpark Group",
    href: BUILDER.homeUrl,
    description: "Builder website and other communities",
  },
]

export function GreenparkSection() {
  return (
    <section id="builder" className="bg-primary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-medium tracking-widest text-primary-foreground/70 uppercase">
            About the Developer
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl lg:text-5xl">
            <span className="text-balance">
              Novella is developed by {BUILDER.name}
            </span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
            {BUILDER.name} is the builder and developer behind Novella — not
            affiliated with this website. Founded in 1967 by Carlo Baldassarra,
            Greenpark has grown from three single-family homes to one of
            Ontario&apos;s largest builders, with 84,000+ homes across the GTA in
            townhomes, semis, detached communities, and condominiums. Novella
            Singles in Meadowvale reflects their focus on master-planned,
            family-oriented neighbourhoods.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {whyGreenpark.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center gap-4 rounded-lg border border-primary-foreground/10 bg-primary-foreground/5 p-6 text-center"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-foreground/10">
                <item.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-primary-foreground">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-primary-foreground/70">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-center">
          <div>
            <p className="font-serif text-4xl font-bold text-primary-foreground lg:text-5xl">
              1967
            </p>
            <p className="mt-1 text-sm text-primary-foreground/70">Founded</p>
          </div>
          <div className="hidden h-12 w-px bg-primary-foreground/20 sm:block" />
          <div>
            <p className="font-serif text-4xl font-bold text-primary-foreground lg:text-5xl">
              84,000+
            </p>
            <p className="mt-1 text-sm text-primary-foreground/70">
              Families served (builder)
            </p>
          </div>
          <div className="hidden h-12 w-px bg-primary-foreground/20 sm:block" />
          <div>
            <p className="font-serif text-4xl font-bold text-primary-foreground lg:text-5xl">
              2027
            </p>
            <p className="mt-1 text-sm text-primary-foreground/70">
              Est. occupancy
            </p>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-2xl">
          <h3 className="text-center font-serif text-xl font-semibold text-primary-foreground">
            Official Greenpark Group links
          </h3>
          <ul className="mt-6 flex flex-col gap-3">
            {officialLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start justify-between gap-3 rounded-lg border border-primary-foreground/15 bg-primary-foreground/5 px-4 py-3 transition-colors hover:bg-primary-foreground/10"
                >
                  <span>
                    <span className="flex items-center gap-2 text-sm font-medium text-primary-foreground">
                      {link.label}
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-70" />
                    </span>
                    <span className="mt-0.5 block text-xs text-primary-foreground/70">
                      {link.description}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <SiteDisclaimer className="mx-auto mt-10 max-w-2xl text-center text-primary-foreground/70" />
      </div>
    </section>
  )
}
