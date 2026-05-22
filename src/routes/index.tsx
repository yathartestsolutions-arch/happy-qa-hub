import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import heroImg from "@/assets/hero-qa.jpg";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { services } from "@/lib/services";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Yathar Test — QA & Quality Engineering Services" },
      { name: "description", content: "End-to-end QA services: automation, manual, performance, security, accessibility and AI-powered testing for teams that ship fast." },
      { property: "og:title", content: "Yathar Test — QA & Quality Engineering Services" },
      { property: "og:description", content: "Ship faster with confidence. Embedded QA engineers, automation and consulting." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Stats />
        <ServicesGrid />
        <Process />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-hero)" }} />
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-24 grid lg:grid-cols-[1.05fr_1fr] gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/60 backdrop-blur text-xs text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            AI-augmented quality engineering
          </div>
          <h1 className="mt-6 font-display text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.02]">
            Ship software<br />
            <span className="text-primary">without the regressions.</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
            Yathar Test is a dedicated QA partner that plugs into your team — automation, manual, performance, security and accessibility testing under one roof.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex h-12 items-center gap-2 px-6 rounded-full bg-foreground text-background font-medium hover:opacity-90 transition-opacity shadow-[var(--shadow-glow)]"
            >
              Book a free QA audit <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/services"
              className="inline-flex h-12 items-center px-6 rounded-full border border-border bg-card font-medium hover:border-foreground/30 transition-colors"
            >
              Explore services
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {["ISO 9001 aligned", "200+ releases shipped", "EU & US time zones"].map((t) => (
              <span key={t} className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" /> {t}
              </span>
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          className="relative"
        >
          <div className="relative rounded-3xl overflow-hidden border border-border bg-card shadow-[var(--shadow-soft)]">
            <img
              src={heroImg}
              alt="QA dashboard with passing tests and performance graphs"
              width={1600}
              height={1100}
              className="w-full h-auto"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { v: "98.6%", l: "Defect detection rate" },
    { v: "3.2×", l: "Faster release cycles" },
    { v: "120+", l: "Products tested" },
    { v: "24/5", l: "Coverage across zones" },
  ];
  return (
    <section className="border-y border-border bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s) => (
          <div key={s.l}>
            <div className="font-display text-3xl md:text-4xl font-semibold tracking-tight">{s.v}</div>
            <div className="text-sm text-muted-foreground mt-1">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ServicesGrid() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-primary uppercase tracking-wider">What we do</p>
        <h2 className="mt-3 font-display text-4xl md:text-5xl font-semibold tracking-tight">
          A complete QA stack, on demand.
        </h2>
        <p className="mt-4 text-muted-foreground text-lg">
          Pick a single service or hand us the whole quality function. Either way, you get senior engineers and clear weekly reporting.
        </p>
      </div>
      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: (i % 6) * 0.04 }}
            className="group p-6 rounded-2xl border border-border bg-card hover:border-primary/40 hover:shadow-[var(--shadow-soft)] transition-all"
          >
            <div className="h-10 w-10 rounded-xl bg-primary-soft text-primary grid place-items-center group-hover:bg-[image:var(--gradient-primary)] group-hover:text-primary-foreground transition-colors">
              <s.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { n: "01", t: "Audit", d: "We map your product, risks and existing coverage in a 5-day deep dive." },
    { n: "02", t: "Plan", d: "A tailored QA strategy: tooling, environments, metrics and ownership." },
    { n: "03", t: "Embed", d: "Our engineers join your stand-ups, sprints and pipelines." },
    { n: "04", t: "Improve", d: "Weekly quality reports and continuous test-suite optimization." },
  ];
  return (
    <section className="bg-surface border-y border-border">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-primary uppercase tracking-wider">How we work</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-semibold tracking-tight">A predictable path to ship-quality software.</h2>
          </div>
        </div>
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-border rounded-2xl overflow-hidden border border-border">
          {steps.map((s) => (
            <div key={s.n} className="bg-background p-8">
              <div className="font-display text-sm text-muted-foreground">{s.n}</div>
              <div className="mt-3 font-display text-xl font-semibold">{s.t}</div>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="relative overflow-hidden rounded-3xl p-12 md:p-16 bg-foreground text-background">
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full" style={{ background: "var(--gradient-primary)", filter: "blur(80px)", opacity: 0.55 }} />
        <div className="relative max-w-2xl">
          <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight">
            Let's find the bugs before your users do.
          </h2>
          <p className="mt-4 text-background/70 text-lg">
            Get a free QA audit of your product. We'll send a written report within 5 working days — no obligation.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex h-12 items-center gap-2 px-6 rounded-full bg-background text-foreground font-medium hover:opacity-90 transition-opacity"
          >
            Book your audit <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
