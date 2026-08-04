import { NextResponse } from "next/server";
import { site } from "@/content/site";

/**
 * Receives enquiries from the contact form and emails them to Kanaka.
 *
 * Delivery uses Resend (https://resend.com) over plain HTTP — no SDK needed.
 * To turn email delivery on, set these environment variables on the host
 * (Vercel / Netlify / Cloudflare → project settings → environment variables):
 *
 *   RESEND_API_KEY   — from the Resend dashboard
 *   INQUIRY_TO       — where enquiries should land (defaults to site.contact.email)
 *   INQUIRY_FROM     — a verified sender, e.g. "Kanaka Drapes <hello@kanakadrapes.com>"
 *
 * Until those are set, this route replies 501 and the form falls back to
 * opening a pre-filled email in the visitor's own mail client, so no enquiry
 * is ever silently lost.
 */

type Inquiry = {
  name?: string;
  email?: string;
  phone?: string;
  eventDate?: string;
  service?: string;
  people?: string;
  location?: string;
  message?: string;
  company?: string; // honeypot
};

const MAX_LENGTH = 5000;

export async function POST(request: Request) {
  let data: Inquiry;

  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot filled in means a bot. Accept silently so it doesn't retry.
  if (data.company) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(data.name);
  const email = clean(data.email);
  const eventDate = clean(data.eventDate);

  if (!name || !email || !eventDate) {
    return NextResponse.json(
      { error: "Please fill in your name, email, and event date." },
      { status: 400 },
    );
  }

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json(
      { error: "That email address doesn't look right." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  // Kanaka publishes no email address, so the destination must come from the
  // environment. It is never exposed to the browser.
  const to = process.env.INQUIRY_TO;
  const from = process.env.INQUIRY_FROM;

  if (!apiKey || !from || !to) {
    // Not configured yet — tell the client to fall back to mailto.
    return NextResponse.json({ fallback: true }, { status: 501 });
  }

  const rows: Array<[string, string]> = [
    ["Name", name],
    ["Email", email],
    ["Phone", clean(data.phone) || "—"],
    ["Event date", eventDate],
    ["Service", clean(data.service) || "—"],
    ["People", clean(data.people) || "—"],
    ["Location", clean(data.location) || "—"],
  ];

  const text = [
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    clean(data.message) || "(no message)",
  ].join("\n");

  const html = `
    <h2 style="font-family:Georgia,serif;color:#7a0c1b">New draping enquiry</h2>
    <table style="font-family:system-ui,sans-serif;font-size:14px;border-collapse:collapse">
      ${rows
        .map(
          ([label, value]) =>
            `<tr><td style="padding:4px 16px 4px 0;color:#7c5c60">${label}</td><td style="padding:4px 0"><strong>${escapeHtml(value)}</strong></td></tr>`,
        )
        .join("")}
    </table>
    <p style="font-family:system-ui,sans-serif;font-size:14px;white-space:pre-wrap;margin-top:20px">${escapeHtml(
      clean(data.message) || "(no message)",
    )}</p>
  `;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Draping enquiry — ${name} — ${eventDate}`,
        text,
        html,
      }),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      console.error("Resend rejected the enquiry:", response.status, detail);
      return NextResponse.json({ fallback: true }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Failed to send enquiry:", err);
    return NextResponse.json({ fallback: true }, { status: 502 });
  }
}

function clean(value: string | undefined) {
  return (value ?? "").toString().trim().slice(0, MAX_LENGTH);
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
