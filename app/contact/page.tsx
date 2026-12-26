import { pageMetadata } from '@/lib/seo';
import { ContactHero, ContactInfo, ContactMap } from "@/components/contact"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"

export const metadata = pageMetadata('/contact');

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <ContactHero />
        <ContactInfo />
        <ContactMap />
      </main>
      <Footer />
    </>
  )
}
