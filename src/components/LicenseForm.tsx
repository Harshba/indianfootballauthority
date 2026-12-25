"use client";

import { useState, type FormEvent } from "react";

const documentFields = [
  {
    name: "idProof",
    label: "ID Proof (upload PDF of Aadhaar Card)",
    accept: ".pdf,image/*",
  },
  {
    name: "photo",
    label: "Recent Photograph",
    accept: "image/*",
  },
  {
    name: "hivReport",
    label: "Blood Test Report — HIV Test",
    accept: ".pdf,image/*",
  },
  {
    name: "hepatitisReport",
    label: "Blood Test Report — HBsAg Test (Hepatitis B)",
    accept: ".pdf,image/*",
  },
  {
    name: "hcvReport",
    label: "Blood Test Report — HCV Test (Hepatitis C)",
    accept: ".pdf,image/*",
  },
];

export default function LicenseForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/license", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        throw new Error(data.error ?? "Unable to submit your application. Please try again.");
      }

      form.reset();
      setReference(data.applicationId ?? null);
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unable to submit your application.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-sm border border-green-200 bg-green-50 p-8 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-green-600 text-white">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M5 13l4 4L19 7" />
          </svg>
        </span>
        <h3 className="mt-5 text-2xl font-extrabold text-[#161C2D]">
          Application Submitted Successfully
        </h3>
        {reference !== null && (
          <p className="mt-2 text-sm font-bold uppercase tracking-wider text-[#f64a00]">
            Application Reference: IFA-{reference.toUpperCase()}
          </p>
        )}
        <p className="mx-auto mt-4 max-w-lg text-[0.95rem] leading-7 text-[#555555]">
          Thank you for applying for an IFA license. Our licensing department will review your
          documents and contact you with the next steps in the screening process — video
          identification and football trial.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setReference(null);
          }}
          className="mt-7 rounded-sm bg-[#161C2D] px-8 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#f64a00]"
        >
          Submit Another Application
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" encType="multipart/form-data">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="license-name" className="ifa-label">
            Full Name <span className="required">*</span>
          </label>
          <input id="license-name" name="fullName" type="text" required maxLength={120} className="ifa-input" placeholder="As per Aadhaar" />
        </div>
        <div>
          <label htmlFor="license-email" className="ifa-label">
            Email Address <span className="required">*</span>
          </label>
          <input id="license-email" name="email" type="email" required maxLength={160} className="ifa-input" placeholder="you@example.com" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="license-address" className="ifa-label">
            Full Address <span className="required">*</span>
          </label>
          <input id="license-address" name="address" type="text" required maxLength={300} className="ifa-input" placeholder="House no, street, city, state, PIN code" />
        </div>
        <div>
          <label htmlFor="license-gender" className="ifa-label">
            Gender <span className="required">*</span>
          </label>
          <select id="license-gender" name="gender" required defaultValue="" className="ifa-input">
            <option value="" disabled>
              Select gender
            </option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div>
          <label htmlFor="license-dob" className="ifa-label">
            Date of Birth <span className="required">*</span>
          </label>
          <input id="license-dob" name="dateOfBirth" type="date" required className="ifa-input" />
        </div>
        <div>
          <label htmlFor="license-phone" className="ifa-label">
            Phone Number <span className="required">*</span>
          </label>
          <input id="license-phone" name="phone" type="tel" required maxLength={30} className="ifa-input" placeholder="+91 ..." />
        </div>
        <div>
          <label htmlFor="license-height" className="ifa-label">
            Height (in cm)
          </label>
          <input id="license-height" name="heightCm" type="number" min={100} max={230} className="ifa-input" placeholder="e.g. 175" />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-extrabold text-[#161C2D]">Mandatory Medical Documents</h3>
        <p className="mt-1 text-[0.85rem] text-[#777777]">
          A test report with a QR code is a must. Barcode is not acceptable. Maximum file size: 5MB
          per document.
        </p>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {documentFields.map((field) => (
            <div key={field.name}>
              <label htmlFor={`license-${field.name}`} className="ifa-label">
                {field.label} <span className="required">*</span>
              </label>
              <input
                id={`license-${field.name}`}
                name={field.name}
                type="file"
                required
                accept={field.accept}
                className="ifa-file"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-sm bg-[#f7f7f7] p-5">
        <label htmlFor="license-agree" className="flex cursor-pointer items-start gap-3 text-[0.88rem] leading-6 text-[#555555]">
          <input
            id="license-agree"
            name="agreed"
            type="checkbox"
            required
            value="yes"
            className="mt-1 h-4 w-4 shrink-0 accent-[#f64a00]"
          />
          <span>
            I agree to the below statements: I hereby declare that all the information and
            documents submitted by me are true and correct. I understand that the IFA reserves the
            right to reject my application if any information is found to be false. I also agree to
            abide by the rules, regulations and code of conduct of the Indian Football Authority.
          </span>
        </label>
      </div>

      {status === "error" && (
        <p className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="rounded-sm bg-[#f64a00] px-10 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#161C2D] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Submitting Application..." : "Submit Application"}
      </button>
    </form>
  );
}