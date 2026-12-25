import Link from "next/link";
import Logo from "./Logo";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/license", label: "License" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact Us" },
];

const openingHours = [
  { day: "Week Days", time: "9:00 AM - 5:00 PM" },
  { day: "Sunday", time: "Day Off" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0e1422] text-white/70">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <h3 className="mb-4 mt-6 text-lg font-bold text-white">About Us</h3>
          <p className="text-[0.92rem] leading-7">
            Indian Football Authority is the nation&apos;s elite sanctioning body for professional
            football, providing a platform where renowned international clubs and players come
            together and budding Indian footballers are groomed under their guidance.
          </p>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-bold text-white">Quick Links</h3>
          <ul className="space-y-3 text-[0.92rem]">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group flex items-center gap-2 transition hover:text-[#f64a00]"
                >
                  <span className="text-[#f64a00] transition group-hover:translate-x-1">›</span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-bold text-white">Opening Hours</h3>
          <ul className="space-y-3 text-[0.92rem]">
            {openingHours.map((item) => (
              <li
                key={item.day}
                className="flex items-center justify-between gap-4 border-b border-white/10 pb-3"
              >
                <span>{item.day}</span>
                <span className={item.time === "Day Off" ? "text-[#f64a00]" : "text-white"}>
                  {item.time}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-bold text-white">Contact Us</h3>
          <ul className="space-y-4 text-[0.92rem] leading-6">
            <li className="flex gap-3">
              <svg className="mt-1 shrink-0 text-[#f64a00]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M12 21s-7-6.1-7-11a7 7 0 1114 0c0 4.9-7 11-7 11z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              <span>Shop No. 5, near Gugga Mari, Radaur</span>
            </li>
            <li className="flex gap-3">
              <svg className="mt-1 shrink-0 text-[#f64a00]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
              <a href="mailto:indianfootballauthorities@gmail.com" className="transition hover:text-[#f64a00]">
                indianfootballauthorities@gmail.com
              </a>
            </li>
            <li className="flex gap-3">
              <svg className="mt-1 shrink-0 text-[#f64a00]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 4h4l2 5-3 2a12 12 0 005 5l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
              </svg>
              <a href="tel:+919034117877" className="transition hover:text-[#f64a00]">
                +91 90341 17877
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-2 px-5 py-5 text-[0.85rem] sm:flex-row">
          <p>Copyright © {new Date().getFullYear()} Indian Football Authority. All rights reserved.</p>
          <p>
            Powered by <span className="font-semibold text-white">IFA</span>
          </p>
        </div>
      </div>
    </footer>
  );
}