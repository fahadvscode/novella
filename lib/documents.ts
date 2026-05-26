/** Base path for document downloads — served via your domain (rewrites to Supabase) */
export const PDF_BASE = "/documents"

export const freeDocuments = [
  { href: `${PDF_BASE}/Novella-38-Singles.pdf`, label: "38' Floor Plans" },
  { href: `${PDF_BASE}/Novella-41-Singles.pdf`, label: "41' Floor Plans" },
  { href: `${PDF_BASE}/Novella-50-Singles.pdf`, label: "50' Floor Plans" },
  { href: `${PDF_BASE}/Novella-Brochure.pdf`, label: "Brochure" },
  { href: `${PDF_BASE}/Novella-Features-Sheet.pdf`, label: "Features & Finishes" },
  { href: `${PDF_BASE}/Novella-Site-Plan.pdf`, label: "Site Plan" },
] as const
