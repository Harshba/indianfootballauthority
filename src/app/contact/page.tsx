import type { Metadata } from "next";
import { Suspense } from "react";
import ContactForm from "@/components/ContactForm";
import PageBanner from "@/components/PageBanner";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the Indian Football Authority for licensing, events, affiliations and general enquiries.",
};

const contactCards = [
  {
    title: "Our Office",
    lines: ["Shop No. 5, near Gugga Mari,", "Radaur"],
    icon: <path d="M12 21s-7-6.1-7-11a7 7 0 1114 0c0 4.9-7 11-7 11zm0-8.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />,
  },
  {
    title: "Email Us",
    lines: ["indianfootballauthorities@gmail.com"],
    icon: <path d="M3 6a2 2 0 012-2h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V6zm2 .5l7 5.5 7-5.5V6H5v.5z" />,
  },
  {
    title: "Call Us",
    lines: ["+91 90341 17877"],
    icon: <path d="M5 4h4l2 5-3 2a12 12 0 005 5l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageBanner title="Contact Us" current="Contact Us" image="/images/hero-2.jpg" />

      <section className="bg-[#f7f7f7] py-20">
        <div className="mx-auto max-w-[1140px] px-5">
          <SectionTitle
            title="Get In Touch"
            subtitle="Have a question about licensing, events or affiliation? Send us a message and our team will respond within two working days."
          />

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {contactCards.map((card) => (
              <div
                key={card.title}
                className="group rounded-sm bg-white p-8 text-center shadow-[0_10px_30px_rgba(14,20,34,0.06)] transition hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(14,20,34,0.14)]"
              >
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#f64a00]/10 text-[#f64a00] transition group-hover:bg-[#f64a00] group-hover:text-white">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    {card.icon}
                  </svg>
                </span>
                <h3 className="mt-5 text-lg font-extrabold text-[#161C2D]">{card.title}</h3>
                {card.lines.map((line) => (
                  <p key={line} className="mt-1.5 text-[0.9rem] leading-6 text-[#666666]">
                    {line}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div className="rounded-sm bg-white p-8 shadow-[0_10px_30px_rgba(14,20,34,0.07)] sm:p-10">
              <h2
                className="text-2xl font-extrabold uppercase tracking-wide text-[#161C2D]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Send Us A Message
              </h2>
              <p className="mb-8 mt-2 text-[0.92rem] text-[#777777]">
                Fields marked with <span className="text-[#f64a00]">*</span> are required.
              </p>
              <Suspense fallback={<p className="text-sm text-[#777777]">Loading form...</p>}>
                <ContactForm />
              </Suspense>
            </div>

            <aside className="space-y-7">
              <div className="rounded-sm bg-[#161C2D] p-8 text-white">
                <h3 className="text-lg font-extrabold uppercase tracking-wide">
                  Opening Hours
                </h3>
                <ul className="mt-5 space-y-3 text-[0.9rem]">
                  {[
                    { day: "Week Days", time: "9:00 AM - 5:00 PM" },
                    { day: "Sunday", time: "Day Off" },
                  ].map((item) => (
                    <li
                      key={item.day}
                      className="flex items-center justify-between border-b border-white/10 pb-3"
                    >
                      <span className="text-white/70">{item.day}</span>
                      <span className={item.time === "Day Off" ? "text-[#f64a00]" : "text-white"}>
                        {item.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="overflow-hidden rounded-sm shadow-[0_10px_30px_rgba(14,20,34,0.07)]">
                <iframe
                  title="IFA Office Location"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=77.1318%2C30.0110%2C77.1718%2C30.0510&layer=mapnik"
                  className="h-[280px] w-full border-0"
                  loading="lazy"
                />
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}