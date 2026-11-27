"use client";

import { AnimatedNumber } from "@/components/AnimatedNumber";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Download,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { useEffect, useState, type ComponentType } from "react";

const ROLES = [
  "Full Stack Developer",
  "Microservices Engineer",
  "AI Product Builder",
  "Software Engineer",
  "Gen AI Engineer ",
  "Applied AI Engineer",
];

const STACK = [
  "Next.js",
  "React",
  "Spring Boot",
  "Node.js",
  "TypeScript",
  "PostgreSQL",
  "MongoDB",
  "Docker",
  "Kafka",
  "Groq API",
  "Supabase",
  "Tailwind CSS",
  "Linux",
];

const STATS = [
  { icon: Code2, value: 50, suffix: "+", label: "Repositories" },
  { icon: Layers, value: 4, suffix: "", label: "Featured projects" },
  { icon: Briefcase, value: 1, suffix: "+", label: "Years experience" },
  { icon: GraduationCap, value: 9.1, suffix: "", label: "MCA CGPA" },
];

const SOCIALS: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  href: string;
}[] = [
  { icon: GitHubIcon, label: "GitHub", href: "https://github.com/ZaidP101" },
  {
    icon: LinkedInIcon,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/zaid-patel-ba5950222",
  },
  { icon: Mail, label: "Email", href: "mailto:zpatel044@gmail.com" },
];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(
      () => setRoleIndex((index) => (index + 1) % ROLES.length),
      2600,
    );
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="relative overflow-hidden pb-16 pt-32 sm:pt-40">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div className="animate-rise">
          <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/50 px-3 py-1.5 text-xs text-muted-foreground backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping-soft rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to opportunities
            <span className="h-3 w-px bg-border" />
            <span className="text-foreground">Mumbai, India</span>
          </div>

          <h1 className="mt-6 text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Zaid <span className="text-gradient">Patel</span>
          </h1>

          <div className="mt-4 flex h-7 items-center gap-3 text-base text-muted-foreground sm:text-lg">
            <span className="h-px w-8 bg-gradient-to-r from-primary to-accent-2" />
            <AnimatePresence mode="wait">
              <motion.span
                key={ROLES[roleIndex]}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="font-medium text-foreground"
              >
                {ROLES[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            I build scalable software systems and AI-powered products — from
            microservices and data pipelines to interfaces people actually enjoy
            using.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              variant="gradient"
              size="lg"
              asChild
              className="rounded-full"
            >
              <a href="#projects" className="flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                Explore my work
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="rounded-full"
            >
              <a
                href="/ZaidP_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <Download className="h-4 w-4" />
                Download resume
              </a>
            </Button>
          </div>

          <div className="mt-8 flex items-center gap-5 text-sm text-muted-foreground">
            {SOCIALS.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    social.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group flex items-center gap-1.5 transition-colors hover:text-foreground"
                >
                  <Icon className="h-4 w-4" />
                  {social.label}
                  <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                </a>
              );
            })}
          </div>
        </div>

        <div
          className="relative animate-rise"
          style={{ animationDelay: "160ms" }}
        >
          <div
            className="pointer-events-none absolute -inset-8 rounded-[3rem] opacity-60 blur-3xl"
            style={{
              background:
                "radial-gradient(circle at 60% 40%, hsl(var(--primary) / 0.4), transparent 65%)",
            }}
          />

          <div className="glass-card relative overflow-hidden rounded-[2rem] p-2.5">
            <div className="flex items-center gap-2 px-2 pb-2 pt-1">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              <div className="mx-auto rounded-full border border-border/70 bg-background/60 px-3 py-1 font-mono text-[0.65rem] text-muted-foreground">
                zaid.dev
              </div>
              <span className="w-10" />
            </div>

            <div className="rounded-[1.5rem] border border-border/60 bg-secondary/50 p-6">
              <div className="flex items-center gap-4">
                <div className="bg-brand-gradient relative grid h-16 w-16 place-items-center rounded-2xl text-xl font-bold text-primary-foreground shadow-[0_14px_40px_-16px_hsl(var(--primary))]">
                  ZP
                  <span className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-background bg-emerald-400" />
                </div>
                <div>
                  <p className="text-lg font-semibold">Zaid Patel</p>
                  <p className="text-sm text-muted-foreground">
                    Software Engineer · Mumbai
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3 font-mono text-[0.78rem] leading-relaxed">
                <p>
                  <span className="text-accent-2">const</span>{" "}
                  <span className="text-foreground">focus</span> ={" "}
                  <span className="text-primary">
                    &quot;scalable systems + AI&quot;
                  </span>
                  ;
                </p>
                <p>
                  <span className="text-accent-2">const</span>{" "}
                  <span className="text-foreground">stack</span> = [
                  <span className="text-primary">&quot;Next.js&quot;</span>,{" "}
                  <span className="text-primary">&quot;Spring Boot&quot;</span>
                  ];
                </p>
                <p>
                  <span className="text-accent-2">let</span>{" "}
                  <span className="text-foreground">status</span> ={" "}
                  <span className="text-accent-3">&quot;shipping&quot;</span>;
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {["Next.js", "Spring Boot", "Microservices", "AI"].map(
                  (chip) => (
                    <span
                      key={chip}
                      className="rounded-lg border border-border/70 bg-card/60 px-2.5 py-1 text-[0.7rem] text-muted-foreground"
                    >
                      {chip}
                    </span>
                  ),
                )}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border/60 pt-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" />
                  Mumbai, IN
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Available for work
                </span>
              </div>
            </div>
          </div>

          <div className="glass-strong absolute -left-44 top-24 hidden animate-float items-center gap-3 rounded-2xl px-4 py-3 shadow-2xl xl:flex">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/25">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[0.65rem] uppercase tracking-wider text-muted-foreground">
                Currently building
              </p>
              <p className="text-sm font-medium">FlashMail.ai</p>
            </div>
          </div>

          <div
            className="glass-strong absolute -right-4 top-1/2 hidden -translate-y-1/2 animate-float-slow items-center gap-3 rounded-2xl px-4 py-3 shadow-2xl xl:flex"
            style={{ animationDelay: "-3s" }}
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent-2/15 text-accent-2 ring-1 ring-accent-2/25">
              <GraduationCap className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-medium">MCA · 9.1 CGPA</p>
              <p className="text-[0.65rem] text-muted-foreground">
                GNIMS, Mumbai
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 grid max-w-7xl grid-cols-2 gap-4 px-6 lg:grid-cols-4">
        {STATS.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.45 }}
              className="glass-card card-lift rounded-2xl p-5"
            >
              <Icon className="h-5 w-5 text-primary" />
              <div className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-1 text-xs text-muted-foreground sm:text-sm">
                {stat.label}
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-14 border-y border-border/60 bg-card/20 py-4">
        <div className="mask-fade-x overflow-hidden">
          <div className="animate-marquee flex w-max items-center">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy === 1}
                className="flex items-center gap-8 pr-8"
              >
                {STACK.map((item) => (
                  <span
                    key={item}
                    className="flex items-center gap-8 whitespace-nowrap text-sm text-muted-foreground"
                  >
                    {item}
                    <span className="h-1 w-1 rounded-full bg-primary/60" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
