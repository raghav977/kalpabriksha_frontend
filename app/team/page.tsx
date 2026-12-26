import { pageMetadata } from '@/lib/seo';
import { Layout } from '@/components/layout/Layout';
import { TeamHero, TeamList, TeamCTA } from '@/components/team';

export const metadata = pageMetadata('/team');

export default function TeamPage() {
  return (
    <Layout>
      <TeamHero />
      <TeamList />
      <TeamCTA />
    </Layout>
  );
}
