"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { Code2, Cpu, Database, Globe, Server } from "lucide-react";

const skillCategories = [
  {
    title: "Languages",
    icon: Code2,
    skills: ["Java", "JavaScript", "Python", "TypeScript"],
  },
  {
    title: "Frameworks & Libraries",
    icon: Server,
    skills: [
      "Spring Boot",
      "Spring Framework",
      "Node.js",
      "Express",
      "Next.js",
      "React.js",
      "Nuxt.js",
      "Vue.js",
      "FastAPI",
      "TanStack Query",
      "Tailwind CSS",
      "Zod",
      "Mongoose",
    ],
  },
  {
    title: "APIs & AI Tools",
    icon: Globe,
    skills: [
      "REST APIs",
      "JWT",
      "OAuth2",
      "Gemini API",
      "Kafka",
      "Nodemailer",
      "GitHub API",
      "IndiGo API",
      "Logistics APIs",
    ],
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["MongoDB", "MySQL", "PostgreSQL", "Redis", "ClickHouse"],
  },
  {
    title: "DevOps & Tools",
    icon: Cpu,
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Postman",
      "CI/CD",
      "Linux",
      "Bun",
      "Turborepo",
      "BullMQ",
      "AWS S3",
      "AWS SES",
    ],
  },
  {
    title: "Other",
    icon: Code2,
    skills: ["AI Integration", "Email Automation", "Browser Extension", "DSA", "OOP"],
  },
];

const allSkills = Array.from(
  new Set(skillCategories.flatMap((category) => category.skills))
);

function SkillRow({ items, reverse }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="mask-fade-x overflow-hidden py-2">
      <div
        className={`flex w-max items-center ${
          reverse
            ? "animate-marquee [animation-direction:reverse]"
            : "animate-marquee"
        }`}
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1}
            className="flex items-center gap-3 pr-3"
          >
            {items.map((skill) => (
              <span
                key={skill}
                className="whitespace-nowrap rounded-full border border-border/70 bg-card/50 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur"
              >
                {skill}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  const half = Math.ceil(allSkills.length / 2);

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Tech stack"
          title="Skills &"
          accent="Technologies"
          description="The tools I reach for when turning an idea into something reliable, observable, and fast."
        />

        <div className="mt-14 space-y-1">
          <SkillRow items={allSkills.slice(0, half)} />
          <SkillRow items={allSkills.slice(half)} reverse />
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: index * 0.06, duration: 0.45 }}
                className="glass-card card-lift rounded-2xl p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {category.skills.length} skills
                  </span>
                </div>

                <h3 className="mt-4 text-base font-semibold">{category.title}</h3>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-border/70 bg-background/40 px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
