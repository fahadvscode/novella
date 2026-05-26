import { GraduationCap, Trees, Bus, Compass, MapPin } from "lucide-react"

const locationBenefits = [
  {
    icon: GraduationCap,
    title: "Top-Rated Meadowvale Schools",
    description:
      "Highly rated elementary and secondary schools within walking distance of your new home.",
  },
  {
    icon: Trees,
    title: "Parks, Trails & Osprey Marsh",
    description:
      "Extensive trail networks and green spaces including nearby Osprey Marsh, one of Mississauga's most scenic nature areas.",
  },
  {
    icon: Bus,
    title: "GTA Transit & Highway Access",
    description:
      "Connected to MiWay transit, GO stations, and Highways 401/403 for easy commutes to downtown Toronto and Pearson International Airport.",
  },
  {
    icon: Compass,
    title: "Shopping, Dining & Recreation",
    description:
      "Heartland Town Centre, Square One, and local dining and recreation options all within minutes of your new Meadowvale home.",
  },
]

export function LocationSection() {
  return (
    <section id="location" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="text-sm font-medium tracking-widest text-primary uppercase">
              Location & Lifestyle
            </span>
            <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              <span className="text-balance">Prime Meadowvale, Mississauga location</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Situated at <strong>Lisgar Dr. & Doug Leavens Blvd</strong> (L5N
              7P4 area), Novella places you in one of Mississauga&apos;s most
              established family neighbourhoods. Lisgar GO and Meadowvale GO
              stations, St. Julia Catholic Elementary, Mississauga Secondary,
              Osprey Marsh, Erin Mills Town Centre, and Highways 401/403/407 are
              all within minutes — the balance of suburban calm and GTA
              connectivity buyers search for when comparing new homes in Peel
              Region.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {locationBenefits.map((benefit) => (
                <div key={benefit.title} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <benefit.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {benefit.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-3 rounded-lg border border-border bg-card p-6 sm:flex-row sm:items-center sm:gap-6">
              <div className="flex items-center gap-2 text-sm text-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="font-medium">Commute to Downtown Toronto</span>
              </div>
              <div className="hidden h-4 w-px bg-border sm:block" />
              <div className="flex items-center gap-2 text-sm text-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="font-medium">Minutes to Pearson Airport</span>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-lg border border-border bg-card">
            <div className="aspect-square lg:aspect-[4/5]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5765.784!2d-79.7556!3d43.5834!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b3e2e7f3f3f3f%3A0x0!2sMeadowvale%2C%20Mississauga%2C%20ON!5e0!3m2!1sen!2sca!4v1699999999999!5m2!1sen!2sca"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Novella preconstruction homes location in Meadowvale, Mississauga Ontario"
                className="absolute inset-0"
              />
            </div>
            <div className="bg-card px-6 py-4">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <p className="text-sm font-medium text-foreground">
                  Lisgar Dr. & Doug Leavens Blvd, Meadowvale, Mississauga
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
