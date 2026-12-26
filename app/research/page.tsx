import { pageMetadata } from '@/lib/seo';
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import {
  ResearchHero,
  ResearchPhilosophy,
  ResearchSupportProgram,
  ResearchFocusAreas,
  ResearchList,
  ResearchProposal,
  ResearchConferenceSupport,
} from "@/components/research"

export const metadata = pageMetadata('/research');

export default function ResearchPage() {
  return (
    <>
      <Header />
      <main>
        <ResearchHero />
        <ResearchPhilosophy />
        <ResearchSupportProgram />
        <ResearchFocusAreas />
        <ResearchList />
        <ResearchProposal />
        <ResearchConferenceSupport />
      </main>
      <Footer />
    </>
  )
}
