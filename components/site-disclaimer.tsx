import { SITE_DISCLAIMER } from "@/lib/site"

type SiteDisclaimerProps = {
  variant?: "banner" | "inline"
  className?: string
}

export function SiteDisclaimer({
  variant = "inline",
  className = "",
}: SiteDisclaimerProps) {
  if (variant === "banner") {
    return (
      <div
        className={`border-b border-border bg-muted/50 px-4 py-2 text-center text-xs leading-relaxed text-muted-foreground ${className}`}
        role="note"
      >
        {SITE_DISCLAIMER}
      </div>
    )
  }

  return (
    <p
      className={`text-xs leading-relaxed text-muted-foreground ${className}`}
      role="note"
    >
      {SITE_DISCLAIMER}
    </p>
  )
}
