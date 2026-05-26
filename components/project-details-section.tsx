import { Building2, MapPin, DollarSign, Calendar, Home, Ruler, PiggyBank, Gift } from "lucide-react"

const projectFacts = [
  { icon: Building2, label: "Developer (builder)", value: "Greenpark Group — see official links below" },
  { icon: MapPin, label: "Address", value: "Lisgar Drive & Doug Leavens Boulevard, Mississauga" },
  { icon: DollarSign, label: "Pricing", value: "From $1,399,990 – $2,399,000 (est.)" },
  { icon: Calendar, label: "Occupancy", value: "Summer-Fall 2027" },
  { icon: Home, label: "Home Types", value: "38', 41' & 50' Detached Homes" },
  { icon: Ruler, label: "Square Footage", value: "2,105 sq ft - 3,748 sq ft" },
]

const depositStructures = [
  {
    size: "38' Detached",
    schedule: [
      "$10,000 on Signing",
      "$10,000 in 15 Days",
      "$20,000 in 30 Days",
      "$40,000 in 60 Days",
      "$40,000 in 120 Days",
      "$40,000 in 180 Days",
    ],
  },
  {
    size: "41' Detached",
    schedule: [
      "$10,000 on Signing",
      "$10,000 in 15 Days",
      "$20,000 in 30 Days",
      "$40,000 in 60 Days",
      "$50,000 in 120 Days",
      "$50,000 in 180 Days",
    ],
  },
  {
    size: "50' Detached",
    schedule: [
      "$10,000 on Signing",
      "$10,000 in 15 Days",
      "$20,000 in 30 Days",
      "$60,000 in 60 Days",
      "$50,000 in 120 Days",
      "$50,000 in 180 Days",
    ],
  },
]

const incentives = [
  "Extended Deposit Structure (estimated)",
  "Platinum VIP Pricing & Floor Plans",
  "First Access to the Best Lot & Home Availability",
  "Assignment Options (subject to builder approval)",
  "Property Management & Leasing Services Available",
  "Free Lawyer Review of Your Purchase Agreement",
  "Mortgage Arrangement Assistance",
  "Current VIP Incentives — register for details",
]

export function ProjectDetailsSection() {
  return (
    <section id="project-details" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-medium tracking-widest text-primary uppercase">
            Project Details
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            <span className="text-balance">Everything you need to know</span>
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projectFacts.map((item) => (
            <div
              key={item.label}
              className="flex gap-4 rounded-lg border border-border bg-card p-6"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <item.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {item.label}
                </p>
                <p className="mt-1 text-sm font-medium text-foreground">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <h3 className="font-serif text-xl font-semibold text-foreground sm:text-2xl">
            Deposit Structures
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {depositStructures.map((deposit) => (
              <div
                key={deposit.size}
                className="rounded-lg border border-border bg-card p-6"
              >
                <p className="font-semibold text-foreground">{deposit.size}</p>
                <ul className="mt-4 flex flex-col gap-2">
                  {deposit.schedule.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <span className="text-primary">//</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 rounded-lg border border-primary/30 bg-primary/5 p-6 lg:p-8">
          <div className="flex items-center gap-3">
            <Gift className="h-8 w-8 text-primary" />
            <h3 className="font-serif text-xl font-semibold text-foreground sm:text-2xl">
              Incentives*
            </h3>
          </div>
          <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {incentives.map((incentive, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-sm text-muted-foreground"
              >
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {incentive}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            Incentives, deposits, and pricing are provided for general information
            only and may change without notice. Register to receive the latest
            Novella Mississauga offer sheet from Greenpark Group.
          </p>
        </div>
      </div>
    </section>
  )
}
