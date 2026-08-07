import { PageHeader } from "@/components/PageHeader";
import { trip } from "@/data/trip";

export default function CalendarPage() {
  return (
    <main className="mx-auto max-w-[1200px] px-6 pb-24 md:px-8">
      <PageHeader
        label="06 / Time"
        title="Calendar"
        detail="Edit events in Google Calendar. This page is read-only."
      />
      <div className="overflow-hidden border border-line">
        <iframe
          title="YoseTahoe Google Calendar"
          src={trip.calendarEmbedUrl}
          className="h-[70vh] min-h-[480px] w-full bg-bone"
        />
      </div>
    </main>
  );
}
