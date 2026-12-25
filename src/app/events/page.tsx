import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import SectionTitle from "@/components/SectionTitle";
import { getDb } from "@/db";
import { ensureSeedData, seedEvents } from "@/db/seed";
import type { Event } from "@/db/schema";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Upcoming tournaments, seminars, trials and workshops organised by the Indian Football Authority.",
};

export const dynamic = "force-dynamic";

function formatDateRange(start: string, end: string | null) {
  const options: Intl.DateTimeFormatOptions = { day: "numeric", month: "long", year: "numeric" };
  const startText = new Date(`${start}T00:00:00`).toLocaleDateString("en-IN", options);
  if (!end) return startText;
  const endText = new Date(`${end}T00:00:00`).toLocaleDateString("en-IN", options);
  return `${startText} — ${endText}`;
}

export default async function EventsPage() {
  let allEvents: Event[];

  try {
    await ensureSeedData();
    allEvents = await getDb()
      .collection<Event>("events")
      .find({})
      .sort({ eventDate: 1 })
      .toArray();
  } catch (error) {
    console.warn("MongoDB unavailable; showing fallback event calendar", error);
    allEvents = seedEvents.map((event, index) => ({
      ...event,
      id: `fallback-${index}`,
    }));
  }
  const calendarEvents = allEvents.map((event) => ({
    ...event,
    id: event._id?.toString() ?? event.id,
  }));
  const today = new Date().toISOString().slice(0, 10);

  return (
    <>
      <PageBanner title="Events" current="Events" image="/images/hero-1.jpg" />

      <section className="bg-[#f7f7f7] py-20">
        <div className="mx-auto max-w-[1140px] px-5">
          <SectionTitle
            title="IFA Event Calendar"
            subtitle="National championships, licensing seminars, youth trials and development workshops — there is always something happening in Indian football."
          />

          <div className="mt-14 space-y-8">
            {calendarEvents.map((event) => {
              const isPast = event.eventDate < today;
              return (
                <article
                  key={event.id}
                  className="group grid overflow-hidden rounded-sm bg-white shadow-[0_10px_30px_rgba(14,20,34,0.07)] transition hover:shadow-[0_20px_44px_rgba(14,20,34,0.14)] md:grid-cols-[300px_1fr]"
                >
                  <div className="relative h-56 overflow-hidden md:h-full">
                    <Image
                      src={event.imageUrl ?? "/images/hero-1.jpg"}
                      alt={event.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 300px"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span
                      className={`absolute left-4 top-4 rounded-sm px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-white ${
                        isPast ? "bg-[#161C2D]" : "bg-[#f64a00]"
                      }`}
                    >
                      {isPast ? "Completed" : event.category}
                    </span>
                  </div>

                  <div className="flex flex-col p-7">
                    <p className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.82rem] font-bold uppercase tracking-wider text-[#f64a00]">
                      <span className="flex items-center gap-2">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                          <rect x="3" y="5" width="18" height="16" rx="2" />
                          <path d="M8 3v4M16 3v4M3 10h18" />
                        </svg>
                        {formatDateRange(event.eventDate, event.endDate)}
                      </span>
                      <span className="flex items-center gap-2 text-[#161C2D]">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#f64a00" strokeWidth="2" aria-hidden="true">
                          <path d="M12 21s-7-6.1-7-11a7 7 0 1114 0c0 4.9-7 11-7 11z" />
                          <circle cx="12" cy="10" r="2.5" />
                        </svg>
                        {event.venue}, {event.city}
                      </span>
                    </p>
                    <h2 className="mt-3 text-[1.35rem] font-extrabold leading-snug text-[#161C2D] transition group-hover:text-[#f64a00]">
                      {event.title}
                    </h2>
                    <p className="mt-3 flex-1 text-[0.93rem] leading-7 text-[#666666]">
                      {event.description}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-4">
                      <Link
                        href={`/contact?subject=${encodeURIComponent(`Event enquiry: ${event.title}`)}`}
                        className="rounded-sm bg-[#161C2D] px-6 py-2.5 text-[0.8rem] font-bold uppercase tracking-wider text-white transition hover:bg-[#f64a00]"
                      >
                        Enquire Now
                      </Link>
                      {!isPast && (
                        <span className="text-[0.8rem] font-semibold uppercase tracking-wider text-[#f64a00]">
                          Registrations Open
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {allEvents.length === 0 && (
            <p className="mt-12 text-center text-[#666666]">
              No events scheduled at the moment. Please check back soon.
            </p>
          )}
        </div>
      </section>
    </>
  );
}