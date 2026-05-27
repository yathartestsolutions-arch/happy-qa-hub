import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { Mail, MapPin, Send, Loader2 } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { submitLead } from "@/lib/lead.functions";
import { executeRecaptcha, isRecaptchaEnabled } from "@/lib/recaptcha";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Yathar Test" },
      { name: "description", content: "Book a free QA audit or scoping call with the Yathar Test team." },
      { property: "og:title", content: "Contact — Yathar Test" },
      { property: "og:description", content: "Book a free QA audit with the Yathar Test team." },
    ],
  }),
  component: ContactPage,
});

type Status = "idle" | "sending" | "sent" | "error";

function ContactPage() {
  const send = useServerFn(submitLead);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError(null);
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      company: String(fd.get("company") || ""),
      phone: String(fd.get("phone") || ""),
      services: String(fd.get("services") || ""),
      budget: String(fd.get("budget") || ""),
      timeline: String(fd.get("timeline") || ""),
      message: String(fd.get("message") || ""),
    };
    try {
      const recaptchaToken = (await executeRecaptcha("contact_submit")) ?? undefined;
      await send({ data: { ...payload, recaptchaToken } });
      setStatus("sent");
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 mx-auto max-w-7xl px-6 pt-20 pb-20 grid lg:grid-cols-[1fr_1.2fr] gap-12">
        <div>
          <p className="text-sm font-medium text-primary uppercase tracking-wider">Contact</p>
          <h1 className="mt-3 font-display text-5xl md:text-6xl font-semibold tracking-tight">Let's talk quality.</h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-md">
            Tell us about your product. We'll reply within one working day with next steps.
          </p>
          <div className="mt-10 space-y-4 text-sm">
            <div className="flex items-center gap-3 text-muted-foreground"><Mail className="h-4 w-4 text-primary" /><span>yathartestsolutions@gmail.com</span></div>
            <div className="flex items-center gap-3 text-muted-foreground"><MapPin className="h-4 w-4 text-primary" /><span>Remote-first · EU &amp; US time zones</span></div>
          </div>
        </div>
        <form onSubmit={onSubmit} className="p-8 rounded-3xl border border-border bg-card space-y-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Name" name="name" required />
            <Field label="Work email" name="email" type="email" required />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Company" name="company" />
            <Field label="Phone (optional)" name="phone" />
          </div>
          <div>
            <label htmlFor="services" className="text-sm font-medium">Services of interest</label>
            <input
              id="services"
              name="services"
              placeholder="e.g. Automation, API Testing, Performance"
              className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary transition-colors"
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="budget" className="text-sm font-medium">Budget range</label>
              <select id="budget" name="budget" className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary transition-colors">
                <option value="">Select…</option>
                <option>Under $5k</option>
                <option>$5k – $15k</option>
                <option>$15k – $50k</option>
                <option>$50k+</option>
                <option>Not sure yet</option>
              </select>
            </div>
            <div>
              <label htmlFor="timeline" className="text-sm font-medium">Timeline</label>
              <select id="timeline" name="timeline" className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary transition-colors">
                <option value="">Select…</option>
                <option>ASAP</option>
                <option>Within 1 month</option>
                <option>1 – 3 months</option>
                <option>Exploring</option>
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="message" className="text-sm font-medium">Project details</label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary transition-colors resize-none"
              placeholder="Tell us about your product, team size, current QA setup, and what you're trying to achieve..."
            />
          </div>
          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex h-12 items-center gap-2 px-6 rounded-full bg-foreground text-background font-medium hover:opacity-90 transition-opacity disabled:opacity-60"
          >
            {status === "sending" ? <>Sending <Loader2 className="h-4 w-4 animate-spin" /></>
              : status === "sent" ? "Thanks — we'll be in touch"
              : <>Send message <Send className="h-4 w-4" /></>}
          </button>
          {status === "error" && (
            <p className="text-sm text-red-600">{error ?? "Failed to send. Please try again."}</p>
          )}
          {isRecaptchaEnabled() && (
            <p className="text-xs text-muted-foreground">
              Protected by reCAPTCHA — Google's{" "}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="underline hover:text-foreground">Privacy Policy</a>{" "}
              and{" "}
              <a href="https://policies.google.com/terms" target="_blank" rel="noreferrer" className="underline hover:text-foreground">Terms</a> apply.
            </p>
          )}
        </form>
      </main>
      <Footer />
    </div>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium">{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary transition-colors"
      />
    </div>
  );
}
