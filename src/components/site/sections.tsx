import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Calendar, Info, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import logo from "@/assets/solvix-logo.jpg";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { about, company, contact, faqs, projects, reasons, services, activeSocials } from "@/lib/site-content";
import { Reveal } from "./Reveal";
import { Glow, Section, SectionHeading, primaryCta, secondaryCta } from "./ui";

type PageProp = { asPage?: boolean };

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10 grid-lines" />
      <Glow color="blue" className="-left-32 top-10 -z-10 size-[28rem] animate-drift" />
      <Glow color="orange" className="-right-32 bottom-0 -z-10 size-[26rem] animate-drift-slow" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-6 px-5 pb-20 pt-8 sm:px-8 lg:min-h-[min(calc(100vh-5rem),46rem)] lg:grid-cols-2 lg:gap-10 lg:py-16">
        <div className="relative order-1 mx-auto w-full max-w-sm animate-rise lg:order-2 lg:max-w-xl">
          <img
            src={logo}
            alt={`${company.fullName} logo`}
            width={784}
            height={640}
            fetchPriority="high"
            className="h-auto w-full"
          />
        </div>

        <div className="order-2 text-center lg:order-1 lg:text-left">
          <p
            className="animate-rise text-xs font-semibold uppercase tracking-[0.35em] text-blue"
            style={{ animationDelay: "80ms" }}
          >
            {company.fullName}
          </p>
          <h1
            className="mt-5 animate-rise text-4xl font-bold uppercase leading-[1.05] sm:text-6xl"
            style={{ animationDelay: "160ms" }}
          >
            <span className="text-metal">Forging Innovation.</span>{" "}
            <span className="text-brand">Building the Future.</span>
          </h1>
          <p
            className="mx-auto mt-6 max-w-xl animate-rise text-base text-muted-foreground sm:text-lg lg:mx-0"
            style={{ animationDelay: "240ms" }}
          >
            {company.subheadline}
          </p>
          <div
            className="mt-9 flex animate-rise flex-col justify-center gap-3 sm:flex-row lg:justify-start"
            style={{ animationDelay: "320ms" }}
          >
            <Link to="/services" className={primaryCta}>
              Explore Our Solutions <ArrowRight className="size-4" />
            </Link>
            <Link to="/contact" className={secondaryCta}>
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function About({ asPage }: PageProp) {
  return (
    <Section id="about" tone="deep">
      <Glow color="blue" className="-right-40 top-0 size-96" />
      <SectionHeading eyebrow="About Us" title="Who We Are" asPage={asPage ?? false} />
      <Reveal className="mx-auto max-w-3xl space-y-5 text-center text-base text-muted-foreground sm:text-lg">
        {about.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Reveal>
      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {about.pillars.map((p, i) => (
          <Reveal key={p.title} delay={i * 90}>
            <article className="glass group h-full rounded-2xl p-7 transition duration-300 hover:-translate-y-1 hover:border-blue/50">
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-blue/10 text-blue transition group-hover:glow-blue">
                <p.icon className="size-6" />
              </span>
              <h3 className="mt-5 text-xl font-semibold uppercase text-foreground">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

const serviceDetails: Record<string, { brand: string; tagline: string; items: string[] }> = {
  "Website Development": {
    brand: "SOLVIX WebForge",
    tagline: "Your business, shaped for the web.",
    items: ["Business websites", "Mobile-friendly design", "Contact forms"],
  },
  "Technical Solutions": {
    brand: "SOLVIX CoreForge",
    tagline: "The right solution for the real problem.",
    items: ["Requirement analysis", "Solution planning", "Setup and configuration"],
  },
  "Business Growth Support": {
    brand: "SOLVIX GrowthForge",
    tagline: "Technology that moves you forward.",
    items: ["Online presence", "Digital tools guidance", "Process improvement"],
  },
  "Technical Support": {
    brand: "SOLVIX CareForge",
    tagline: "We stay with you after launch.",
    items: ["Troubleshooting", "Website updates", "Maintenance"],
  },
};

const forgeSteps = [
  { title: "Spark", text: "We listen to your idea." },
  { title: "Blueprint", text: "We plan the work." },
  { title: "Forge", text: "We build it." },
  { title: "Launch", text: "We deliver and support." },
];

export function Services({ asPage }: PageProp) {
  const [open, setOpen] = useState<string | null>(null);
  const detail = open ? serviceDetails[open] : undefined;

  return (
    <Section id="services">
      <Glow color="orange" className="-left-40 top-20 size-96" />
      <SectionHeading
        eyebrow="Our Services"
                title="Technical Solutions"
        lead="Professional technical services shaped around what your business needs."
        asPage={asPage ?? false}
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 80}>
            <article
              onClick={() => setOpen(s.title)}
              className="flex h-full cursor-pointer flex-col rounded-2xl border border-border bg-card p-7 transition hover:-translate-y-1.5 hover:border-orange/50 hover:glow-orange"
            >
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-orange/10 text-orange">
                <s.icon className="size-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold uppercase text-foreground">{s.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {s.description}
              </p>
              <button type="button" className="mt-6 self-start text-sm font-semibold text-blue">
                Explore →
              </button>
            </article>
          </Reveal>
        ))}
      </div>
      {detail ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-5"
          onClick={() => setOpen(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-orange/40 bg-card p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" onClick={() => setOpen(null)} className="float-right text-xl">
              ✕
            </button>
            <p className="text-xs uppercase tracking-[0.3em] text-orange">{open}</p>
            <h3 className="mt-3 text-2xl font-bold uppercase text-brand">{detail.brand}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{detail.tagline}</p>
            <ul className="mt-6 space-y-2 text-sm text-foreground">
              {detail.items.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            <h4 className="mt-8 text-sm font-semibold uppercase">The Forge Process</h4>
            <ol className="mt-4 space-y-3 text-sm">
              {forgeSteps.map((step, i) => (
                <li key={step.title}>
                  <span className="font-semibold text-orange">{i + 1}. {step.title}</span>
                  <span className="text-muted-foreground"> {step.text}</span>
                </li>
              ))}
            </ol>
            <Link to="/contact" className={`${primaryCta} mt-8 w-full`}>
              Start with SOLVIX <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      ) : null}
    </Section>
  );
}
export function WhyChoose({ asPage }: PageProp) {
  return (
    <Section id="why-choose-us" tone="deep">
      <Glow color="blue" className="-left-40 bottom-0 size-96" />
      <SectionHeading eyebrow="Why Choose Us" title="Why Choose SOLVIX" asPage={asPage ?? false} />
      <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((r, i) => (
          <Reveal key={r.title} delay={(i % 3) * 80}>
            <div className="group flex h-full gap-4 rounded-2xl border border-transparent p-5 transition duration-300 hover:border-border hover:bg-card">
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-silver/25 text-silver transition group-hover:border-blue group-hover:text-blue group-hover:glow-blue">
                <r.icon className="size-5" />
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-semibold uppercase text-foreground">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Projects({ asPage }: PageProp) {
  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Featured Work"
        title="Projects & Case Studies"
        lead="Real digital products, AI integrations, and web platforms built for modern businesses."
        asPage={asPage ?? false}
      />
      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 90}>
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition duration-300 hover:-translate-y-1.5 hover:border-blue/50 hover:glow-blue">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  width={1024}
                  height={768}
                  loading="lazy"
                  className="size-full object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-background/80 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-orange backdrop-blur-sm">
                  {p.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold uppercase text-foreground">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {p.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border bg-background/60 px-2.5 py-0.5 text-[0.65rem] font-medium text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {p.liveUrl ? (
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue transition hover:underline"
                  >
                    Try Live Demo <ArrowUpRight className="size-4" />
                  </a>
                ) : null}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function FaqSection() {
  return (
    <Section id="faq" tone="deep">
      <SectionHeading
        eyebrow="FAQ"
        title="Common Questions"
        lead="Quick answers on timelines, AI integrations, and post-launch support."
      />
      <Reveal className="mx-auto max-w-3xl">
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((item, idx) => (
            <AccordionItem
              key={item.question}
              value={`faq-${idx}`}
              className="glass rounded-2xl border border-border px-6"
            >
              <AccordionTrigger className="text-left text-base font-semibold text-foreground hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </Section>
  );
}

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name", required: true },
  { name: "email", label: "Email address", type: "email", autoComplete: "email", required: true },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel", required: false },
  {
    name: "company",
    label: "Company name",
    type: "text",
    autoComplete: "organization",
    required: false,
  },
] as const;
export function Contact({ asPage }: PageProp) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [mode, setMode] = useState<"cal" | "form">("cal");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("access_key", "c8e1b6a4-be12-428b-bdfb-d3a83786057a");
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const result = await res.json();
      if (result.success) {
        form.reset();
        setStatus("sent");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <Section id="contact" tone="deep">
      <Glow color="orange" className="-right-40 top-10 size-96" />
      <SectionHeading
        eyebrow="Contact Us"
        title="Let's Talk"
        lead="Tell us about your requirements and we'll get back to you."
        asPage={asPage ?? false}
      />
      <div className="grid gap-8 lg:grid-cols-[1fr_1.5fr]">
        <Reveal>
          <div className="glass h-full rounded-2xl p-7">
            <h3 className="text-xl font-semibold uppercase text-foreground">Contact Details</h3>
            <ul className="mt-6 space-y-5 text-sm">
              {[
                { icon: Mail, label: "Email", value: contact.email },
                { icon: Phone, label: "Phone", value: contact.phone },
                { icon: MapPin, label: "Office", value: contact.address },
              ].map((c) => (
                <li key={c.label} className="flex gap-4">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue/10 text-blue">
                    <c.icon className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      {c.label}
                    </span>
                    <span className="mt-1 block break-words text-foreground">{c.value}</span>
                  </span>
                </li>
              ))}
            </ul>
            <ul className="mt-8 flex gap-3">
              {activeSocials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    className="inline-flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:border-orange hover:text-orange"
                  >
                    <s.icon className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="glass rounded-2xl p-7">
            <div className="mb-6 flex flex-wrap gap-2 border-b border-border pb-4">
              <button
                type="button"
                onClick={() => setMode("form")}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  mode === "form"
                    ? "bg-brand text-primary-foreground glow-blue"
                    : "border border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                <Send className="size-3.5" /> Send Message
              </button>
              <button
                type="button"
                onClick={() => setMode("cal")}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  mode === "cal"
                    ? "bg-brand text-primary-foreground glow-blue"
                    : "border border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                <Calendar className="size-3.5" /> Book a Call (Cal.com)
              </button>
            </div>

            {mode === "cal" ? (
              <div className="space-y-4">
                <div className="rounded-xl border border-border bg-background/60 p-5 text-center">
                  <Calendar className="mx-auto size-8 text-blue" />
                  <h3 className="mt-3 text-lg font-semibold text-foreground">
                    Schedule a 30-Min Discovery Call
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Pick a convenient slot via Cal.com to discuss your website, AI integration, or
                    technical roadmap with SOLVIX FORGE SOLUTIONS.
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    <a
                      href={contact.calUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={primaryCta}
                    >
                      Open Cal.com Scheduler <ArrowUpRight className="size-4" />
                    </a>
                    {contact.whatsapp ? (
                      <a
                        href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
                          "Hi SOLVIX FORGE SOLUTIONS, I'd like to schedule a discovery call."
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className={secondaryCta}
                      >
                        <MessageCircle className="size-4 text-emerald-400" /> WhatsApp Instead
                      </a>
                    ) : null}
                  </div>
                </div>
                {contact.calUrl !== "https://cal.com/" ? (
                  <iframe
                    src={`${contact.calUrl}${contact.calUrl.includes("?") ? "&" : "?"}embed=true&theme=dark`}
                    title="SOLVIX Cal.com Booking"
                    className="h-[460px] w-full rounded-xl border border-border bg-background"
                  />
                ) : null}
              </div>
            ) : (
              <form onSubmit={onSubmit} aria-label="Contact form">
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} />
            <div className="grid gap-5 sm:grid-cols-2">
              {fields.map((f) => (
                <div key={f.name} className="space-y-2">
                  <Label htmlFor={f.name}>
                    {f.label}
                    {f.required ? <span className="text-orange"> *</span> : null}
                  </Label>
                  <Input
                    id={f.name}
                    name={f.name}
                    type={f.type}
                    autoComplete={f.autoComplete}
                    required={f.required}
                    maxLength={200}
                    className="h-11 bg-background/60"
                  />
                </div>
              ))}
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="subject">
                  Subject<span className="text-orange"> *</span>
                </Label>
                <Input
                  id="subject"
                  name="subject"
                  required
                  maxLength={200}
                  className="h-11 bg-background/60"
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="message">
                  Message<span className="text-orange"> *</span>
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  maxLength={2000}
                  className="bg-background/60"
                />
              </div>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={status === "sending"}
                className={`${primaryCta} w-full sm:w-auto`}
              >
                {status === "sending" ? "Sending..." : "Send Message"} <Send className="size-4" />
              </button>
              {contact.whatsapp ? (
                <a
                  href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
                    "Hi SOLVIX FORGE SOLUTIONS, I would like to discuss a project."
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className={`${secondaryCta} w-full sm:w-auto`}
                >
                  <MessageCircle className="size-4 text-emerald-400" /> WhatsApp Quick Chat
                </a>
              ) : null}
            </div>
            <p role="status" aria-live="polite" className="mt-4 text-sm text-orange">
              {status === "sent" ? "Thank you! Your message has been sent." : ""}
              {status === "error" ? (
                <span className="flex items-start gap-2">
                  <Info className="mt-0.5 size-4 shrink-0" />
                  Sorry, your message was not sent. Please email or call us.
                </span>
              ) : null}
            </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

