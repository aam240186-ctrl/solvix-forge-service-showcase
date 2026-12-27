import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Info, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import logo from "@/assets/solvix-logo.jpg";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { about, company, contact, projects, reasons, services, activeSocials } from "@/lib/site-content";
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

export function Services({ asPage }: PageProp) {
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
            <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-7 transition duration-300 hover:-translate-y-1.5 hover:border-orange/50 hover:glow-orange">
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100"
              />
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-orange/10 text-orange">
                <s.icon className="size-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold uppercase text-foreground">{s.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {s.description}
              </p>
              <Link
                to="/contact"
                aria-label={`Learn more about ${s.title}`}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue transition-all hover:gap-3"
              >
                Learn More <ArrowUpRight className="size-4" />
              </Link>
            </article>
          </Reveal>
        ))}
      </div>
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
        eyebrow="Our Projects"
        title="Our Work"
        lead="A showcase for completed work and case studies."
        asPage={asPage ?? false}
      />
      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 90}>
            <article className="group h-full overflow-hidden rounded-2xl border border-border bg-card transition duration-300 hover:-translate-y-1.5 hover:border-blue/50 hover:glow-blue">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={p.image}
                  alt=""
                  width={1024}
                  height={768}
                  loading="lazy"
                  className="size-full object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-background/80 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-orange backdrop-blur-sm">
                  {p.category}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold uppercase text-foreground">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {p.description}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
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
          <form onSubmit={onSubmit} className="glass rounded-2xl p-7" aria-label="Contact form">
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
            <button
              type="submit"
              disabled={status === "sending"}
              className={`${primaryCta} mt-7 w-full sm:w-auto`}
            >
              {status === "sending" ? "Sending..." : "Send Message"} <Send className="size-4" />
            </button>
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
        </Reveal>
      </div>
    </Section>
  );
}

