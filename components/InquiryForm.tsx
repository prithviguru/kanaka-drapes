"use client";

import { useState } from "react";
import { Button } from "./Button";
import { site } from "@/content/site";

type Status = "idle" | "sending" | "sent" | "error";

const services = site.services.map((s) => s.name);

const fieldClass =
  "mt-2 w-full rounded-md border border-maroon/20 bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-gold focus:outline-none";

const labelClass = "block text-sm font-medium text-maroon";

export function InquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    setStatus("sending");
    setError(null);

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus("sent");
        form.reset();
        return;
      }

      // Email delivery is not configured yet (or the provider failed).
      // Rather than losing the enquiry, hand it to the visitor's mail client
      // with everything already filled in.
      const body = await response.json().catch(() => ({}));
      if (response.status === 501 || body?.fallback) {
        window.location.href = buildMailto(data);
        setStatus("sent");
        return;
      }

      throw new Error(body?.error ?? "Something went wrong.");
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please email us directly.",
      );
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-card border border-gold/40 bg-gold/5 p-8 text-center">
        <p className="font-display text-2xl text-maroon">Thank you</p>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted">
          Your enquiry is on its way. You&rsquo;ll usually hear back within a day
          or two with availability and pricing.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm text-maroon underline underline-offset-4"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Honeypot: hidden from humans, catches naive spam bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Your name <Required />
          </label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email <Required />
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={fieldClass}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="eventDate" className={labelClass}>
            Event date <Required />
          </label>
          <input
            id="eventDate"
            name="eventDate"
            type="date"
            required
            className={fieldClass}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="service" className={labelClass}>
            What do you need? <Required />
          </label>
          <select
            id="service"
            name="service"
            required
            defaultValue=""
            className={fieldClass}
          >
            <option value="" disabled>
              Select a service
            </option>
            {services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </div>
        <div>
          <label htmlFor="people" className={labelClass}>
            How many people need draping?
          </label>
          <input
            id="people"
            name="people"
            type="number"
            min={1}
            placeholder="e.g. 4"
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="location" className={labelClass}>
          Venue or city
        </label>
        <input
          id="location"
          name="location"
          placeholder="e.g. Fremont, or the hotel name"
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Anything else?
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Drape style you have in mind, getting-ready time, or anything else that helps."
          className={fieldClass}
        />
      </div>

      {status === "error" && error && (
        <p role="alert" className="text-sm text-rose">
          {error} You can also email{" "}
          <a
            href={`mailto:${site.contact.email}`}
            className="underline underline-offset-2"
          >
            {site.contact.email}
          </a>
          .
        </p>
      )}

      <div className="pt-2">
        <Button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send enquiry"}
        </Button>
        <p className="mt-4 text-xs leading-relaxed text-muted">
          Your details are only used to reply to this enquiry.
        </p>
      </div>
    </form>
  );
}

function Required() {
  return (
    <span aria-hidden="true" className="text-gold">
      *
    </span>
  );
}

function buildMailto(data: Record<string, string>) {
  const lines = [
    `Name: ${data.name ?? ""}`,
    `Email: ${data.email ?? ""}`,
    `Phone: ${data.phone || "—"}`,
    `Event date: ${data.eventDate ?? ""}`,
    `Service: ${data.service ?? ""}`,
    `People: ${data.people || "—"}`,
    `Location: ${data.location || "—"}`,
    "",
    data.message || "",
  ].join("\n");

  return `mailto:${site.contact.email}?subject=${encodeURIComponent(
    `Draping enquiry — ${data.eventDate ?? ""}`,
  )}&body=${encodeURIComponent(lines)}`;
}
