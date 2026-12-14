import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const primaryCta =
  "inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-primary-foreground glow-blue transition duration-300 hover:scale-[1.03] hover:glow-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export const secondaryCta =
  "inline-flex items-center justify-center gap-2 rounded-full border border-silver/30 bg-card/40 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur-sm transition duration-300 hover:border-blue hover:text-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function Section({
  id,
  children,
  className,
  tone = "base",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  tone?: "base" | "deep";
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative overflow-hidden py-20 sm:py-28",
        tone === "deep" && "bg-surface",
        className,
      )}
    >
      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  asPage = false,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  asPage?: boolean;
}) {
  const Tag = asPage ? "h1" : "h2";
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
      <p className="mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-orange">
        <span className="h-px w-8 bg-orange" aria-hidden />
        {eyebrow}
        <span className="h-px w-8 bg-blue" aria-hidden />
      </p>
      <Tag className="text-3xl font-bold uppercase text-metal sm:text-5xl">{title}</Tag>
      {lead ? <p className="mt-5 text-base text-muted-foreground sm:text-lg">{lead}</p> : null}
    </div>
  );
}

/** Soft blue/orange light used behind sections. */
export function Glow({ className, color }: { className?: string; color: "blue" | "orange" }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute rounded-full blur-3xl",
        color === "blue" ? "bg-blue/20" : "bg-orange/15",
        className,
      )}
    />
  );
}
