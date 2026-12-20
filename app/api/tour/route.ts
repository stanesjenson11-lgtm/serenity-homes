import { NextResponse } from "next/server";
import { Resend } from "resend";
import { site } from "@/lib/site";
import { tourSchema, usPhone, type Tour } from "@/lib/tour";

/** Far above any honest request; the longest field is capped at 2,000 characters. */
const MAX_BODY = 12_000;

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function leadEmail(t: Tour, phone: string) {
  const rows: [string, string][] = [
    ["Name", t.name],
    ["Phone", phone],
    ["Email", t.email || "(not given)"],
    ["Care is for", t.careFor],
    ["Home", t.home],
    ["Type of care", t.careType],
    ["Preferred tour date", t.date || "(no preference)"],
    ["Message", t.message || "(none)"],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<div style="font-family:Verdana,sans-serif;font-size:16px;line-height:1.5;color:#162a45">
<h1 style="font-family:Georgia,serif;font-weight:400;font-size:26px;margin:0 0 16px">New tour request</h1>
<table cellpadding="8" style="border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="vertical-align:top;color:#4a5a70;white-space:nowrap">${esc(k)}</td><td style="white-space:pre-wrap"><strong>${esc(v)}</strong></td></tr>`,
    )
    .join("")}</table>
<p style="margin-top:20px"><a href="tel:${esc(phone.replace(/\D/g, ""))}">Call ${esc(t.name)} back</a></p></div>`;
  return { subject: `Tour request: ${t.name} (${t.careFor.toLowerCase()})`, text, html };
}

function ackEmail(t: Tour) {
  const text = `Dear ${t.name},

Thank you for reaching out to Serenity Homes. We have your request for a tour and will call you soon to arrange a time.

If you need us sooner, we are available 24 hours a day, 7 days a week:
${site.mobile.label}: ${site.mobile.display}
${site.office.label}: ${site.office.display}

${site.motto}.
Serenity Homes`;
  const html = `<div style="font-family:Verdana,sans-serif;font-size:16px;line-height:1.6;color:#162a45;max-width:560px">${text
    .split("\n\n")
    .map((p) => `<p>${esc(p).replace(/\n/g, "<br>")}</p>`)
    .join("")}</div>`;
  return { subject: "We received your tour request", text, html };
}

function parseBody(raw: string, type: string): unknown {
  if (type.includes("application/x-www-form-urlencoded")) return Object.fromEntries(new URLSearchParams(raw));
  return JSON.parse(raw);
}

export async function POST(req: Request) {
  // Without JavaScript the form posts natively; answer that with a redirect, not JSON.
  const native = (req.headers.get("content-type") ?? "").includes("application/x-www-form-urlencoded");
  const fail = (status: number, error: string, issues?: { path: string; message: string }[]) =>
    native
      ? new NextResponse(`${error} Please go back and try again, or call ${site.mobile.display}.`, {
          status,
          headers: { "content-type": "text/plain; charset=utf-8" },
        })
      : NextResponse.json({ error, issues }, { status });

  // The form only ever posts to its own origin.
  const origin = req.headers.get("origin");
  if (origin && origin !== new URL(req.url).origin) return fail(403, "Forbidden.");

  if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY) return fail(413, "Request too large.");
  const raw = await req.text();
  if (raw.length > MAX_BODY) return fail(413, "Request too large.");

  let body: unknown;
  try {
    body = parseBody(raw, req.headers.get("content-type") ?? "");
  } catch {
    return fail(400, "Malformed request.");
  }

  const parsed = tourSchema.safeParse(body);
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => ({ path: String(i.path[0] ?? ""), message: i.message }));
    return fail(422, "Some details need a look.", issues);
  }
  const tour = parsed.data;
  const done = () =>
    native ? NextResponse.redirect(new URL("/contact/thank-you", req.url), 303) : NextResponse.json({ ok: true });

  // Honeypot tripped: accept quietly so the bot learns nothing.
  if (tour.website) return done();

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    // Name only, never a value: this is what to add in the host's environment variables.
    console.error("[tour] Not configured, missing: RESEND_API_KEY");
    return fail(500, "The form is not set up to send yet.");
  }
  const to = (process.env.LEAD_TO_EMAIL || site.email)
    .split(",")
    .map((e) => e.trim())
    .filter(Boolean);
  const from = process.env.LEAD_FROM_EMAIL || "Serenity Homes <onboarding@resend.dev>";
  const phone = usPhone(tour.phone)!;
  const resend = new Resend(key);

  try {
    const lead = leadEmail(tour, phone);
    const { data, error } = await resend.emails.send({
      from,
      to,
      replyTo: tour.email || undefined,
      subject: lead.subject,
      text: lead.text,
      html: lead.html,
    });
    if (error) throw new Error(error.message);
    console.log(`[tour] accepted ${data?.id}`);
  } catch (err) {
    console.error("[tour] send failed", err);
    return fail(502, "That did not send.");
  }

  // The confirmation is a courtesy; the request already went through. Failures are only logged.
  if (tour.email) {
    try {
      const ack = ackEmail(tour);
      await resend.emails.send({ from, to: [tour.email], replyTo: to[0], ...ack });
    } catch (err) {
      console.error("[tour] confirmation failed", err);
    }
  }

  return done();
}
