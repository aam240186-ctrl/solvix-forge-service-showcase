import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import emblem from "@/assets/solvix-emblem.webp.asset.json";
import { company, navLinks } from "@/lib/site-content";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:h-20 sm:px-8">
        <Link
          to="/"
          className="flex min-w-0 items-center gap-3"
          aria-label={`${company.fullName} home`}
          onClick={() => setOpen(false)}
        >
          <img
            src={emblem.url}
            alt=""
            width={298}
            height={183}
            className="h-9 w-auto shrink-0 sm:h-11"
          />
          <span className="min-w-0 leading-none">
            <span className="block font-display text-lg font-bold tracking-[0.2em] text-metal sm:text-xl">
              {company.name}
            </span>
            <span className="mt-1 block truncate text-[0.6rem] font-medium uppercase tracking-[0.28em] text-muted-foreground">
              Forge Solutions
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: true }}
              className="rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-blue"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            to="/contact"
            className="hidden rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-primary-foreground glow-blue transition duration-300 hover:scale-[1.03] sm:inline-flex"
          >
            Get in Touch
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-border text-foreground lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="animate-rise border-t border-border bg-background px-5 pb-6 pt-2 lg:hidden"
        >
          <ul className="flex flex-col">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  activeOptions={{ exact: true }}
                  onClick={() => setOpen(false)}
                  className="block border-b border-border py-3.5 text-base font-medium text-muted-foreground data-[status=active]:text-blue"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-5 flex w-full items-center justify-center rounded-full bg-brand px-5 py-3 text-sm font-semibold text-primary-foreground"
          >
            Get in Touch
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
