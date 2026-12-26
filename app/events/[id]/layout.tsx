import type { Event } from '@/types/event';
import { contentMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return contentMetadata<{ event: Event }>(`/events/public/${id}`, `/events/${id}`, 'Event', ({ event }) => ({
    title: event.title,
    description: event.description,
    image: event.images?.[0]?.url,
  }));
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
