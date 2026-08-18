"use client";

import { useState, FormEvent } from "react";
import { track } from "@/lib/analytics";

const panelOptions = ["Not sure", "Up to 6", "7–10", "11–14", "14+"];
const yesNo = ["Not sure", "Yes", "No"];
const contactMethods = ["Phone", "Email", "Either"];

export function LeadForm({
  heading = "Get my free solar check",
  source = "website",
}: {
  heading?: string;
  source?: string;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    data.set("source", source);
    setStatus("sending");
    setMessage("");

    try {
      const response = await fetch("/api/leads/", {
        method: "POST",
        body: data,
      });
      const json = (await response.json()) as { ok: boolean; error?: string };
      if (!response.ok || !json.ok) {
        throw new Error(json.error || "Could not send your request.");
      }
      setStatus("ok");
      setMessage("Thank you. We have received your request and will be in touch.");
      track("form_submit", { source });
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please call us.");
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} id="lead-form" noValidate>
      <h2>{heading}</h2>
      <p className="muted">No obligation. Tell us a little about your solar array and we will come back to you.</p>
      <input className="hp" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="form-row">
        <label>
          Name
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          Phone
          <input name="phone" type="tel" required autoComplete="tel" />
        </label>
      </div>
      <div className="form-row">
        <label>
          Email
          <input name="email" type="email" required autoComplete="email" />
        </label>
        <label>
          Postcode
          <input name="postcode" required autoComplete="postal-code" />
        </label>
      </div>
      <div className="form-row">
        <label>
          Number of solar panels
          <select name="panels" defaultValue="Not sure">
            {panelOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label>
          Preferred contact method
          <select name="contactMethod" defaultValue="Either">
            {contactMethods.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="form-row">
        <label>
          Is bird protection already fitted?
          <select name="protectionFitted" defaultValue="Not sure">
            {yesNo.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label>
          Have you noticed birds or nesting?
          <select name="noticedBirds" defaultValue="Not sure">
            {yesNo.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      </div>
      <label>
        Optional photo of your solar panels
        <input name="photo" type="file" accept="image/*" />
      </label>
      <label>
        Anything else we should know?
        <textarea name="notes" rows={4} />
      </label>
      <button className="btn btn-gold" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Get my free solar check"}
      </button>
      {status === "ok" ? <p className="form-status">{message}</p> : null}
      {status === "error" ? <p className="form-status error">{message}</p> : null}
      <p className="muted" style={{ fontSize: "0.9rem" }}>
        We’ll only use your details to respond to this enquiry. See our privacy notice for how we handle personal data.
      </p>
    </form>
  );
}
