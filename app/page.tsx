import { Header } from "@/components/header"
import { SiteDisclaimer } from "@/components/site-disclaimer"
import { SeoContentSection } from "@/components/seo-content-section"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { HomesSection } from "@/components/homes-section"
import { ProjectDetailsSection } from "@/components/project-details-section"
import { DocumentsSection } from "@/components/documents-section"
import { ReasonsToInvestSection } from "@/components/reasons-to-invest-section"
import { LocationSection } from "@/components/location-section"
import { GreenparkSection } from "@/components/greenpark-section"
import { MeadowvaleGuideSection } from "@/components/meadowvale-guide-section"
import { FaqSection } from "@/components/faq-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <>
      <Header />
      <SiteDisclaimer variant="banner" />
      <main>
        <HeroSection />
        <AboutSection />
        <HomesSection />
        <ProjectDetailsSection />
        <DocumentsSection />
        <ReasonsToInvestSection />
        <LocationSection />
        <MeadowvaleGuideSection />
        <GreenparkSection />
        <FaqSection />
        <SeoContentSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
