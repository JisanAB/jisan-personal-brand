import { Suspense } from "react";
import Link from "next/link";
import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { CurrentYear } from "@/components/ui/CurrentYear";

// lucide-react no longer ships brand icons, so socials use clear text marks.
const socialMarks = { GitHub: "GH", LinkedIn: "IN", Email: "@", WhatsApp: "WA" } as const;

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-background py-12">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-lg font-bold text-ink">Jisan<span className="text-primary">.</span></p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              {site.role} at AIUB, building live web products from {site.location}. A product of {site.brand}.
            </p>
            <div className="mt-5 flex gap-3">
              {site.socials.map((social) => {
                const mark = socialMarks[social.label as keyof typeof socialMarks];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    {...(social.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    aria-label={`${site.name} on ${social.label}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 text-xs font-bold text-muted transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <span aria-hidden>{mark}</span>
                  </a>
                );
              })}
            </div>
          </div>
          {site.footerGroups.map((group) => (
            <nav key={group.title} aria-label={`Footer — ${group.title}`}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-ink">{group.title}</h3>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="text-sm text-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-primary">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="mt-12 border-t border-ink/10 pt-6 text-sm text-muted">
          ©{" "}
          <Suspense fallback={2026}>
            <CurrentYear />
          </Suspense>{" "}
          {site.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
