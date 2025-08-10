import { mockEvents } from '@/lib/mockData';
import EventPageContent from '@/components/EventPageContent';

interface EventPageProps {
  params: {
    id: string;
  };
}

export default function EventPage({ params }: EventPageProps) {
  const event = mockEvents.find(e => e.id === params.id);

  if (!event) {
    return (
      <div>Event Not Found</div>
    );
  }

  return <EventPageContent event={event} />;
}