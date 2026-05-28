import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Yathar Test" },
      { name: "description", content: "Yathar Test is a senior-only QA engineering team helping product companies ship faster, safer software." },
      { property: "og:title", content: "About — Yathar Test" },
      { property: "og:description", content: "Senior-only QA engineering, embedded with your team." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const values = [
    { t: "Founder-led", d: "You work directly with the people building Yathar Test — no account managers, no handoffs." },
    { t: "Embedded, not arms-length", d: "We join your stand-ups, planning and retros — quality is a team sport." },
    { t: "Tooling agnostic", d: "Playwright, Cypress, Selenium, k6, Postman, Appium — we adapt to your stack." },
    { t: "Transparent reporting", d: "Clear weekly updates on what was tested, what broke and what's next. No black boxes." },
  ];
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 mx-auto max-w-5xl px-6 pt-20 pb-16">
        <p className="text-sm font-medium text-primary uppercase tracking-wider">About Yathar Test</p>
        <h1 className="mt-3 font-display text-5xl md:text-6xl font-semibold tracking-tight">
          A QA team your engineers will actually want to work with.
        </h1>
        <p className="mt-6 text-lg text-muted-foreground max-w-2xl leading-relaxed">
          Yathar Test is an early-stage QA studio. We partner with a small number of product teams at a time and give them the quality engineering muscle they need — without the overhead of building it in-house.
        </p>
        <div className="mt-16 grid md:grid-cols-2 gap-4">
          {values.map((v) => (
            <div key={v.t} className="p-6 rounded-2xl border border-border bg-card">
              <h2 className="font-display text-xl font-semibold">{v.t}</h2>
              <p className="mt-2 text-muted-foreground leading-relaxed">{v.d}</p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
