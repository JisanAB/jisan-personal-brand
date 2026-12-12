import { ArrowRight } from "lucide-react";
import { finalCta } from "@/data/home";
import { site } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import Magnet from "@/components/reactbits/Magnet";

export function FinalCTA() {
  return (
    <Section id="contact" className="bg-surface">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">{finalCta.headline}</h2>
        <p className="mt-4 text-lg leading-relaxed text-muted">{finalCta.subtext}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <WhatsAppButton />
          <Magnet padding={60} magnetStrength={2.5} maxOffset={6}>
            <Button href={site.cta.href}>
              {site.cta.label} <ArrowRight size={16} aria-hidden />
            </Button>
          </Magnet>
          <Button href={`mailto:${site.email}`} variant="secondary">{site.email}</Button>
        </div>
      </div>
    </Section>
  );
}
