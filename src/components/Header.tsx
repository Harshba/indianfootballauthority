"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "./Logo";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/license", label: "License" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact Us" },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/indianfootballauthority?knvt=MTl3cnczZTZ0eDdmZQ==",
    path: "",
  },
  {
    label: "Twitter",
    href: "#",
    path: "M21 6.2c-.7.3-1.4.5-2.1.6a3.7 3.7 0 001.6-2 7.3 7.3 0 01-2.3.9 3.7 3.7 0 00-6.3 3.4A10.4 10.4 0 014.6 5a3.7 3.7 0 001.1 4.9c-.6 0-1.2-.2-1.7-.5v.1a3.7 3.7 0 003 3.6c-.5.1-1 .2-1.5.1a3.7 3.7 0 003.4 2.6A7.4 7.4 0 013 17.8a10.4 10.4 0 005.7 1.7c6.8 0 10.6-5.7 10.6-10.6v-.5c.7-.5 1.3-1.2 1.7-2z",
  },
  {
    label: "LinkedIn",
    href: "#",
    path: "M6.5 8.5H3.6V21h2.9V8.5zM5 3.5a1.7 1.7 0 100 3.4 1.7 1.7 0 000-3.4zM21 13.6c0-3.4-1.8-5-4.3-5-2 0-2.9 1.1-3.4 1.9V8.5H10.4V21h2.9v-6.3c0-1.7.8-2.7 2.2-2.7 1.3 0 2 .9 2 2.7V21H21v-7.4z",
  },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-50">
      {/* Top bar */}
      <div className="bg-[#161C2D] text-[0.7rem] text-white/85 sm:text-[0.82rem]">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-4 py-2 sm:px-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="font-medium text-white">Follow Us:</span>
            <div className="flex items-center gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/10 transition hover:bg-[#f64a00] hover:text-white"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    {social.label === "Instagram" ? (
                      <>
                        <rect
                          x="3"
                          y="3"
                          width="18"
                          height="18"
                          rx="5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                        <circle
                          cx="12"
                          cy="12"
                          r="4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                        <circle cx="17.5" cy="6.5" r="1" />
                      </>
                    ) : (
                      <path d={social.path} />
                    )}
                  </svg>
                </a>
              ))}
            </div>
          </div>
          <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-1 md:gap-7">
            <a href="mailto:indianfootballauthorities@gmail.com" className="flex min-w-0 items-center gap-2 transition hover:text-[#f64a00]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
              <span className="break-all">
                <span className="font-semibold text-white">Email:</span> indianfootballauthorities@gmail.com
              </span>
            </a>
            <a href="tel:+919034117877" className="flex items-center gap-2 whitespace-nowrap transition hover:text-[#f64a00]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 4h4l2 5-3 2a12 12 0 005 5l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
              </svg>
              <span>
                <span className="font-semibold text-white">Call:</span> +91 90341 17877
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="border-b border-black/5 bg-white shadow-[0_4px_24px_rgba(14,20,34,0.06)]">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-5 py-3">
          <Link href="/" aria-label="Indian Football Authority - Home" onClick={() => setOpen(false)}>
            <Logo />
          </Link>

          <nav className="hidden lg:block" aria-label="Primary">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`relative block px-5 py-3 text-[0.95rem] font-semibold transition ${
                        active ? "text-[#f64a00]" : "text-[#161C2D] hover:text-[#f64a00]"
                      }`}
                    >
                      {link.label}
                      <span
                        className={`absolute inset-x-5 bottom-1.5 h-[2px] rounded-full bg-[#f64a00] transition-transform ${
                          active ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <Link
            href="/license"
            className="hidden rounded-sm bg-[#f64a00] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-[#161C2D] lg:inline-block"
          >
            Apply For License
          </Link>

          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded border border-black/10 text-[#161C2D] lg:hidden"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>

        {/* Mobile navigation */}
        {open && (
          <nav className="border-t border-black/5 bg-white lg:hidden" aria-label="Mobile">
            <ul className="mx-auto max-w-[1200px] px-5 py-2">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <li key={link.href} className="border-b border-black/5 last:border-0">
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`block py-3.5 text-[0.95rem] font-semibold ${
                        active ? "text-[#f64a00]" : "text-[#161C2D]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
              <li className="py-3">
                <Link
                  href="/license"
                  onClick={() => setOpen(false)}
                  className="block rounded-sm bg-[#f64a00] px-5 py-3 text-center text-sm font-bold uppercase tracking-wide text-white"
                >
                  Apply For License
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}