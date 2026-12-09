"use client";

import { motion, useReducedMotion } from "framer-motion";
import { howIWork } from "@/data/home";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export function HowIWork() {
  const reduce = useReducedMotion();
  return (
    <Section id="how-i-work" no="04" eyebrow="How I work" title="How I think, research and deliver" animateTitle className="bg-background">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {howIWork.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
            >
              <Card className="flex h-full flex-col transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(18,33,26,0.12)] motion-reduce:transform-none">
                <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon size={22} aria-hidden />
                </span>
                <h3 className="font-display text-xl font-bold text-ink">{item.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted">{item.description}</p>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
