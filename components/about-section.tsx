import { Trees, GraduationCap, MapPin, Heart } from "lucide-react"

const highlights = [
  {
    icon: GraduationCap,
    title: "Top-Rated Schools Nearby",
    description:
      "Families enjoy access to highly rated public and private schools just minutes from home in the Meadowvale community.",
  },
  {
    icon: Trees,
    title: "Parks, Trails & Green Space",
    description:
      "Explore lush green spaces, scenic walking trails, and the natural beauty of Osprey Marsh steps from your new Mississauga home.",
  },
  {
    icon: MapPin,
    title: "Connected to the GTA",
    description:
      "Easy access to Highways 401 and 403, MiWay transit, and GO stations for effortless commuting across the Greater Toronto Area.",
  },
  {
    icon: Heart,
    title: "Family-Focused Lifestyle",
    description:
      "An established Mississauga neighbourhood with shopping, dining, recreation, and everything growing families need to thrive.",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-medium tracking-widest text-primary uppercase">
            About Novella
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            <span className="text-balance">New detached homes where every family finds their story</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Novella is a new collection of 38&apos;, 41&apos;, and
            50&apos; single-detached preconstruction homes by Greenpark Group,
            located near Lisgar Drive and Doug Leavens Boulevard in Meadowvale,
            Mississauga. Part of a
            master-planned community with 100+ homes, Novella offers spacious
            2-storey designs from approximately 2,105 to 3,748 sq ft, with
            estimated occupancy in 2027. Meadowvale is one of Mississauga&apos;s most
            family-friendly areas — close to top-rated schools, Osprey Marsh trails,
            Meadowvale GO Station, Highways 401, 403, and 407, Erin Mills Town
            Centre, and Credit Valley Hospital.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="group flex flex-col items-center gap-4 rounded-lg border border-border bg-card p-8 text-center transition-all hover:border-primary/30 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
