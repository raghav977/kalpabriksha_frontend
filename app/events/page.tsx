import { pageMetadata } from '@/lib/seo';
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { EventsList } from "@/components/events"
import { EventHero } from "@/components/events/EventHero"

export const metadata = pageMetadata('/events');

export default function EventsPage() {
  return (
    <>
      <Header />
      <main>
        <EventHero/>
        <EventsList />
      </main>
      <Footer />
    </>
  )
}