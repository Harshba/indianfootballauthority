import type { Metadata } from "next";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Indian Football Authority | Promoting Football in India",
    template: "%s | Indian Football Authority",
  },
  description:
    "The Indian Football Authority (IFA) is the nation's elite sanctioning body for professional football — developing players, certifying coaches and organising national competitions.",
  keywords: [
    "Indian Football Authority",
    "football India",
    "football license",
    "football events India",
    "professional football",
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="bg-white antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}