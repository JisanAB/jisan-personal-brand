"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/home";
import { Section } from "@/components/ui/Section";
import SpotlightCard from "@/components/reactbits/SpotlightCard";

export function Services() {
  const reduce = useReducedMotion();
  return (
    <Section id="services" no="02" eyebrow="Services" title="What I can build for you" animateTitle className="bg-surface">
      <div className="grid gap-6 md:grid-cols-3">
        {services.map((service, i) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={service.title}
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
                <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon size={22} aria-hidden />
                </span>
                <h3 className="font-display text-xl font-bold text-ink">{service.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted">{service.description}</p>
                <Link href={service.href} className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-primary">
                  {service.linkLabel} <ArrowUpRight size={15} aria-hidden />
                </Link>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
