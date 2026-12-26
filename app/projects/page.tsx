import { pageMetadata } from '@/lib/seo';
import { ProjectsHero, ProjectsList, ProjectsStats, ProjectsCTA } from "@/components/projects"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"

export const metadata = pageMetadata('/projects');

export default function ProjectsPage() {
  return (
    <>
      <Header />
      <main>
        <ProjectsHero />
        <ProjectsList />
        <ProjectsStats />
        <ProjectsCTA />
      </main>
      <Footer />
    </>
  )
}