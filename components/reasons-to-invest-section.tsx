import { TrendingUp, Train, MapPin } from "lucide-react"

const reasons = [
  {
    icon: TrendingUp,
    title: "Population Growth",
    description:
      "Mississauga continues to be a major growth driver in the GTA, with its population expected to approach 1,000,000 by 2051. Over the next three decades, the city is projected to add 170,000 new jobs, reinforcing its status as Canada's sixth-largest municipality. Novella is ideally located in Meadowvale, a mature neighbourhood experiencing renewed interest as high-income families seek rare, new-build single-detached homes. Limited low-density housing combined with strong macro growth creates a high-demand environment, making Novella a resilient investment.",
  },
  {
    icon: Train,
    title: "Connectivity",
    description:
      "Novella offers excellent connectivity, minutes from Lisgar GO Station and Meadowvale GO Station, providing direct access to Toronto's Union Station. Nearby Highways 401 and 407 make commuting across the GTA quick and easy. The community is also served by the Hazel McCallion LRT, offering rapid transit throughout Mississauga and easy connections to local and regional destinations, making daily commuting and travel seamless for residents.",
  },
  {
    icon: MapPin,
    title: "Prime Location",
    description:
      "At Lisgar Drive and Doug Leavens Boulevard, Novella blends suburban calm with urban convenience. Residents are steps from Osprey Marsh and Meadowvale Conservation Area, and close to top schools such as St. Julia Catholic Elementary and Mississauga Secondary School. Shopping and services are nearby at Meadowvale Town Centre and Heartland Town Centre, while Meadowvale North Business Park and other employment hubs are just minutes away, making it ideal for families seeking space, lifestyle, and long-term value.",
  },
]

export function ReasonsToInvestSection() {
  return (
    <section id="reasons-to-invest" className="bg-secondary/50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-medium tracking-widest text-primary uppercase">
            Investment Potential
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            <span className="text-balance">Top reasons to invest</span>
          </h2>
        </div>

        <div className="mt-16 flex flex-col gap-8 lg:gap-12">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="flex flex-col gap-6 rounded-lg border border-border bg-card p-8 transition-all hover:border-primary/30 hover:shadow-lg sm:flex-row sm:items-start"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <reason.icon className="h-7 w-7" />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-semibold text-foreground">
                  {reason.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
