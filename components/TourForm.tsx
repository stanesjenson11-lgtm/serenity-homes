"use client";

import { useRef, useState } from "react";
import { site } from "@/lib/site";
import { careFor, careTypes, homeChoices } from "@/lib/tour";
import { Arrow, CtaFrame } from "./ui";

type Status = "idle" | "sending" | "sent" | "error";
type Errors = Partial<Record<string, string>>;

const FAILED: Record<number, string> = {
  413: "That message is too long to send. Please shorten it.",
  500: `Our form is not taking requests right now. Please call ${site.mobile.display} instead.`,
};
const NETWORK = `That did not send. Check your connection and try again, or call us at ${site.mobile.display}.`;

function Field({
  name,
  label,
  optional,
  error,
  wide,
  children,
}: {
  name: string;
  label: string;
  optional?: boolean;
  error?: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={`field${wide ? " field-wide" : ""}`}>
      <label htmlFor={`tour-${name}`}>
        {label}
        {optional && <span className="opt"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p className="field-error" id={`tour-${name}-err`}>
          {error}
        </p>
      )}
    </div>
  );
}

/** The tour request. Sends to /api/tour, which emails the family's details to Serenity Homes. */
export function TourForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const today = new Date().toISOString().slice(0, 10);

  const aria = (field: string) => ({
    id: `tour-${field}`,
    name: field,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `tour-${field}-err` : undefined,
  });

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("sending");
    setErrors({});
    setMessage("");
    try {
      const res = await fetch("/api/tour", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setName(String(data.name ?? "").split(" ")[0]);
        setStatus("sent");
        return;
      }
      const body = (await res.json().catch(() => ({}))) as { issues?: { path: string; message: string }[] };
      if (res.status === 422 && body.issues?.length) {
        const next: Errors = {};
        for (const i of body.issues) next[i.path] ??= i.message;
        setErrors(next);
        setMessage("Some details need a look before this can send.");
        form.current?.querySelector<HTMLElement>(`[name="${body.issues[0].path}"]`)?.focus();
      } else {
        setMessage(FAILED[res.status] ?? NETWORK);
      }
      setStatus("error");
    } catch {
      setMessage(NETWORK);
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="form-done" role="status">
        <p className="display form-done-head">
          Thank you{name ? `, ${name}` : ""}
          <span className="accent">.</span>
        </p>
        <p className="lead">We have your tour request and will call you soon to find a time that works for your family.</p>
        <p className="card-note">
          Need us sooner? Call <a href={`tel:${site.mobile.tel}`}>{site.mobile.display}</a>, any hour.
        </p>
        <button className="text-link" type="button" onClick={() => setStatus("idle")}>
          Send another request
          <Arrow />
        </button>
      </div>
    );
  }

  return (
    <form ref={form} className="card-form" action="/api/tour" method="post" onSubmit={submit}>
      <Field name="name" label="Your name" error={errors.name}>
        <input {...aria("name")} autoComplete="name" required minLength={2} maxLength={80} />
      </Field>
      <Field name="phone" label="Phone number" error={errors.phone}>
        <input
          {...aria("phone")}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          maxLength={30}
          pattern="^\s*(\+?1[\s.\-]?)?\(?\d{3}\)?[\s.\-]?\d{3}[\s.\-]?\d{4}\s*$"
          title="A 10-digit US phone number, like 586-994-8418"
        />
      </Field>

      <fieldset
        className="field field-wide"
        aria-invalid={errors.careFor ? true : undefined}
        aria-describedby={errors.careFor ? "tour-careFor-err" : undefined}
      >
        <legend>Who is the care for?</legend>
        <div className="checks">
          {careFor.map((c) => (
            <label key={c} className="check">
              <input type="radio" name="careFor" value={c} required />
              <span>{c}</span>
            </label>
          ))}
        </div>
        {errors.careFor && (
          <p className="field-error" id="tour-careFor-err">
            {errors.careFor}
          </p>
        )}
      </fieldset>

      <Field name="careType" label="Type of care" error={errors.careType}>
        <select {...aria("careType")} defaultValue="Not sure yet">
          {careTypes.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </Field>
      <Field name="home" label="Which home?" error={errors.home}>
        <select {...aria("home")} defaultValue="Not sure yet">
          {homeChoices.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </Field>

      <Field name="email" label="Email" optional error={errors.email}>
        <input {...aria("email")} type="email" autoComplete="email" maxLength={120} />
      </Field>
      <Field name="date" label="Preferred tour date" optional error={errors.date}>
        <input {...aria("date")} type="date" min={today} />
      </Field>

      <Field name="message" label="Anything we should know?" optional wide error={errors.message}>
        <textarea {...aria("message")} rows={4} maxLength={2000} placeholder="For example: mom uses a walker and has early memory loss." />
      </Field>

      <div className="hp" aria-hidden="true">
        <label htmlFor="tour-website">Leave this empty</label>
        <input id="tour-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" && message && (
        <p className="form-error" role="alert">
          {message}
        </p>
      )}

      <div className="card-actions field-wide">
        <button type="submit" className="cta cta-solid" data-cursor="Send" disabled={status === "sending"}>
          <CtaFrame />
          <span className="cta-label">
            {status === "sending" ? "Sending…" : "Request a tour"}
            <Arrow />
          </span>
        </button>
        <a className="text-link" href={`tel:${site.mobile.tel}`}>
          Or call {site.mobile.display}, any hour
          <Arrow />
        </a>
      </div>
    </form>
  );
}
