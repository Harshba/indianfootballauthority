import type { Metadata } from "next";
import LicenseForm from "@/components/LicenseForm";
import PageBanner from "@/components/PageBanner";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "Player License",
  description:
    "Apply for an official Indian Football Authority player license. Learn about the screening process, required medical documents and application steps.",
};

const steps = [
  {
    step: "01",
    title: "Complete Application",
    text: "Fill in the online application form and upload your ID, photograph and medical documents.",
  },
  {
    step: "02",
    title: "Fee Submission",
    text: "Pay the licensing fee. Our team shares payment details once your application is received.",
  },
  {
    step: "03",
    title: "Screening & Trial",
    text: "Video identification followed by a football trial with IFA assessors and coaches.",
  },
  {
    step: "04",
    title: "License Issued",
    text: "Approved players receive their official IFA license and national player registration.",
  },
];

const documents = [
  "ID Proof — PDF of Aadhaar Card",
  "Recent passport-size photograph",
  "Blood Test Report — HIV Test",
  "Blood Test Report — HBsAg Test (Hepatitis B)",
  "Blood Test Report — HCV Test (Hepatitis C)",
];

export default function LicensePage() {
  return (
    <>
      <PageBanner title="License" current="License" image="/images/hero-3.jpg" />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1140px] px-5">
          <SectionTitle
            title="How To Get Your IFA License"
            subtitle="When do I get the license? After you complete the application process and fee submission, the IFA shall contact you for further steps in the screening process — video identification and football trial."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((item) => (
              <div
                key={item.step}
                className="relative rounded-sm border border-black/5 bg-[#f7f7f7] p-7 transition hover:border-[#f64a00]/40 hover:bg-white hover:shadow-lg"
              >
                <span className="text-4xl font-extrabold text-[#f64a00]/25">{item.step}</span>
                <h3 className="mt-3 text-lg font-extrabold text-[#161C2D]">{item.title}</h3>
                <p className="mt-2 text-[0.88rem] leading-7 text-[#666666]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#161C2D] py-16">
        <div className="mx-auto grid max-w-[1140px] items-center gap-10 px-5 lg:grid-cols-2">
          <div>
            <h2
              className="text-[clamp(1.5rem,3vw,2.1rem)] font-extrabold uppercase text-white"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Mandatory Documents
            </h2>
            <p className="mt-3 text-[0.95rem] leading-7 text-white/70">
              Keep the following documents ready before starting your application. A test report
              with a QR code is a must — barcode is not acceptable.
            </p>
          </div>
          <ul className="space-y-3">
            {documents.map((doc) => (
              <li
                key={doc}
                className="flex items-center gap-3 rounded-sm bg-white/5 px-5 py-3.5 text-[0.92rem] text-white/85"
              >
                <svg className="shrink-0 text-[#f64a00]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M5 13l4 4L19 7" />
                </svg>
                {doc}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#f7f7f7] py-20">
        <div className="mx-auto max-w-[900px] px-5">
          <SectionTitle
            title="Player License Application"
            subtitle="Complete the form below to begin your registration as a professional footballer with the Indian Football Authority."
          />
          <div className="mt-12 rounded-sm bg-white p-7 shadow-[0_16px_44px_rgba(14,20,34,0.09)] sm:p-10">
            <LicenseForm />
          </div>
        </div>
      </section>
    </>
  );
}