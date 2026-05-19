import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Qualyx" },
      { name: "description", content: "Book a free QA audit or scoping call with the Qualyx team." },
      { property: "og:title", content: "Contact — Qualyx" },
      { property: "og:description", content: "Book a free QA audit with the Qualyx team." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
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
            <div className="flex items-center gap-3 text-muted-foreground"><Mail className="h-4 w-4 text-primary" /> hello@qualyx.io</div>
            <div className="flex items-center gap-3 text-muted-foreground"><MapPin className="h-4 w-4 text-primary" /> Remote-first · EU & US time zones</div>
          </div>
        </div>
        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="p-8 rounded-3xl border border-border bg-card space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Name" name="name" required />
            <Field label="Work email" name="email" type="email" required />
          </div>
          <Field label="Company" name="company" />
          <div>
            <label className="text-sm font-medium">How can we help?</label>
            <textarea
              required
              rows={5}
              className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary transition-colors resize-none"
              placeholder="Tell us about your product, team size, and current QA setup..."
            />
          </div>
          <button
            type="submit"
            className="inline-flex h-12 items-center gap-2 px-6 rounded-full bg-foreground text-background font-medium hover:opacity-90 transition-opacity"
          >
            {sent ? "Thanks — we'll be in touch" : <>Send message <Send className="h-4 w-4" /></>}
          </button>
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
