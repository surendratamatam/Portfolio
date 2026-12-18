"use client";
import { useState } from "react";
import { Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { portfolio as p } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "@/lib/icons";
import { contactSchema } from "@/lib/contactSchema";
import Section from "./Section";

type Errors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

export default function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      const errs: Errors = {};
      for (const i of parsed.error.issues) errs[i.path[0] as keyof Errors] ??= i.message;
      setErrors(errs);
      return;
    }
    setErrors({}); setStatus("sending"); setFeedback("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? "Something went wrong. Please try again or email me directly.");
      setStatus("sent"); setFeedback("Message sent. I'll reply by email."); form.reset();
    } catch (err) {
      setStatus("error"); setFeedback(err instanceof Error ? err.message : "Message could not be sent.");
    }
  }

  const field = (name: keyof Errors, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium">{label}</label>
      <input id={name} name={name} className="input" aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-err` : undefined} {...props} />
      {errors[name] && <p id={`${name}-err`} className="mt-1 text-sm text-red-400">{errors[name]}</p>}
    </div>
  );

  const info = [
    { icon: <Mail size={18} />, label: p.person.email, href: `mailto:${p.person.email}` },
    { icon: <Phone size={18} />, label: p.person.phone, href: `tel:${p.person.phone.replace(/\s/g, "")}` },
    { icon: <LinkedinIcon width={18} height={18} />, label: "LinkedIn", href: p.person.linkedin },
    { icon: <GithubIcon width={18} height={18} />, label: "GitHub", href: p.person.github },
    { icon: <MapPin size={18} />, label: p.person.location },
  ];

  return (
    <Section id="contact" title={p.contact.heading} intro={p.contact.text}>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <ul className="space-y-3">
          {info.map((i) => (
            <li key={i.label}>
              {i.href ? (
                <a href={i.href} target={i.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="card flex items-center gap-4 px-5 py-4 text-sm"><span className="text-cyan">{i.icon}</span>{i.label}</a>
              ) : (
                <div className="card flex items-center gap-4 px-5 py-4 text-sm"><span className="text-cyan">{i.icon}</span>{i.label}</div>
              )}
            </li>
          ))}
        </ul>
        <form onSubmit={onSubmit} noValidate className="card space-y-4 p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            {field("name", "Name", { autoComplete: "name", required: true })}
            {field("email", "Email", { type: "email", autoComplete: "email", required: true })}
          </div>
          {field("subject", "Subject", { required: true })}
          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm font-medium">Message</label>
            <textarea id="message" name="message" rows={5} required className="input resize-y" aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} />
            {errors.message && <p id="message-err" className="mt-1 text-sm text-red-400">{errors.message}</p>}
          </div>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <button type="submit" disabled={status === "sending"} className="btn btn-primary disabled:opacity-60">
            {status === "sending" ? <><Loader2 size={16} className="animate-spin" />Sending</> : <><Send size={16} />Send message</>}
          </button>
          <p role="status" aria-live="polite" className={`text-sm ${status === "error" ? "text-red-400" : "text-cyan"}`}>{feedback}</p>
        </form>
      </div>
    </Section>
  );
}
