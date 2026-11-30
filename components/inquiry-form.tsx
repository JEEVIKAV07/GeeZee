"use client";

import { useState, type FormEvent } from "react";
import type { InquiryKind } from "@/lib/pages";

interface InquiryFormProps {
  kind: InquiryKind;
  title: string;
}

const inquiryNames: Record<InquiryKind, string> = {
  contact: "Contact inquiry",
  consultation: "Consultation request",
  quote: "Quote request",
  project: "Project inquiry",
  "technical-discovery": "Technical discovery request",
  "team-extension": "Team extension inquiry",
  partnership: "Partnership inquiry",
  career: "General career interest"
};

export function InquiryForm({ kind, title }: InquiryFormProps) {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    setStatus("sending");
    setMessage("");

    const metadata: Record<string, string> = {};
    for (const key of ["company", "phone", "service", "budget", "timeline", "portfolio"]) {
      const value = values.get(key);
      if (typeof value === "string" && value.trim()) metadata[key] = value.trim();
    }

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: kind,
          name: values.get("name"),
          email: values.get("email"),
          message: values.get("message"),
          metadata
        })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "The inquiry could not be saved.");
      form.reset();
      setMessage(result.message);
      setStatus("success");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "The request could not be completed.");
      setStatus("error");
    }
  }

  const careerForm = kind === "career";
  const projectForm = ["quote", "project", "technical-discovery", "team-extension"].includes(kind);

  return (
    <form className="inquiry-form" onSubmit={submit}>
      <div className="form-heading">
        <span className="eyebrow">{inquiryNames[kind]}</span>
        <h2>{title}</h2>
        <p>Share only the information needed for a first conversation.</p>
      </div>
      {message && <p className={`form-message ${status}`} role="status">{message}</p>}
      <div className="form-grid">
        <label>
          <span>Your name</span>
          <input name="name" autoComplete="name" maxLength={120} required />
        </label>
        <label>
          <span>Email address</span>
          <input name="email" type="email" autoComplete="email" maxLength={254} required />
        </label>
        <label>
          <span>Mobile number {kind === "contact" ? "" : <small>(optional)</small>}</span>
          <input name="phone" type="tel" autoComplete="tel" maxLength={40} required={kind === "contact"} />
        </label>
        {!careerForm && (
          <label>
            <span>Organization <small>(optional)</small></span>
            <input name="company" autoComplete="organization" maxLength={120} />
          </label>
        )}
        {projectForm && (
          <>
            <label>
              <span>Area of interest</span>
              <select name="service" defaultValue="">
                <option value="">Choose an area</option>
                <option>Web and full-stack development</option>
                <option>Mobile application</option>
                <option>Product design</option>
                <option>Quality engineering</option>
                <option>Data and cloud</option>
                <option>Other or unsure</option>
              </select>
            </label>
            <label>
              <span>Expected timeline <small>(optional)</small></span>
              <input name="timeline" maxLength={100} placeholder="For example: exploring this quarter" />
            </label>
            <label>
              <span>Budget range <small>(optional)</small></span>
              <input name="budget" maxLength={100} placeholder="Share a range if known" />
            </label>
          </>
        )}
        {careerForm && (
          <label className="form-wide">
            <span>Portfolio or professional profile <small>(optional)</small></span>
            <input name="portfolio" type="url" maxLength={500} placeholder="https://" />
          </label>
        )}
        <label className="form-wide">
          <span>{careerForm ? "Introduction" : "How can we help?"}</span>
          <textarea name="message" rows={5} minLength={10} maxLength={5000} required />
        </label>
      </div>
      <div className="form-submit-row">
        <button className="button button-primary" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Submitting…" : "Submit inquiry"} <span aria-hidden="true">↗</span>
        </button>
        <small>Submissions are stored in the configured PostgreSQL database for follow-up.</small>
      </div>
    </form>
  );
}
