import { RegistrationForm } from "./registration-form"
import { Shield, CheckCircle2, Clock, Star } from "lucide-react"

export function ContactSection() {
  return (
    <section id="register" className="bg-secondary/50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col justify-center">
            <span className="text-sm font-medium tracking-widest text-primary uppercase">
              Register for VIP Access
            </span>
            <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              <span className="text-balance">Secure priority access to new Meadowvale homes</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Be among the first to receive preconstruction pricing, exclusive
              floor plans, and VIP incentives for {"Novella's"} single-detached
              homes in {"Mississauga's"} sought-after Meadowvale neighbourhood.
              Register today — our team will reach out with all the details. This
              site is not affiliated with Greenpark Group or the builder.
            </p>

            <div className="mt-10 flex flex-col gap-6">
              <h3 className="font-serif text-lg font-semibold text-foreground">
                VIP registrants receive
              </h3>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      First Access to Pricing
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Receive preconstruction pricing and deposit details before the general public.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Exclusive Floor Plan Preview
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Early access to all home layouts for {"38'"}, {"41'"}, and {"50'"} detached lots.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Star className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Priority Lot Selection
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Choose your preferred lot and home design ahead of the public launch.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-3 rounded-lg border border-border bg-card p-4">
                <Shield className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Your Privacy Matters
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    We respect your privacy and will never share your personal
                    information. You will only receive relevant updates about
                    Novella preconstruction homes. Unsubscribe anytime.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center">
            <div className="w-full">
              <RegistrationForm variant="footer" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
