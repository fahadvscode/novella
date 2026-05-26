import type { Metadata } from "next"
import { BUILDER, SITE_NAME, SITE_URL } from "@/lib/site"

/** Factual project details — align with Greenpark Group official listings where noted */
export const PROJECT = {
  name: "Novella",
  status: "Now Selling",
  city: "Mississauga",
  neighbourhood: "Meadowvale",
  region: "Peel Region",
  province: "Ontario",
  postalCode: "L5N 7P4",
  address: "Lisgar Drive & Doug Leavens Boulevard",
  fullAddress: "Lisgar Drive & Doug Leavens Boulevard, Meadowvale, Mississauga, ON",
  lotSizes: ["38'", "41'", "50'"] as const,
  homeType: "Single-detached preconstruction homes",
  unitCount: "100+",
  sqFtRange: "2,105 – 3,748 sq ft",
  priceFrom: "$1,399,990",
  priceTo: "$2,399,000",
  occupancy: "2027",
  offer: "Extended deposit structure",
  modelCollections: {
    "38'": "Fulton series (e.g. Fulton 1–12, up to ~3,011 sq ft)",
    "41'": "Garnet series (e.g. Garnet 1–12, up to ~3,578 sq ft)",
    "50'": "Estate series (e.g. Estate 1, 2, 12, up to 3,748 sq ft)",
  },
} as const

export const NEARBY_AMENITIES = [
  { category: "Transit", items: ["Lisgar GO Station", "Meadowvale GO Station", "MiWay bus routes", "Hazel McCallion LRT corridor"] },
  { category: "Highways", items: ["Highway 401", "Highway 403", "Highway 407"] },
  { category: "Schools", items: ["St. Julia Catholic Elementary School", "Mississauga Secondary School", "Meadowvale Secondary School", "Lisgar Middle School"] },
  { category: "Nature", items: ["Osprey Marsh", "Meadowvale Conservation Area", "Lake Aquitaine Park"] },
  { category: "Shopping & health", items: ["Erin Mills Town Centre", "Meadowvale Town Centre", "Heartland Town Centre", "Credit Valley Hospital"] },
  { category: "Employment", items: ["Meadowvale North Business Park", "Pearson International Airport (short drive)"] },
] as const

export const SITE_KEYWORDS = [
  "Novella Mississauga",
  "Novella homes Mississauga",
  "Novella Meadowvale",
  "Novella Greenpark Group",
  "Novella preconstruction",
  "Novella detached homes",
  "preconstruction homes Mississauga",
  "new detached homes Meadowvale",
  "38 foot lots Mississauga",
  "41 foot lots Mississauga",
  "50 foot detached homes Mississauga",
  "Lisgar Drive new homes",
  "Doug Leavens Boulevard homes",
  "Greenpark Group Novella",
  "Greenpark homes Mississauga",
  "Meadowvale new homes 2027",
  "single detached homes Peel Region",
  "new build homes GTA",
  "Novella floor plans",
  "Novella price list",
  "extended deposit Mississauga precon",
  "Fulton Garnet Estate Novella models",
] as const

export const FAQS: { question: string; answer: string }[] = [
  {
    question: "What incentives are available at Novella in Mississauga?",
    answer:
      "Greenpark Group lists an extended deposit structure for Novella. VIP registration may include early access to pricing, floor plans, and lot selection before public release. Promotions such as interest-free mortgages or purchase-price discounts are not guaranteed and may change — confirm current offers with the builder or your licensed sales representative.",
  },
  {
    question: "What is the deposit structure for Novella detached homes?",
    answer:
      "Novella features an extended deposit structure spread over several months from signing, with schedules that vary by lot size (38', 41', or 50'). Deposits are payable to the builder's designated trust account. See the Project Details section on this page; amounts are subject to change.",
  },
  {
    question: "How much do Novella homes cost in Mississauga?",
    answer:
      "Novella detached homes in Meadowvale are estimated from approximately $1,399,990 to $2,399,000, depending on lot width (38', 41', or 50'), model (Fulton, Garnet, or Estate series), and upgrades. Register for VIP access to receive the current price list.",
  },
  {
    question: "When is occupancy for Novella preconstruction homes?",
    answer:
      "Estimated occupancy for Novella single-detached homes in Meadowvale, Mississauga is 2027 (summer–fall, per builder marketing). Dates can shift with construction — confirm the occupancy date in your Agreement of Purchase and Sale.",
  },
  {
    question: "Are floor plans available for Novella homes in Mississauga?",
    answer:
      "Yes. Floor plans for 38', 41', and 50' singles are available in our Documents section, along with the brochure, features sheet, and site plan. Greenpark Group also publishes Fulton, Garnet, and Estate model names on their official Novella page. Request the price list via our VIP form for current pricing.",
  },
  {
    question: "How do I register for Novella in Meadowvale?",
    answer:
      "Complete the registration form on this page with your contact details and preferred lot size. Registration is free and does not obligate you to purchase. You will receive priority updates on pricing, floor plans, deposits, and availability.",
  },
  {
    question: "What lot sizes are offered at Novella in Meadowvale?",
    answer:
      "Novella offers new single-detached homes on 38-foot, 41-foot, and 50-foot lots. Home sizes range from approximately 2,105 sq ft on 38' lots to up to 3,748 sq ft on 50' Estate models — among the largest new detached footprints available in Mississauga today.",
  },
  {
    question: "Who is the builder of Novella Mississauga?",
    answer:
      "Novella is developed by Greenpark Group, an Ontario home builder founded in 1967 with 84,000+ homes delivered across the GTA. This website (newnovellahomes.ca) is an independent VIP registration resource — not the official builder site. Official details: greenparkgroup.ca/new-homes/mississauga/novella/",
  },
  {
    question: "Is this website the official Novella or Greenpark site?",
    answer:
      "No. newnovellahomes.ca is not affiliated with Greenpark Group. We provide information about Novella detached homes in Mississauga and help buyers register for VIP updates. The official builder website is greenparkgroup.ca.",
  },
  {
    question: "Where exactly is Novella located in Mississauga?",
    answer:
      "Novella is at Lisgar Drive and Doug Leavens Boulevard in Meadowvale, Mississauga, Ontario (L5N 7P4 area). The community is near Lisgar GO and Meadowvale GO stations, Osprey Marsh, top-rated schools, and Highways 401, 403, and 407.",
  },
  {
    question: "Are Novella homes townhomes or detached?",
    answer:
      "Novella is a collection of single-detached (freehold) homes only — not townhomes or condos. This is rare new low-density housing in an established Mississauga neighbourhood, with 38', 41', and 50' lot frontages.",
  },
  {
    question: "What floor plan collections does Novella offer?",
    answer:
      "Greenpark Group markets three collections at Novella: Fulton models on 38' lots, Garnet models on 41' lots, and Estate models on 50' lots. Sizes span roughly 2,105 to 3,748 sq ft across two-storey designs suited to growing and multi-generational families.",
  },
  {
    question: "Why buy preconstruction in Meadowvale, Mississauga?",
    answer:
      "Meadowvale combines mature amenities, strong schools, and transit with limited new detached supply. Mississauga's population and employment base continue to grow across Peel Region. Preconstruction at Novella may offer extended deposits and early lot selection — subject to builder terms.",
  },
  {
    question: "How far is Novella from downtown Toronto and Pearson Airport?",
    answer:
      "From Meadowvale, GO train service from Lisgar or Meadowvale GO reaches Union Station in roughly 45–60 minutes depending on schedule. Pearson International Airport is typically 20–30 minutes by car via Highways 401 or 403.",
  },
  {
    question: "Can non-Canadians purchase at Novella?",
    answer:
      "Federal rules may restrict certain non-Canadian purchasers of residential property. Greenpark Group requires proof of eligibility before sale. Consult your real estate lawyer if your status is unclear.",
  },
]

export function getSiteMetadata(): Metadata {
  const title =
    "Novella Mississauga | Preconstruction Detached Homes in Meadowvale | Greenpark Group"
  const description = `Register for VIP access to Novella — ${PROJECT.status.toLowerCase()} ${PROJECT.homeType.toLowerCase()} on ${PROJECT.lotSizes.join(", ")} lots at ${PROJECT.address}, ${PROJECT.neighbourhood}. From ${PROJECT.priceFrom} (est.), ${PROJECT.sqFtRange}, occupancy ${PROJECT.occupancy}. Independent info site — not the builder.`

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: `%s | ${SITE_NAME}`,
    },
    description,
    keywords: [...SITE_KEYWORDS],
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    alternates: { canonical: "/" },
    openGraph: {
      title: "Novella | New Detached Preconstruction Homes in Meadowvale, Mississauga",
      description: `38', 41' & 50' singles by Greenpark Group. From ${PROJECT.priceFrom}. Extended deposits. Est. occupancy ${PROJECT.occupancy}. Register for VIP pricing & floor plans.`,
      type: "website",
      locale: "en_CA",
      url: SITE_URL,
      siteName: SITE_NAME,
    },
    twitter: {
      card: "summary_large_image",
      title: "Novella Mississauga — Preconstruction Detached Homes",
      description: `New 38', 41' & 50' detached homes in Meadowvale. From ${PROJECT.priceFrom}. Register for VIP access.`,
    },
    category: "Real Estate",
  }
}

export function getJsonLdGraph() {
  const faqPage = {
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  }

  const residential = {
    "@type": "ResidentialComplex",
    name: PROJECT.name,
    description: `${PROJECT.homeType} on ${PROJECT.lotSizes.join(", ")} lots in ${PROJECT.neighbourhood}, ${PROJECT.city}. ${PROJECT.unitCount} homes, ${PROJECT.sqFtRange}, estimated occupancy ${PROJECT.occupancy}.`,
    address: {
      "@type": "PostalAddress",
      streetAddress: PROJECT.address,
      addressLocality: PROJECT.city,
      addressRegion: "ON",
      postalCode: PROJECT.postalCode,
      addressCountry: "CA",
    },
    numberOfAccommodationUnits: PROJECT.unitCount,
    amenityFeature: NEARBY_AMENITIES.flatMap((g) =>
      g.items.map((item) => ({ "@type": "LocationFeatureSpecification", name: item }))
    ),
    developer: {
      "@type": "Organization",
      name: BUILDER.name,
      url: BUILDER.novellaUrl,
      foundingDate: "1967",
      description:
        "Greenpark Group is a family-owned Ontario home builder with 84,000+ homes delivered across the Greater Toronto Area.",
    },
  }

  const breadcrumb = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: `Novella ${PROJECT.city}`,
        item: `${SITE_URL}/#novella-mississauga-detached-homes`,
      },
    ],
  }

  const webPage = {
    "@type": "WebPage",
    "@id": `${SITE_URL}/#webpage`,
    url: SITE_URL,
    name: `Novella Preconstruction Homes in ${PROJECT.neighbourhood}, ${PROJECT.city}`,
    description: getSiteMetadata().description as string,
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
    about: { "@id": `${SITE_URL}/#residential-complex` },
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      { ...webPage, about: residential },
      {
        "@type": "WebSite",
        name: SITE_NAME,
        url: SITE_URL,
        description:
          "Independent VIP registration and information for Novella preconstruction detached homes in Meadowvale, Mississauga.",
        inLanguage: "en-CA",
      },
      { ...residential, "@id": `${SITE_URL}/#residential-complex` },
      faqPage,
      breadcrumb,
      {
        "@type": "RealEstateAgent",
        name: SITE_NAME,
        url: SITE_URL,
        description:
          "Independent registration resource for Novella preconstruction homes. Not the builder or developer.",
        areaServed: { "@type": "City", name: PROJECT.city },
      },
    ],
  }
}
