"use client";

import { useState } from "react";

type LeadFormProps = {
  formType: "hero" | "consultation" | "contact";
  sourcePage: string;
  title: string;
  description: string;
  compact?: boolean;
};

type FormState = {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  destination: string;
  desiredCourse: string;
  intake: string;
  qualification: string;
  budget: string;
  message: string;
};

const initialState: FormState = {
  fullName: "",
  phone: "",
  email: "",
  city: "",
  destination: "",
  desiredCourse: "",
  intake: "",
  qualification: "",
  budget: "",
  message: "",
};

export function LeadForm({
  formType,
  sourcePage,
  title,
  description,
  compact = false,
}: LeadFormProps) {
  const [values, setValues] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [feedback, setFeedback] = useState("");

  function onChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setFeedback("");

    const url = new URL(window.location.href);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...values,
          formType,
          sourcePage,
          utmSource: url.searchParams.get("utm_source") ?? "",
          utmMedium: url.searchParams.get("utm_medium") ?? "",
          utmCampaign: url.searchParams.get("utm_campaign") ?? "",
        }),
      });

      const result = (await response.json()) as { ok?: boolean; message?: string };

      if (!response.ok || !result.ok) {
        throw new Error(result.message || "Something went wrong");
      }

      setStatus("success");
      setFeedback("Your details have been sent. The GlobalEd team can now follow up.");
      setValues(initialState);
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "We could not submit your details right now. Please try again.",
      );
    }
  }

  return (
    <div className="rounded-[32px] border border-white/60 bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,0.12)] sm:p-8">
      <div className="mb-6">
        <p className="text-2xl font-semibold text-slate-950">{title}</p>
        <p className="mt-2 text-sm leading-7 text-slate-600">{description}</p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <div className={`grid gap-4 ${compact ? "sm:grid-cols-1" : "sm:grid-cols-2"}`}>
          <input
            required
            name="fullName"
            value={values.fullName}
            onChange={onChange}
            placeholder="Full name"
            className="rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[var(--brand-blue)]"
          />
          <input
            required
            name="phone"
            value={values.phone}
            onChange={onChange}
            placeholder="Phone number"
            className="rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[var(--brand-blue)]"
          />
          <input
            required
            type="email"
            name="email"
            value={values.email}
            onChange={onChange}
            placeholder="Email address"
            className="rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[var(--brand-blue)]"
          />
          <input
            name="city"
            value={values.city}
            onChange={onChange}
            placeholder="City"
            className="rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[var(--brand-blue)]"
          />
          <select
            required
            name="destination"
            value={values.destination}
            onChange={onChange}
            className="rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[var(--brand-blue)]"
          >
            <option value="">Preferred destination</option>
            <option>Australia</option>
            <option>Canada</option>
            <option>United Kingdom</option>
            <option>United States</option>
            <option>Ireland</option>
            <option>New Zealand</option>
          </select>
          <input
            required
            name="desiredCourse"
            value={values.desiredCourse}
            onChange={onChange}
            placeholder="Desired course"
            className="rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[var(--brand-blue)]"
          />
          {!compact ? (
            <>
              <select
                name="intake"
                value={values.intake}
                onChange={onChange}
                className="rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[var(--brand-blue)]"
              >
                <option value="">Target intake</option>
                <option>Spring 2027</option>
                <option>Summer 2027</option>
                <option>Fall 2027</option>
                <option>Winter 2028</option>
              </select>
              <input
                name="qualification"
                value={values.qualification}
                onChange={onChange}
                placeholder="Current qualification"
                className="rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[var(--brand-blue)]"
              />
              <input
                name="budget"
                value={values.budget}
                onChange={onChange}
                placeholder="Estimated budget"
                className="rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[var(--brand-blue)]"
              />
              <textarea
                name="message"
                value={values.message}
                onChange={onChange}
                placeholder="Tell us what kind of help you need"
                rows={4}
                className="rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[var(--brand-blue)] sm:col-span-2"
              />
            </>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex w-full items-center justify-center rounded-full bg-[var(--brand-blue)] px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_34px_rgba(30,115,190,0.28)] transition hover:-translate-y-0.5 disabled:opacity-70"
        >
          {status === "submitting" ? "Submitting..." : "Get Started"}
        </button>

        {feedback ? (
          <p
            className={`text-sm leading-7 ${
              status === "success" ? "text-[var(--brand-green)]" : "text-red-600"
            }`}
          >
            {feedback}
          </p>
        ) : null}
      </form>
    </div>
  );
}
