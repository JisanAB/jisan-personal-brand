"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/data/home";
import { Section } from "@/components/ui/Section";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import { Button } from "@/components/ui/Button";

export function CaseStudies() {
  const reduce = useReducedMotion();
  return (
    <Section id="case-studies" no="03" eyebrow="Case studies" title="Real products, real results" animateTitle className="bg-background">
      <div className="grid gap-6 md:grid-cols-3">
        {caseStudies.map((study, i) => (
          <motion.div
            key={study.name}
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
          >
            <SpotlightCard
              theme="light"
              spotlightColor="#047857"
              intensity={0.45}
              borderGlow={0.35}
              className="flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-6 shadow-[0_2px_16px_rgba(18,33,26,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(18,33,26,0.12)] motion-reduce:transform-none sm:p-8"
            >
              <p className="font-display text-5xl font-bold tracking-tight text-primary">{study.result}</p>
              <p className="mt-2 text-sm font-semibold text-ink">{study.resultLabel}</p>
              <h3 className="mt-6 font-display text-xl font-bold text-ink">{study.name}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted">{study.description}</p>
              <Button href={study.href} variant="secondary" external className="mt-6 self-start">
                Visit live site <ArrowUpRight size={15} aria-hidden />
              </Button>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
