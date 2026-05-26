import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "What incentives are available at Novella in Mississauga?",
    answer:
      "Novella offers VIP registration benefits such as early access to pricing and floor plans, extended deposit schedules, and other builder incentives that may change over time. Promotions like interest-free mortgages or purchase-price discounts are not guaranteed and are not advertised on this site. Register to receive the current incentive package directly from our team.",
  },
  {
    question: "What is the deposit structure for Novella detached homes?",
    answer:
      "Novella features an extended deposit structure spread over several months from signing, with schedules that vary by lot size (38', 41', or 50'). Deposits are typically payable to the builder's designated trust account. Full deposit details are listed in our Project Details section; amounts are subject to change — register for the latest structure.",
  },
  {
    question: "When will preconstruction pricing be released for Novella?",
    answer:
      "Novella detached homes in Meadowvale are priced from approximately $1,399,990 to $2,399,000 (estimated), depending on lot size and model. Register for VIP access to receive the current price list, incentives, and deposit information as soon as updates are available.",
  },
  {
    question: "Are floor plans available for Novella homes in Mississauga?",
    answer:
      "Yes. Floor plans for 38', 41', and 50' singles are available for free download in our Documents section. You can also download the brochure, features sheet, and site plan at no cost. For the price list, complete a short form to receive current pricing.",
  },
  {
    question: "How do I register for this new Meadowvale development?",
    answer:
      "Simply fill out the registration form on this page with your details and home preferences. Once registered, you'll receive priority updates about preconstruction pricing, floor plans, and exclusive VIP events. There is no cost or commitment required to register.",
  },
  {
    question: "What lot sizes are offered at Novella in Meadowvale?",
    answer:
      "Novella offers a signature collection of new single-detached homes on three generous lot sizes: 38-foot, 41-foot, and 50-foot lots. Each home features spacious layouts designed for modern family and multi-generational living in Mississauga.",
  },
  {
    question: "Who is the builder behind Novella?",
    answer:
      "Novella is developed by Greenpark Group, one of Ontario's established home builders since 1967. This website (newnovellahomes.ca) is an independent VIP registration resource — we are not Greenpark Group and do not represent the builder. For official project information, visit greenparkgroup.ca.",
  },
  {
    question: "Is this website the official Novella or Greenpark site?",
    answer:
      "No. newnovellahomes.ca is not affiliated with Greenpark Group. We provide information about Novella detached homes in Mississauga and help buyers register for VIP updates. The official builder website is greenparkgroup.ca.",
  },
  {
    question: "Where exactly is Novella located in Mississauga?",
    answer:
      "Novella is located at Lisgar Dr. and Doug Leavens Blvd in the established Meadowvale neighbourhood of Mississauga, Ontario. The community offers easy access to top-rated schools, parks, Osprey Marsh trails, MiWay transit, GO stations, and Highways 401 and 403.",
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <span className="text-sm font-medium tracking-widest text-primary uppercase">
            FAQ
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            <span className="text-balance">Frequently asked questions about Novella</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Have questions about preconstruction homes at Novella in Meadowvale? Find answers below.
          </p>
        </div>

        <div className="mt-12">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-medium text-foreground hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
