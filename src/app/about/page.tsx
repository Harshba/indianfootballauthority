import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about the Indian Football Authority — our mission, our three pillars of Discipline, Integrity and Excellence, and our vision for professional football in India.",
};

const values = [
  {
    title: "Our Mission",
    text: "To promote professional football in India by creating a transparent, world-class ecosystem for players, coaches, referees and clubs.",
    icon: (
      <path d="M12 2l2.6 6.3L21 9l-5 4.4L17.5 20 12 16.6 6.5 20 8 13.4 3 9l6.4-.7L12 2z" />
    ),
  },
  {
    title: "Our Vision",
    text: "To see India recognised among the leading footballing nations of Asia through grassroots development and elite competition.",
    icon: <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7zm10 3a3 3 0 100-6 3 3 0 000 6z" />,
  },
  {
    title: "Our Affiliation",
    text: "Affiliated with the Asian Football Development Council, connecting Indian football with the wider Asian football family.",
    icon: <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm5 11h-3a16 16 0 01-2 6 8 8 0 005-6zm-5 7a14 14 0 01-2-7H5a8 8 0 007 7zm-3-9h6a14 14 0 000-4h-6a14 14 0 000 4zM5 11h3a16 16 0 012-6 8 8 0 00-5 6zm7-9a14 14 0 012 7h3a8 8 0 00-5-7z" />,
  },
];

const stats = [
  { value: "20+", label: "Years of Service" },
  { value: "500+", label: "Licensed Players" },
  { value: "120+", label: "Affiliated Clubs" },
  { value: "28", label: "States Covered" },
];

export default function AboutPage() {
  return (
    <>
      <PageBanner title="About Us" current="About Us" image="/images/about.jpg" />

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-[1140px] items-center gap-12 px-5 lg:grid-cols-2">
          <div className="relative order-2 lg:order-1">
            <div className="relative h-[440px] overflow-hidden rounded-sm shadow-[0_24px_60px_rgba(14,20,34,0.18)]">
              <Image
                src="/images/about.jpg"
                alt="Indian football team celebrating a championship"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 hidden rounded-sm bg-[#161C2D] p-6 text-white shadow-xl sm:block lg:-left-6">
              <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
                <span className="h-[3px] w-6 rounded-full bg-[#f64a00]" />
                Est. 2005
              </p>
              <p className="mt-1 text-xs text-white/70">Serving Indian football</p>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <SectionTitle title="Who We Are" align="left" />
            <div className="ifa-prose mt-6 text-[0.98rem] text-[#555555]">
              <p>
                Indian Football Authority is a football&apos;s elite sanctioning body, which is
                affiliated with the Asian Football Development Council. The IFA provides a platform
                to professional footballers, where renowned international clubs and players come
                together on one stage &amp; budding Indian players are groomed under their
                guidance.
              </p>
              <p>
                The IFA is attempting to make Indian athletes step into the world of professional
                football. Presently, the team at IFA is striving hard to structure a foundation for
                the sport based on international standards for the athletes in India who aspire to
                be professional footballers.
              </p>
              <p>
                From licensing and certification to national tournaments and development
                programmes, the IFA is building a clear pathway for every talented footballer in
                the country.
              </p>
            </div>
            <Link
              href="/license"
              className="mt-8 inline-block rounded-sm bg-[#f64a00] px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#161C2D]"
            >
              Get Licensed
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#161C2D] py-14">
        <div className="mx-auto grid max-w-[1140px] grid-cols-2 gap-8 px-5 text-center lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p
                className="text-[clamp(2rem,4vw,3rem)] font-extrabold text-[#f64a00]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-white/75">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission / Vision / Affiliation */}
      <section className="bg-[#f7f7f7] py-20">
        <div className="mx-auto max-w-[1140px] px-5">
          <SectionTitle
            title="What Drives Us"
            subtitle="The principles and partnerships that guide the Indian Football Authority."
          />
          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {values.map((value) => (
              <div
                key={value.title}
                className="group rounded-sm border-t-4 border-[#f64a00] bg-white p-8 shadow-[0_10px_30px_rgba(14,20,34,0.07)] transition hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(14,20,34,0.14)]"
              >
                <span className="grid h-14 w-14 place-items-center rounded-full bg-[#f64a00]/10 text-[#f64a00] transition group-hover:bg-[#f64a00] group-hover:text-white">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    {value.icon}
                  </svg>
                </span>
                <h3 className="mt-5 text-xl font-extrabold text-[#161C2D]">{value.title}</h3>
                <p className="mt-3 text-[0.92rem] leading-7 text-[#666666]">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three pillars */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1140px] px-5">
          <SectionTitle
            title="Our Three Pillars"
            subtitle="The IFA is based upon three pillars of success — the values every licensed player and official carries onto the pitch."
          />
          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {[
              {
                name: "Discipline",
                text: "Structured training, respect for officials and commitment to the team — on and off the field.",
              },
              {
                name: "Integrity",
                text: "Honest administration, fair play and transparent selection at every level of the game.",
              },
              {
                name: "Excellence",
                text: "Relentless pursuit of higher standards in coaching, fitness, infrastructure and competition.",
              },
            ].map((pillar, index) => (
              <div
                key={pillar.name}
                className="relative overflow-hidden rounded-sm bg-[#161C2D] p-8 text-white"
              >
                <span className="absolute -right-3 -top-6 text-[6rem] font-extrabold leading-none text-white/5">
                  {index + 1}
                </span>
                <h3 className="relative text-xl font-extrabold uppercase tracking-wide text-[#f64a00]">
                  {pillar.name}
                </h3>
                <p className="relative mt-4 text-[0.92rem] leading-7 text-white/75">
                  {pillar.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}