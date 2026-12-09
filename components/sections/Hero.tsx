"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Briefcase } from "lucide-react";
import { hero } from "@/data/home";
import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import SplitText from "@/components/reactbits/SplitText";
import ShinyText from "@/components/reactbits/ShinyText";

export function Hero() {
  const reduce = useReducedMotion();
  return (
    <div className="relative overflow-hidden bg-background py-20 sm:py-28">
      {/* Signature backdrop: faint blueprint grid, fading out — a nod to an engineering notebook. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(18,33,26,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(18,33,26,0.05)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_30%_20%,black_25%,transparent_75%)]"
      />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.5fr_1fr]">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <p className="mb-4 font-mono text-sm text-primary" aria-hidden>
              $ whoami --hire
            </p>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary">
              <span className="h-2 w-2 rounded-full bg-primary" aria-hidden />
              <ShinyText text={hero.eyebrow} color="#047857" shineColor="#34d399" speed={2.5} delay={2.2} shineWidth={30} softness={1} />
            </p>
            <SplitText
              tag="h1"
              text={hero.headline}
              className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-6xl"
              splitType="words"
              effect="rise"
              trigger="load"
              textAlign="left"
              delay={70}
              duration={0.9}
            />
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{hero.subtext}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={site.cta.href}>
                {site.cta.label} <ArrowRight size={16} aria-hidden />
              </Button>
              <Button href={site.secondaryCta.href} variant="secondary">
                <Briefcase size={16} aria-hidden /> {site.secondaryCta.label}
              </Button>
            </div>
            <p className="mt-8 font-mono text-[13px] text-muted">
              {site.role} · AIUB · {site.graduation}
            </p>
          </motion.div>
          <motion.figure
            initial={reduce ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="mx-auto w-full max-w-xs lg:max-w-sm"
          >
            <div className="overflow-hidden rounded-2xl border border-ink/10 shadow-[0_18px_50px_rgba(18,33,26,0.14)]">
              <Image
                src="/jisan-profile.jpg"
                alt="Portrait of Jisan Al Banna"
                width={600}
                height={600}
                priority
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-4 text-center font-mono text-[13px] text-muted">
              Jisan Al Banna — Dhaka, Bangladesh
            </figcaption>
          </motion.figure>
        </div>
      </Container>
    </div>
  );
}
