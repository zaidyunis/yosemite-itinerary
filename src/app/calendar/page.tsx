import { PageHeader } from "@/components/PageHeader";
import { trip } from "@/data/trip";

export default function CalendarPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <PageHeader
        eyebrow="timed truth"
        title="Calendar"
        description="Read-only embed of the shared Google Calendar. Add reservations, drive windows, and hard holds there — the site just shows them."
      />

      <div className="animate-journal overflow-hidden border-2 border-ink/20 bg-paper-warm shadow-[6px_6px_0_rgba(31,61,43,0.18)]">
        <iframe
          title="YoseTahoe Google Calendar"
          src={trip.calendarEmbedUrl}
          className="h-[70vh] min-h-[480px] w-full"
        />
      </div>
    </main>
  );
}
