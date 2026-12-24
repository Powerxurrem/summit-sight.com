"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { services, studioEmail } from "../lib/content";
import { categories } from "../lib/catalogue";

const topics = [
  { id: "custom-product", title: "Custom digital product" },
  ...categories.map(category => ({ id: category.id, title: category.inquiryLabel ?? category.title })),
  { id: "ai-systems", title: "AI systems & Vestaryn" },
  { id: "model-research", title: "Language model research" },
  { id: "interactive-development", title: "Interactive development" },
  ...services,
  { id: "guidance", title: "I’d like guidance" },
];

type Draft = {
  name: string;
  business: string;
  email: string;
  service: string;
  product: string;
  formats: string;
  timeframe: string;
  brief: string;
};

function readDraft(form: HTMLFormElement): Draft | null {
  if (!form.reportValidity()) return null;
  const data = new FormData(form);
  const fieldValue = (key: string) => String(data.get(key) ?? "").trim();
  const draft: Draft = {
    name: fieldValue("name"),
    business: fieldValue("business"),
    email: fieldValue("email"),
    service: fieldValue("service"),
    product: fieldValue("product"),
    formats: fieldValue("formats"),
    timeframe: fieldValue("timeframe"),
    brief: fieldValue("brief"),
  };
  for (const key of ["name", "email", "service", "brief"] as const) {
    if (draft[key]) continue;
    const field = form.elements.namedItem(key);
    if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement) {
      field.setCustomValidity("Please complete this field.");
      field.reportValidity();
    }
    return null;
  }
  return draft;
}

function draftText(draft: Draft) {
  const subject = topics.find(item => item.id === draft.service)?.title ?? "I’d like guidance";
  return [
    "Hello Summit Sight,",
    "",
    "I'd like to inquire about a project or product.",
    "",
    `Name: ${draft.name}`,
    ...(draft.business ? [`Business: ${draft.business}`] : []),
    `Email: ${draft.email}`,
    `Area of interest: ${subject}`,
    ...(draft.product ? [`Product or collection: ${draft.product}`] : []),
    ...(draft.formats ? [`Preferred formats / platform: ${draft.formats}`] : []),
    ...(draft.timeframe ? [`Desired timeframe: ${draft.timeframe}`] : []),
    "",
    "Project brief",
    draft.brief,
  ].join("\n");
}

function downloadDraft(draft: Draft) {
  const url = URL.createObjectURL(new Blob([draftText(draft)], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "summit-sight-project-inquiry.txt";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const requested = query.get("service");
    const serviceField = formRef.current?.elements.namedItem("service");
    if (requested && topics.some(item => item.id === requested) && serviceField instanceof HTMLSelectElement) {
      serviceField.value = requested;
    }
    const productField = formRef.current?.elements.namedItem("product");
    if (productField instanceof HTMLInputElement) {
      productField.value = (query.get("product") ?? "").slice(0, 180);
    }
  }, []);

  function handleInput(event: FormEvent<HTMLFormElement>) {
    const field = event.target;
    if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement) {
      field.setCustomValidity("");
    }
    setDraft(null);
    setStatus("");
  }

  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = readDraft(event.currentTarget);
    if (!result) return;
    setDraft(result);
    setStatus("Your draft is ready. Open your email app to review and send it, or copy or download the brief below. Nothing has been sent.");
  }

  async function copyInquiry() {
    if (!formRef.current) return;
    const result = readDraft(formRef.current);
    if (!result) return;
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Unavailable");
      await navigator.clipboard.writeText(draftText(result));
      setStatus(`Brief copied. Paste it into an email, review it, and send it to ${studioEmail}.`);
    } catch {
      downloadDraft(result);
      setStatus("Copying is unavailable. Your brief has been downloaded as a text file instead.");
    }
  }

  function downloadInquiry() {
    if (!formRef.current) return;
    const result = readDraft(formRef.current);
    if (!result) return;
    downloadDraft(result);
    setStatus(`Brief downloaded. Attach it or paste it into an email to ${studioEmail}.`);
  }

  const subject = draft ? `Project inquiry — ${draft.business || draft.name}` : "";
  const fullMailto = draft ? `mailto:${studioEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(draftText(draft))}` : "";
  const isLong = fullMailto.length > 1800;
  const mailto = draft && isLong ? `mailto:${studioEmail}?subject=${encodeURIComponent(subject)}` : fullMailto;

  return (
    <form className="contact-form" ref={formRef} onSubmit={prepareEmail} onInput={handleInput}>
      <div className="contact-field-row">
        <div className="contact-field"><label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" autoComplete="name" placeholder="Full name" maxLength={120} required /></div>
        <div className="contact-field"><label htmlFor="contact-business">Business or brand (optional)</label><input id="contact-business" name="business" autoComplete="organization" placeholder="Business name" maxLength={160} /></div>
      </div>
      <div className="contact-field"><label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} required /></div>
      <div className="contact-field"><label htmlFor="contact-service">Area of interest</label><select id="contact-service" name="service" required defaultValue=""><option value="" disabled>Select an area</option>{topics.map(item => <option value={item.id} key={item.id}>{item.title}</option>)}</select></div>
      <div className="contact-field"><label htmlFor="contact-product">Relevant product or collection (optional)</label><input id="contact-product" name="product" placeholder="Existing collection, if applicable" maxLength={180} /></div>
      <div className="contact-field-row">
        <div className="contact-field"><label htmlFor="contact-formats">Preferred formats or platform (optional)</label><input id="contact-formats" name="formats" placeholder="e.g. Blender, web, video" maxLength={180} /></div>
        <div className="contact-field"><label htmlFor="contact-timeframe">Desired timeframe (optional)</label><input id="contact-timeframe" name="timeframe" placeholder="e.g. flexible, next month" maxLength={120} /></div>
      </div>
      <div className="contact-field"><label htmlFor="contact-brief">Tell us about your project</label><textarea id="contact-brief" name="brief" rows={5} placeholder="What are you building? Describe the intended result, requirements and any constraints." aria-describedby="contact-privacy" maxLength={5000} required /></div>
      <p className="contact-privacy" id="contact-privacy">Your brief stays in this page until you choose to open your email app, copy or download it. The studio receives it only when you send an email. No inquiry is stored on this site.</p>
      <button className="contact-submit" type="submit">Prepare email <span aria-hidden="true">↗</span></button>
      {draft && <div className="contact-draft"><h3>Your draft is ready.</h3><p>{isLong ? "Your brief is too long for a reliable email link. Copy or download it, then paste or attach it in your email app." : "Your email app will open with the brief filled in. Please review it there and press send."}</p><a className="text-link" href={mailto}>Open email app <span aria-hidden="true">↗</span></a><details><summary>Review your brief</summary><pre>{draftText(draft)}</pre></details></div>}
      <div className="contact-alternative-actions"><button type="button" onClick={copyInquiry}>Copy inquiry</button><button type="button" onClick={downloadInquiry}>Download as text</button></div>
      <p className="contact-status" role="status" aria-live="polite">{status}</p>
    </form>
  );
}
