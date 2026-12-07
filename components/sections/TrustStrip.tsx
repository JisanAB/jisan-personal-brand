import { trustStrip } from "@/data/home";
import { Container } from "@/components/ui/Container";

export function TrustStrip() {
  const items = [...trustStrip.names, ...trustStrip.names];
  return (
    <section aria-label={trustStrip.label} className="border-y border-ink/10 bg-surface py-8">
      <Container>
        <p className="mb-5 text-center text-xs font-semibold uppercase tracking-widest text-muted">{trustStrip.label}</p>
      </Container>
      <div className="overflow-hidden" aria-hidden={false}>
        <ul className="flex w-max animate-marquee gap-12 pr-12 motion-reduce:animate-none">
          {items.map((name, i) => (
            <li key={`${name}-${i}`} aria-hidden={i >= trustStrip.names.length} className="whitespace-nowrap font-display text-lg font-semibold text-ink/60">
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
