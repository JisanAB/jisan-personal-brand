import type { ReactNode } from "react";
import { Container } from "./Container";
import BlurText from "@/components/reactbits/BlurText";
import { cn } from "@/lib/utils";

type Props = {
  id?: string;
  eyebrow?: string;
  no?: string;
  title?: string;
  animateTitle?: boolean;
  children: ReactNode;
  className?: string;
};

export function Section({ id, eyebrow, no, title, animateTitle, children, className }: Props) {
  return (
    <section id={id} className={cn("py-16 sm:py-24", className)} aria-labelledby={title ? `${id}-heading` : undefined}>
      <Container>
        {title ? (
          <div className="mb-10 max-w-2xl sm:mb-12">
            {eyebrow ? (
              <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                {no ? <span aria-hidden>{no} · </span> : null}
                {eyebrow}
              </p>
            ) : null}
            <h2 id={`${id}-heading`} className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {animateTitle ? (
                <BlurText text={title} animateBy="words" direction="top" blur={8} distance={28} delay={90} stepDuration={0.32} />
              ) : (
                title
              )}
            </h2>
          </div>
        ) : null}
        {children}
      </Container>
    </section>
  );
}
