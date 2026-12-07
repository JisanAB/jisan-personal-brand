"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-background/90 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="font-display text-lg font-bold tracking-tight text-ink focus-visible:outline-2 focus-visible:outline-primary" aria-label={`${site.name} — home`}>
            Jisan<span className="text-primary">.</span>
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
            {site.nav.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm font-medium text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-primary">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="hidden md:block">
            <Button href={site.cta.href}>{site.cta.label}</Button>
          </div>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 text-ink focus-visible:outline-2 focus-visible:outline-primary md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </Container>
      {open ? (
        <nav id="mobile-menu" aria-label="Mobile navigation" className="border-t border-ink/10 bg-background md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {site.nav.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-base font-medium text-ink hover:bg-surface focus-visible:outline-2 focus-visible:outline-primary">
                {item.label}
              </Link>
            ))}
            <Button href={site.cta.href} className="mt-3">{site.cta.label}</Button>
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
