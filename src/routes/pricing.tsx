import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — Yathar Test QA Services" },
      { name: "description", content: "Flexible QA engagements: project-based audits, monthly retainers and embedded teams." },
      { property: "og:title", content: "Pricing — Yathar Test QA Services" },
      { property: "og:description", content: "Audit, retainer or embedded QA — pick the engagement that fits." },
    ],
  }),
  component: PricingPage,
});

const tiers = [
  {
    name: "Audit",
    price: "$900",
    cadence: "one-time",
    desc: "A focused 5-day deep dive into your product's quality posture.",
    features: ["Risk-based test plan", "Tooling assessment", "Written report & roadmap", "Findings walkthrough"],
    cta: "Book an audit",
    highlight: false,
  },
  {
    name: "Retainer",
    price: "$2,400",
    cadence: "per month",
    desc: "A senior QA engineer on call for regression, releases and exploratory testing.",
    features: ["1 dedicated engineer", "Up to 80 hrs / month", "Weekly reporting", "Slack & Linear integration", "Automation maintenance"],
    cta: "Start a retainer",
    highlight: true,
  },
  {
    name: "Embedded Team",
    price: "Custom",
    cadence: "scoped per quarter",
    desc: "A cross-functional QA squad embedded in your engineering org.",
    features: ["2–6 engineers", "QA lead & strategy", "Performance & security testing", "CI/CD pipeline ownership", "Overlapping hours with US & EU"],
    cta: "Talk to sales",
    highlight: false,
  },
];

function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 mx-auto max-w-7xl px-6 pt-20 pb-20">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-primary uppercase tracking-wider">Pricing</p>
          <h1 className="mt-3 font-display text-5xl md:text-6xl font-semibold tracking-tight">Engagements that flex with your roadmap.</h1>
          <p className="mt-5 text-lg text-muted-foreground">India-based senior QA engineers, priced for global teams. Transparent USD pricing, no long-term lock-in, cancel any retainer with 30 days' notice.</p>
        </div>
        <div className="mt-14 grid md:grid-cols-3 gap-4">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={`p-8 rounded-3xl border bg-card flex flex-col ${
                t.highlight ? "border-primary shadow-[var(--shadow-glow)]" : "border-border"
              }`}
            >
              {t.highlight && (
                <span className="self-start text-xs font-medium px-2.5 py-1 rounded-full bg-primary-soft text-primary mb-4">Most popular</span>
              )}
              <h2 className="font-display text-2xl font-semibold">{t.name}</h2>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{t.desc}</p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="font-display text-4xl font-semibold tracking-tight">{t.price}</span>
                <span className="text-sm text-muted-foreground">{t.cadence}</span>
              </div>
              <ul className="mt-6 space-y-3 text-sm flex-1">
                {t.features.map((f) => (
                  <li key={f} className="flex gap-2"><Check className="h-4 w-4 text-primary mt-0.5 shrink-0" /> {f}</li>
                ))}
              </ul>
              <Link
                to="/contact"
                className={`mt-8 inline-flex h-11 items-center justify-center px-5 rounded-full font-medium transition-opacity ${
                  t.highlight ? "bg-foreground text-background hover:opacity-90" : "border border-border hover:border-foreground/40"
                }`}
              >
                {t.cta}
              </Link>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
