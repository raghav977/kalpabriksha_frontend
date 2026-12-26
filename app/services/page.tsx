import { pageMetadata } from '@/lib/seo';
import { ServicesHero, ServicesList, ServicesProcess, ServicesCTA } from "@/components/services"
import { AdditionalServicesSection } from "@/components/services/AdditionalServicesSection"
import { EngineeringToolsSection } from "@/components/services/EngineeringToolsSection"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"

export const metadata = pageMetadata('/services');

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <ServicesHero />
        <ServicesList />
        <AdditionalServicesSection />
        <EngineeringToolsSection />
        <ServicesProcess />
        <ServicesCTA />
      </main>
      <Footer />
    </>
  )
}