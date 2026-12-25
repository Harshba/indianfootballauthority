import Image from "next/image";
import Link from "next/link";
import HeroCarousel, { type Slide } from "@/components/HeroCarousel";
import SectionTitle from "@/components/SectionTitle";
import { getDb } from "@/db";
import { ensureSeedData, seedEvents } from "@/db/seed";
import type { Event } from "@/db/schema";

export const dynamic = "force-dynamic";

const slides: Slide[] = [
  {
    image: "/images/hero-1.jpg",
    title: "1st Official IFA National",
    highlight: "Football Seminar",
    subtitle: "In association with the Asian Football Development Council.",
    date: "Date: 15th & 16th January, 2027",
    venue: "Venue: Jawaharlal Nehru Stadium, New Delhi (India)",
    ctaLabel: "Register Now",
    ctaHref: "/events",
  },
  {
    image: "/images/hero-2.jpg",
    title: "IFA Youth Football",
    highlight: "Development Programme",
    subtitle: "Grooming the next generation of Indian footballers under expert guidance.",
    date: "Trials begin: 5th March, 2027",
    venue: "Venue: Cooperage Football Ground, Mumbai (India)",
    ctaLabel: "View Trials",
    ctaHref: "/events",
  },
  {
    image: "/images/hero-3.jpg",
    title: "IFA National Club",
    highlight: "Championship 2027",
    subtitle: "Where the finest clubs in the country compete for national glory.",
    date: "Date: 10th — 21st February, 2027",
    venue: "Venue: Ambedkar Stadium, New Delhi (India)",
    ctaHref: "/events",
    ctaLabel: "Explore Events",
  },
];

const fewWords = [
  "Promoting professional football across India.",
  "Affiliated with the Asian Football Development Council.",
  "Three pillars — Discipline, Integrity & Excellence.",
];

const gallery = [
  {
    src: "/images/gallery-1.jpg",
    alt: "Indian women's football team at a stadium",
    caption: "Women's Football",
  },
  {
    src: "/images/gallery-2.jpg",
    alt: "Indian Super League match in Bengaluru",
    caption: "Match Day Action",
  },
  {
    src: "/images/gallery-3.jpg",
    alt: "Youth football players training at an academy",
    caption: "Youth Development",
  },
];

const pillars = [
  {
    title: "Discipline",
    text: "Building character on and off the pitch through structured development pathways.",
  },
  {
    title: "Integrity",
    text: "Transparent governance, fair play and clean administration at every level.",
  },
  {
    title: "Excellence",
    text: "World-class coaching, infrastructure and competition standards for Indian football.",
  },
];

function formatEventDate(value: string) {
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default async function HomePage() {
  const today = new Date().toISOString().slice(0, 10);
  let upcoming: Event[];

  try {
    await ensureSeedData();
    upcoming = await getDb()
      .collection<Event>("events")
      .find({ eventDate: { $gte: today } })
      .sort({ eventDate: 1 })
      .limit(3)
      .toArray();
  } catch (error) {
    console.warn("MongoDB unavailable; showing fallback upcoming events", error);
    upcoming = seedEvents
      .filter((event) => event.eventDate >= today)
      .slice(0, 3)
      .map((event, index) => ({ ...event, id: `fallback-${index}` }));
  }
  const upcomingEvents = upcoming.map((event) => ({
    ...event,
    id: event._id?.toString() ?? event.id,
  }));

  return (
    <>
      <HeroCarousel slides={slides} />

      {/* IFA In Few Words */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1140px] px-5">
          <SectionTitle title="IFA In Few Words" />
          <div className="mt-10 text-right">
            <ol className="space-y-3">
              {fewWords.map((item, index) => (
                <li
                  key={item}
                  className="flex items-baseline justify-end gap-3 text-[1.05rem] font-semibold text-[#161C2D]"
                >
                  <span>{item}</span>
                  <span className="text-[#f64a00]">{index + 1})</span>
                </li>
              ))}
            </ol>
            <p className="ml-auto mt-6 max-w-3xl text-[0.98rem] leading-8 text-[#555555]">
              Indian Football Authority is football&apos;s elite sanctioning body in India, which is
              affiliated with the Asian Football Development Council. IFA provides a platform to
              professional footballers, where renowned international clubs and players come
              together on one stage &amp; budding Indian players are groomed under their guidance.
            </p>
            <p className="ml-auto mt-4 max-w-3xl text-[0.98rem] leading-8 text-[#555555]">
              IFA is attempting to make Indian athletes step into the world of professional
              football. Presently, the team at IFA is striving hard to structure a foundation for
              the sport based on international standards for athletes in India who aspire to be
              professional footballers.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery strip */}
      <section className="bg-[#f7f7f7] py-16">
        <div className="mx-auto max-w-[1140px] px-5">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((item) => (
              <figure
                key={item.src}
                className="group relative overflow-hidden rounded-sm bg-[#161C2D] shadow-[0_14px_34px_rgba(14,20,34,0.12)]"
              >
                <div className="relative h-[240px] w-full overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0e1422]/95 to-transparent px-5 pb-4 pt-10 text-sm font-bold uppercase tracking-wider text-white">
                  {item.caption}
                  <span className="mt-1 block h-[2px] w-8 rounded-full bg-[#f64a00] transition-all group-hover:w-16" />
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* About section */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-[1140px] items-center gap-12 px-5 lg:grid-cols-2">
          <div className="relative">
            <div className="relative h-[420px] overflow-hidden rounded-sm shadow-[0_24px_60px_rgba(14,20,34,0.18)]">
              <Image
                src="/images/about.jpg"
                alt="Football stadium at dusk"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 hidden w-44 rounded-sm bg-[#f64a00] p-6 text-center text-white shadow-xl sm:block lg:-right-6">
              <p className="text-4xl font-extrabold" style={{ fontFamily: "var(--font-heading)" }}>
                20+
              </p>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider">Years of Service</p>
            </div>
            <div className="absolute -left-4 -top-4 -z-10 h-28 w-28 rounded-sm border-4 border-[#f64a00]/30" />
          </div>

          <div>
            <SectionTitle title="About Indian Football Authority" align="left" />
            <p className="mt-6 text-[0.98rem] leading-8 text-[#555555]">
              Indian Football Authority is the governing force behind professional football in
              India. The IFA sanctions national competitions, certifies players and officials, and
              works with clubs and academies to raise the standard of the beautiful game across the
              country.
            </p>
            <p className="mt-4 text-[0.98rem] leading-8 text-[#555555]">
              The IFA is based upon three pillars of success — Discipline, Integrity and Excellence.
            </p>
            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              {pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-sm border border-black/5 bg-[#f7f7f7] p-4 transition hover:border-[#f64a00]/40 hover:bg-white hover:shadow-lg"
                >
                  <h3 className="text-sm font-extrabold uppercase tracking-wide text-[#161C2D]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[0.82rem] leading-6 text-[#666666]">{pillar.text}</p>
                </div>
              ))}
            </div>
            <Link
              href="/about"
              className="mt-8 inline-block rounded-sm bg-[#161C2D] px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#f64a00]"
            >
              Read More
            </Link>
          </div>
        </div>
      </section>

      {/* Upcoming events */}
      <section className="bg-[#f2f2f2] py-20">
        <div className="mx-auto max-w-[1140px] px-5">
          <SectionTitle
            title="Upcoming Events"
            subtitle="From national championships to coaching seminars — explore what's coming up on the IFA calendar."
          />
          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {upcomingEvents.map((event) => (
              <article
                key={event.id}
                className="group flex flex-col overflow-hidden rounded-sm bg-white shadow-[0_10px_30px_rgba(14,20,34,0.08)] transition hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(14,20,34,0.16)]"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={event.imageUrl ?? "/images/hero-1.jpg"}
                    alt={event.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-sm bg-[#f64a00] px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-white">
                    {event.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#f64a00]">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="16" rx="2" />
                      <path d="M8 3v4M16 3v4M3 10h18" />
                    </svg>
                    {formatEventDate(event.eventDate)}
                    {event.endDate ? ` — ${formatEventDate(event.endDate)}` : ""}
                  </p>
                  <h3 className="mt-3 text-lg font-extrabold leading-snug text-[#161C2D] transition group-hover:text-[#f64a00]">
                    {event.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[0.9rem] leading-7 text-[#666666]">
                    {event.description}
                  </p>
                  <p className="mt-4 flex items-center gap-2 border-t border-black/5 pt-4 text-[0.85rem] font-semibold text-[#161C2D]">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#f64a00" strokeWidth="2" aria-hidden="true">
                      <path d="M12 21s-7-6.1-7-11a7 7 0 1114 0c0 4.9-7 11-7 11z" />
                      <circle cx="12" cy="10" r="2.5" />
                    </svg>
                    {event.venue}, {event.city}
                  </p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/events"
              className="inline-block rounded-sm border-2 border-[#161C2D] px-9 py-3 text-sm font-bold uppercase tracking-wider text-[#161C2D] transition hover:border-[#f64a00] hover:bg-[#f64a00] hover:text-white"
            >
              View All Events
            </Link>
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="relative overflow-hidden bg-[#161C2D] py-14">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(246,74,0,0.7), rgba(14,20,34,0) 70%), url('/images/hero-1.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative mx-auto flex max-w-[1140px] flex-col items-center justify-between gap-6 px-5 text-center lg:flex-row lg:text-left">
          <div>
            <h2
              className="text-[clamp(1.5rem,3vw,2.2rem)] font-extrabold uppercase text-white"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Ready To Start Your Professional Football Journey?
            </h2>
            <p className="mt-2 text-white/70">
              Apply for your official IFA player license and get recognised on the national stage.
            </p>
          </div>
          <Link
            href="/license"
            className="shrink-0 rounded-sm bg-[#f64a00] px-9 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#161C2D]"
          >
            Apply For License
          </Link>
        </div>
      </section>
    </>
  );
}