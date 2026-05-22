import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { services } from "@/lib/services";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Yathar Test QA Engineering" },
      { name: "description", content: "From automation to accessibility, explore the full range of QA services Yathar Test delivers for product teams." },
      { property: "og:title", content: "Services — Yathar Test QA Engineering" },
      { property: "og:description", content: "Automation, manual, API, performance, security and AI-powered testing." },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="mx-auto max-w-7xl px-6 pt-20 pb-12">
          <p className="text-sm font-medium text-primary uppercase tracking-wider">Services</p>
          <h1 className="mt-3 font-display text-5xl md:text-6xl font-semibold tracking-tight max-w-3xl">
            Everything a modern product team needs to ship with confidence.
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-2xl">
            Engage us for a single workstream or as your end-to-end quality engineering partner.
          </p>
        </section>
        <section className="mx-auto max-w-7xl px-6 pb-24 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s) => (
            <div key={s.title} className="p-6 rounded-2xl border border-border bg-card hover:border-primary/40 transition-colors">
              <div className="h-10 w-10 rounded-xl bg-primary-soft text-primary grid place-items-center">
                <s.icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-display text-lg font-semibold">{s.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.description}</p>
            </div>
          ))}
        </section>
        <section className="mx-auto max-w-7xl px-6 pb-24">
          <div className="rounded-3xl border border-border p-10 bg-surface flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-semibold">Not sure where to start?</h2>
              <p className="text-muted-foreground mt-2">Book a 30-minute scoping call. We'll recommend the right entry point.</p>
            </div>
            <Link to="/contact" className="inline-flex h-12 items-center gap-2 px-6 rounded-full bg-foreground text-background font-medium">
              Get in touch <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
