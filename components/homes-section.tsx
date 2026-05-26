import { Home, Maximize, Users, ArrowRight, Download } from "lucide-react"
import { PDF_BASE } from "@/lib/documents"

const homes = [
  {
    size: "38'",
    title: "38' Singles",
    sqFt: "2,105 sq ft+",
    floorPlanPdf: `${PDF_BASE}/Novella-38-Singles.pdf`,
    description:
      "Smart, efficient layouts designed for growing families seeking modern new construction living in Meadowvale, Mississauga.",
    features: [
      { icon: Maximize, label: "Spacious layouts" },
      { icon: Home, label: "Modern designs" },
      { icon: Users, label: "Room for every generation" },
    ],
  },
  {
    size: "41'",
    title: "41' Singles",
    sqFt: "2,105 - 3,748 sq ft",
    floorPlanPdf: `${PDF_BASE}/Novella-41-Singles.pdf`,
    description:
      "The perfect balance of space and sophistication in a new detached home, with generous room for entertaining and everyday family life.",
    features: [
      { icon: Maximize, label: "Spacious layouts" },
      { icon: Home, label: "Modern designs" },
      { icon: Users, label: "Room for every generation" },
    ],
  },
  {
    size: "50'",
    title: "50' Singles",
    sqFt: "Up to 3,748 sq ft",
    floorPlanPdf: `${PDF_BASE}/Novella-50-Singles.pdf`,
    description:
      "Grand proportions for families who want the very best in Mississauga real estate, with expansive living spaces and premium finishes throughout.",
    features: [
      { icon: Maximize, label: "Spacious layouts" },
      { icon: Home, label: "Modern designs" },
      { icon: Users, label: "Room for every generation" },
    ],
  },
]

export function HomesSection() {
  return (
    <section id="homes" className="bg-secondary/50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-medium tracking-widest text-primary uppercase">
            The Collection
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            <span className="text-balance">Single-detached homes for every family</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {"Novella's"} preconstruction collection offers three generous lot
            sizes — {"38'"}, {"41'"}, and {"50'"} — each designed with the space
            and flexibility that modern GTA families deserve.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {homes.map((home) => (
            <div
              key={home.size}
              className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-all hover:border-primary/30 hover:shadow-lg"
            >
              <div className="flex items-center justify-center bg-primary/5 py-10">
                <div className="flex flex-col items-center gap-2">
                  <Home className="h-10 w-10 text-primary" />
                  <span className="rounded-full bg-primary px-4 py-1 text-sm font-medium text-primary-foreground">
                    {home.size} Lot
                  </span>
                  <span className="text-xs text-muted-foreground">{home.sqFt}</span>
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6">
                <h3 className="font-serif text-2xl font-semibold text-foreground">
                  {home.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {home.description}
                </p>
                <ul className="flex flex-col gap-3">
                  {home.features.map((feature) => (
                    <li
                      key={feature.label}
                      className="flex items-center gap-3 text-sm text-muted-foreground"
                    >
                      <feature.icon className="h-4 w-4 text-primary" />
                      {feature.label}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-4">
                  <a
                    href={home.floorPlanPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Download floor plans
                    <Download className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <a
            href="#documents"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            View all documents & floor plans
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#register"
            className="inline-flex items-center gap-2 rounded-md border border-primary px-6 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
          >
            Register for VIP updates
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
