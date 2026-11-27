"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import {
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  GraduationCap,
  MapPin,
  Sparkles,
} from "lucide-react";

const experience = [
  {
    company: "VEGA ENTERPRISES",
    role: "Full Stack Developer Intern",
    period: "Jan 2026 - May 2026",
    location: "Mumbai",
    description:
      "Architected a full-stack CRM from the ground up using Nuxt.js and Node.js, streamlining complex business operations and automating workflows. Designed optimized MySQL schemas, built secure RESTful APIs with role-based access, automated email dispatching, Cron jobs, and dynamic PDF generation. Developed ERP/financial modules with GST/tax calculations, discounting, and digital signature capture. Managed end-to-end production deployment on Linux servers and led Git operations for the team.",
    technologies: ["Nuxt.js", "Node.js", "Express", "MySQL", "REST APIs", "JWT", "Linux", "Git"],
  },
  {
    company: "BUREAU VERITAS - MARINE AND OFFSHORE",
    role: "Intern – Operations",
    period: "April - May 2022",
    location: "Mumbai",
    description:
      "Managed marine quality documents and query resolution. Performed health checks of websites and assisted in data migration to SharePoint.",
    technologies: ["SharePoint", "Data Migration", "Document Management"],
  },
];

const education = [
  {
    institution: "GNIMS",
    degree: "Master of Computer Applications (MCA)",
    score: "9.1 CGPA",
    period: "2023 - 2025",
  },
  {
    institution: "GICD",
    degree: "Bachelor of Management Studies (BMS)",
    score: "7.12 CGPA",
    period: "2020 - 2023",
  },
];

const facts = [
  { icon: MapPin, label: "Location", value: "Mumbai, India" },
  { icon: Sparkles, label: "Focus", value: "AI + distributed systems" },
  { icon: GraduationCap, label: "Education", value: "MCA at GNIMS" },
  { icon: Briefcase, label: "Status", value: "Open to opportunities" },
];

function TechChip({ label }: { label: string }) {
  return (
    <span className="rounded-lg border border-border/70 bg-card/50 px-2.5 py-1 text-xs text-muted-foreground">
      {label}
    </span>
  );
}

export function AboutExperience() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="About me"
          title="Background &"
          accent="Experience"
          description="Full-stack developer from Mumbai with a passion for building scalable applications — currently pursuing an MCA at GNIMS while shipping production software."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="self-start lg:sticky lg:top-28"
          >
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                I care about the boring parts that make software reliable:
                clear boundaries, sane data models, and interfaces that stay out
                of the way. My work spans backend services, database design, and
                the product surface on top.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {facts.map((fact) => {
                  const Icon = fact.icon;
                  return (
                    <div
                      key={fact.label}
                      className="rounded-xl border border-border/70 bg-background/40 p-3"
                    >
                      <Icon className="h-4 w-4 text-primary" />
                      <p className="mt-2 text-[0.65rem] uppercase tracking-wider text-muted-foreground">
                        {fact.label}
                      </p>
                      <p className="mt-0.5 text-sm font-medium">{fact.value}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.aside>

          <div className="space-y-12">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
                  <Briefcase className="h-4 w-4" />
                </span>
                <h3 className="text-xl font-semibold">Experience</h3>
              </div>

              <div className="relative before:absolute before:bottom-2 before:left-0 before:top-2 before:w-px before:bg-border/70">
                {experience.map((exp, index) => (
                  <motion.article
                    key={exp.company}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="relative pb-6 pl-8 last:pb-0 sm:pl-10"
                  >
                    <span className="absolute left-0 top-2 grid h-5 w-5 -translate-x-1/2 place-items-center rounded-full border border-primary/30 bg-background">
                      <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_10px_hsl(var(--primary))]" />
                    </span>

                    <div className="glass-card card-lift rounded-2xl p-6">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h4 className="text-base font-semibold sm:text-lg">{exp.role}</h4>
                          <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Building2 className="h-3.5 w-3.5" />
                            {exp.company}
                          </p>
                        </div>
                        <div className="flex flex-col items-start gap-1 text-xs text-muted-foreground sm:items-end">
                          <span className="flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5" />
                            {exp.period}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                        {exp.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <TechChip key={tech} label={tech} />
                        ))}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent-2/10 text-accent-2 ring-1 ring-accent-2/20">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <h3 className="text-xl font-semibold">Education</h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {education.map((edu, index) => (
                  <motion.div
                    key={edu.institution}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="glass-card card-lift rounded-2xl p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent-2/10 text-accent-2 ring-1 ring-accent-2/20">
                        <BookOpen className="h-4 w-4" />
                      </span>
                      <span className="text-xs text-muted-foreground">{edu.period}</span>
                    </div>
                    <h4 className="mt-4 text-sm font-semibold leading-snug">
                      {edu.degree}
                    </h4>
                    <p className="mt-1 text-sm text-muted-foreground">{edu.institution}</p>
                    <p className="mt-3 flex items-center gap-1.5 text-sm font-medium text-primary">
                      <Award className="h-3.5 w-3.5" />
                      {edu.score}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
