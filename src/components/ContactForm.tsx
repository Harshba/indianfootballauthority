"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const searchParams = useSearchParams();
  const prefillSubject = searchParams.get("subject") ?? "";

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      subject: String(formData.get("subject") ?? ""),
      message: String(formData.get("message") ?? ""),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        throw new Error(data.error ?? "Something went wrong. Please try again.");
      }

      form.reset();
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="ifa-label">
            Your Name <span className="required">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            maxLength={120}
            placeholder="Full name"
            className="ifa-input"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="ifa-label">
            Email Address <span className="required">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={160}
            placeholder="you@example.com"
            className="ifa-input"
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="ifa-label">
            Phone Number
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            maxLength={30}
            placeholder="+91 ..."
            className="ifa-input"
          />
        </div>
        <div>
          <label htmlFor="contact-subject" className="ifa-label">
            Subject
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            maxLength={200}
            defaultValue={prefillSubject}
            placeholder="How can we help?"
            className="ifa-input"
          />
        </div>
      </div>
      <div>
        <label htmlFor="contact-message" className="ifa-label">
          Message <span className="required">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          maxLength={3000}
          placeholder="Write your message here..."
          className="ifa-input resize-y"
        />
      </div>

      {status === "success" && (
        <p className="rounded-sm border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-800">
          Thank you! Your message has been received. The IFA team will get back to you shortly.
        </p>
      )}
      {status === "error" && (
        <p className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="rounded-sm bg-[#f64a00] px-9 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#161C2D] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}