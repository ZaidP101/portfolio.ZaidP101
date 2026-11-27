"use client";

import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Download, FileText } from "lucide-react";

export function Resume() {
  return (
    <section id="resume" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Resume"
          title="The short"
          accent="version"
          description="Everything above, compressed into one page — experience, projects, and stack."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="glass-card ring-gradient relative mt-12 overflow-hidden rounded-3xl p-7 sm:p-10"
        >
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-40 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, hsl(var(--primary) / 0.5), transparent 70%)",
            }}
          />

          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/40 px-3 py-1 text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground">
                <FileText className="h-3 w-3 text-primary" />
                PDF · One page
              </span>

              <h3 className="mt-4 max-w-xl text-2xl font-semibold tracking-tight sm:text-3xl">
                Recruiter-friendly, no fluff.
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                A focused summary of the work, the stack, and the results.
                Preview it in the browser or take the PDF with you.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {["Experience", "Projects", "Skills", "Education"].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-border/70 bg-card/50 px-2.5 py-1 text-xs text-muted-foreground"
                    >
                      {item}
                    </span>
                  ),
                )}
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button
                variant="gradient"
                size="lg"
                asChild
                className="rounded-full"
              >
                <a
                  href="/ZaidP_Resume.pdf"
                  download
                  className="flex items-center gap-2"
                >
                  <Download className="h-4 w-4" />
                  Download PDF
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
                  <FileText className="h-4 w-4" />
                  Preview
                </a>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
