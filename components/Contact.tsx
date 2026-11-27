"use client";

import { useState, type ComponentType } from "react";
import { motion } from "framer-motion";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Check, Copy, Mail, MapPin } from "lucide-react";

const socials: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href: string;
}[] = [
  {
    icon: GitHubIcon,
    label: "GitHub",
    value: "ZaidP101",
    href: "https://github.com/ZaidP101",
  },
  {
    icon: LinkedInIcon,
    label: "LinkedIn",
    value: "zaid-patel-ba5950222",
    href: "https://www.linkedin.com/in/zaid-patel-ba5950222",
  },
];

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("zpatel044@gmail.com");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative pb-0 pt-24 sm:pt-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="glass-card ring-gradient relative overflow-hidden rounded-3xl p-7 sm:p-12"
        >
          <div
            className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full opacity-40 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, hsl(var(--primary) / 0.5), transparent 70%)",
            }}
          />
          <div
            className="pointer-events-none absolute -bottom-32 -right-24 h-80 w-80 rounded-full opacity-30 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, hsl(var(--accent-2) / 0.4), transparent 70%)",
            }}
          />

          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/40 px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping-soft rounded-full bg-emerald-400" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Contact
              </span>

              <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                Let&apos;s build something{" "}
                <span className="text-gradient">people actually use.</span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                I&apos;m open to full-time roles and interesting freelance work.
                If you have a product, a backend that needs untangling, or an AI
                feature that needs shipping — my inbox is open.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button variant="gradient" size="lg" asChild className="rounded-full">
                  <a href="mailto:zpatel044@gmail.com" className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Email me
                  </a>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={copyEmail}
                  className="rounded-full"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy email
                    </>
                  )}
                </Button>
              </div>

              <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" />
                Mumbai, India · IST (UTC+5:30)
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href="mailto:zpatel044@gmail.com"
                className="glass card-lift rounded-2xl p-4"
              >
                <Mail className="h-5 w-5 text-primary" />
                <p className="mt-3 text-[0.65rem] uppercase tracking-wider text-muted-foreground">
                  Email
                </p>
                <p className="mt-1 break-all text-sm font-medium">
                  zpatel044@gmail.com
                </p>
              </a>

              <div className="glass rounded-2xl p-4">
                <MapPin className="h-5 w-5 text-accent-2" />
                <p className="mt-3 text-[0.65rem] uppercase tracking-wider text-muted-foreground">
                  Location
                </p>
                <p className="mt-1 text-sm font-medium">Mumbai, India</p>
              </div>

              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass card-lift group rounded-2xl p-4"
                  >
                    <div className="flex items-center justify-between">
                      <Icon className="h-5 w-5 text-primary" />
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-foreground" />
                    </div>
                    <p className="mt-3 text-[0.65rem] uppercase tracking-wider text-muted-foreground">
                      {social.label}
                    </p>
                    <p className="mt-1 truncate text-sm font-medium">{social.value}</p>
                  </a>
                );
              })}
            </div>
          </div>
        </motion.div>

        <footer className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border/60 py-8 text-xs text-muted-foreground sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Zaid Patel. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            Built with Next.js, Tailwind CSS &amp; Framer Motion
          </p>
        </footer>
      </div>
    </section>
  );
}
