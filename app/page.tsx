import { pageMetadata } from '@/lib/seo';
  import { Header } from "@/components/layout/Header"
  import { Footer } from "@/components/layout/Footer"
  import Hero from "@/components/sections/hero/Hero"
  import { ServicesSection } from "@/components/sections/home/ServicesSection"
  import { AboutPreviewSection } from "@/components/sections/home/AboutPreviewSection"
  import { OurServicesSection } from "@/components/sections/home/OurServicesSection"
  import { ExpertiseSection } from "@/components/sections/home/ExpertiseSection"
  import { WhyChooseUsSection } from "@/components/sections/home/WhyChooseUsSection"
  import { ProjectsPreviewSection } from "@/components/sections/home/ProjectsPreviewSection"
  import FeaturedBlogs from "@/components/sections/home/FeaturedBlogs"
  import { TestimonialsSection } from "@/components/sections/home/TestimonialsSection"
  import { CTASection } from "@/components/sections/home/CTASection"
  import { MessageFounder } from "@/components/sections/home/MessageFounder"
  import { OurTeamSection } from "@/components/sections/home/OurTeamSection"

export const metadata = pageMetadata('/');

  export default function Home() {
    return (
      // <IntroWrapper>
        <main>
          <Header />
          <Hero />
          <ServicesSection />
          <AboutPreviewSection />
          <OurServicesSection />
          <ExpertiseSection />
          <WhyChooseUsSection />
          <OurTeamSection />
          <ProjectsPreviewSection />
          <FeaturedBlogs />
          <TestimonialsSection />
          <CTASection />
          <Footer />
        </main>
      // </IntroWrapper>
    );
  }
