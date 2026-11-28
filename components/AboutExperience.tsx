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
} from "lucide-react";

type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  projects?: string[];
  technologies: string[];
};

const experience: Experience[] = [
  {
    company: "FLO MATTRESS",
    role: "Full Stack Developer",
    period: "Jun 2026 - Present",
    location: "Mumbai",
    description:
      "Building internal CRM and operations platforms for a D2C mattress brand. Delivered an agent analytics dashboard, an internal ticketing system, the IndiGo FFN rewards console, and GitHub-backed milestone and issue tracking. Built the reverse-logistics returns workflow end-to-end — raise, courier booking, transit tracking, verification, refund/exchange, and customer notifications — and ran the escalation data migration.",
    projects: [
      "Admin Dashboard",
      "Ticketing System",
      "IndiGo FFN",
      "Escalation DB Migration",
      "GitHub Projects",
      "Returns",
    ],
    technologies: [
      "TypeScript",
      "Next.js",
      "React",
      "Bun",
      "Express",
      "MongoDB",
      "Redis",
      "BullMQ",
      "ClickHouse",
      "Zod",
      "Tailwind CSS",
      "GitHub API",
    ],
  },
  {
    company: "VEGA ENTERPRISES",
    role: "Full Stack Developer Intern",
    period: "Jan 2026 - May 2026",
    location: "Mumbai",
    description:
      "Architected a full-stack CRM from the ground up using Nuxt.js and Node.js, streamlining complex business operations and automating workflows. Designed optimized MySQL schemas, built secure RESTful APIs with role-based access, automated email dispatching, Cron jobs, and dynamic PDF generation. Developed ERP/financial modules with GST/tax calculations, discounting, and digital signature capture. Managed end-to-end production deployment on Linux servers and led Git operations for the team.",
    projects: [
      "Employee Module",
      "Client Module",
      "Vendor Module",
      "Product Module",
      "Service Module",
      "Vega Details",
      "Quotation Module",
      "Proforma Invoice Module",
      "Tax Invoice Module",
      "Purchase Order Module",
      "Inward & Outward Delivery Challan",
      "Project & Task Management",
    ],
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

        <div className="mt-16">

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

                      {exp.projects && (
                        <div className="mt-4">
                          <p className="text-[0.65rem] font-medium uppercase tracking-wider text-muted-foreground">
                            Key projects
                          </p>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {exp.projects.map((project) => (
                              <span
                                key={project}
                                className="rounded-lg border border-primary/20 bg-primary/5 px-2.5 py-1 text-xs font-medium text-primary"
                              >
                                {project}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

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
