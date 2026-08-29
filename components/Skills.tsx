"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import {
  Code2,
  Server,
  Globe,
  Database,
  Cpu,
} from "lucide-react";

const skillCategories = [
  {
    title: "Languages",
    icon: Code2,
    skills: ["Java", "JavaScript", "Python"],
  },
  {
    title: "Frameworks & Libraries",
    icon: Server,
    skills: ["Spring Boot", "Spring Framework", "Node.js", "Express", "React.js", "Nuxt.js", "Vue.js", "FastAPI"],
  },
  {
    title: "APIs & AI Tools",
    icon: Globe,
    skills: ["REST APIs", "JWT", "OAuth2", "Gemini API", "Kafka", "Nodemailer"],
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["MongoDB", "MySQL", "PostgreSQL"],
  },
  {
    title: "DevOps & Tools",
    icon: Cpu,
    skills: ["Git", "GitHub", "Docker", "Postman", "CI/CD", "Linux"],
  },
  {
    title: "Other",
    icon: Code2,
    skills: ["AI Integration", "Email Automation", "Browser Extension", "DSA", "OOP"],
  },
];

function SkillKey({ name, index }: { name: string; index: number }) {
  return (
    <motion.kbd
      className={`
        relative px-4 py-2.5 rounded-lg font-mono text-sm font-semibold
        bg-gradient-to-b from-zinc-100 to-zinc-200
        dark:from-zinc-800 dark:to-zinc-900
        text-zinc-800 dark:text-zinc-200
        border border-zinc-300 dark:border-zinc-700
        shadow-[0_4px_0_0_#d4d4d8] dark:shadow-[0_4px_0_0_#27272a]
        active:shadow-[0_1px_0_0_#d4d4d8] dark:active:shadow-[0_1px_0_0_#27272a]
        active:translate-y-[3px]
        cursor-default select-none
        transition-all duration-150
        hover:border-primary/50 hover:text-primary
        dark:hover:border-primary/50 dark:hover:text-primary
        hover:shadow-[0_4px_0_0_#a78bfa] dark:hover:shadow-[0_4px_0_0_#a78bfa]
      `}
      initial={{ opacity: 0, y: -10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.25 }}
      whileHover={{ y: -2 }}
      whileTap={{ y: 3 }}
    >
      {name}
    </motion.kbd>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Badge variant="outline" className="mb-4 px-4 py-1.5 text-sm">
            Tech Stack
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Skills &{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Technologies
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Technologies I work with daily to build modern, scalable applications.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-10">
          {skillCategories.map((category, catIndex) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIndex * 0.1, duration: 0.4 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, i) => (
                    <SkillKey key={skill} name={skill} index={i} />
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
