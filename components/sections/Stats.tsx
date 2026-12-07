"use client";

import { stats, type Stat } from "@/data/home";
import { Section } from "@/components/ui/Section";
import { useCountUp } from "@/lib/useCountUp";

function StatItem({ stat }: { stat: Stat }) {
  const { ref, value } = useCountUp(stat.value);
  return (
    <div className="text-center sm:text-left">
      <p className="font-display text-5xl font-bold tracking-tight text-primary sm:text-6xl">
        <span ref={ref}>{value.toLocaleString("en-US")}</span>
        {stat.suffix}
      </p>
      <p className="mt-3 font-semibold text-ink">{stat.label}</p>
      <p className="mt-1 text-sm text-muted">{stat.note}</p>
    </div>
  );
}

export function Stats() {
  return (
    <Section id="stats" no="01" eyebrow="Results" title="Numbers from work that is already live" className="bg-background">
      <div className="grid gap-10 sm:grid-cols-3 sm:gap-8">
        {stats.map((stat) => (
          <StatItem key={stat.label} stat={stat} />
        ))}
      </div>
    </Section>
  );
}
