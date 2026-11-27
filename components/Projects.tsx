"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/SectionHeading";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  Download,
  ExternalLink,
  FileText,
  GitFork,
  Globe,
  ListTodo,
  MessageSquareReply,
  Star,
  Dumbbell,
} from "lucide-react";

type Project = {
  title: string;
  description: string;
  icon: LucideIcon;
  tech: string[];
  github: string;
  stars: number;
  forks: number;
  featured?: boolean;
  image?: string;
  liveUrl?: string;
  downloadUrl?: string;
};

const projects: Project[] = [
  {
    title: "DocuMate",
    description:
      "An intelligent documentation automation platform that auto-generates and maintains READMEs, Dockerfiles, .env examples, and .gitignore by analyzing your codebase via Git, with AI-powered suggestions from Google Gemini.",
    icon: FileText,
    tech: ["Spring Boot", "React", "PostgreSQL", "JGit", "Gemini API"],
    github: "https://github.com/ZaidP101/DocuMate",
    stars: 2,
    forks: 1,
  },
  {
    title: "BFit",
    description:
      "A microservices-based fitness tracking platform demonstrating secure OAuth2 authentication (Keycloak), event-driven communication (Kafka), and AI-driven recommendations (Gemini API).",
    icon: Dumbbell,
    tech: ["Spring Boot", "React", "Kafka", "Keycloak", "Docker", "MongoDB", "PostgreSQL"],
    github: "https://github.com/ZaidP101/BFit_MicroServices",
    stars: 1,
    forks: 0,
  },
  {
    title: "TaskRadar",
    description:
      "A full-stack project management system with JWT-based role access (Admin/Employee), real-time dashboards, time tracking with pause/resume logs, and performance analytics via Chart.js.",
    icon: ListTodo,
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT", "Chart.js", "Docker"],
    github: "https://github.com/ZaidP101/TaskRadar",
    stars: 1,
    forks: 0,
  },
  {
    title: "flashmail.ai",
    description:
      "AI-powered email assistant that drafts and inserts contextual replies directly in Gmail. Pick a tone or saved format, generate with Groq, and inject above your signature in compose or reply mode.",
    icon: MessageSquareReply,
    tech: ["Next.js", "Express", "Groq API", "Supabase", "Chrome Extension", "Firefox Extension"],
    github: "https://github.com/ZaidP101/Smart-Email-Reply-Assistant",
    liveUrl: "https://zaidp101.tech/",
    downloadUrl: "/downloads/flashmail-2.0.xpi",
    image: "/projects/flashmail-inbox.png",
    featured: true,
    stars: 1,
    forks: 0,
  },
];

function TechChip({ label }: { label: string }) {
  return (
    <span className="rounded-lg border border-border/70 bg-card/50 px-2.5 py-1 text-xs text-muted-foreground">
      {label}
    </span>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  const Icon = project.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="glass-card ring-gradient group overflow-hidden rounded-3xl"
    >
      <div className="grid lg:grid-cols-2">
        <div className="order-2 flex flex-col p-7 sm:p-10 lg:order-1">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-primary">
              <Star className="h-3 w-3" />
              Featured
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Project 01
            </span>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center overflow-hidden rounded-xl bg-card ring-1 ring-border/70">
              <Image
                src="/flashmail-icon.png"
                alt="flashmail.ai"
                width={44}
                height={44}
                className="h-11 w-11 object-cover"
              />
            </span>
            <h3 className="text-2xl font-semibold tracking-tight">{project.title}</h3>
          </div>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <TechChip key={tech} label={tech} />
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
            {project.downloadUrl && (
              <Button variant="gradient" size="sm" asChild className="rounded-full">
                <a href={project.downloadUrl} className="flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Download extension
                </a>
              </Button>
            )}
            {project.liveUrl && (
              <Button variant="outline" size="sm" asChild className="rounded-full">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <ExternalLink className="h-4 w-4" />
                  View live
                </a>
              </Button>
            )}
            <Button variant="ghost" size="sm" asChild className="rounded-full">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <Globe className="h-4 w-4" />
                Source
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </Button>
          </div>

          <div className="mt-6 flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5" />
              {project.stars}
            </span>
            <span className="flex items-center gap-1">
              <GitFork className="h-3.5 w-3.5" />
              {project.forks}
            </span>
            <span className="flex items-center gap-1">
              <Icon className="h-3.5 w-3.5" />
              Gmail + browser extension
            </span>
          </div>
        </div>

        <div className="relative order-1 min-h-[260px] overflow-hidden border-b border-border/60 lg:order-2 lg:border-b-0 lg:border-l">
          <Image
            src={project.image ?? "/projects/flashmail-inbox.png"}
            alt="flashmail.ai reply controls inside Gmail"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent lg:bg-gradient-to-r" />
          <div className="absolute bottom-4 left-4 rounded-full border border-border/70 bg-background/70 px-3 py-1 text-[0.65rem] text-muted-foreground backdrop-blur">
            Gmail compose · AI reply injection
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const Icon = project.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className="h-full"
    >
      <div className="glass-card card-lift group flex h-full flex-col overflow-hidden rounded-2xl">
        <div className="relative h-28 overflow-hidden border-b border-border/60 p-5">
          <div className="bg-project-glow absolute inset-0" />
          <span className="absolute -right-1 -top-4 text-6xl font-bold text-foreground/5">
            0{index + 2}
          </span>
          <div className="relative flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
              <Icon className="h-5 w-5" />
            </span>
            <h3 className="text-lg font-semibold">{project.title}</h3>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <p className="text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <TechChip key={tech} label={tech} />
            ))}
          </div>

          <div className="mt-auto flex items-center justify-between border-t border-border/60 pt-4">
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Star className="h-3.5 w-3.5" />
                {project.stars}
              </span>
              <span className="flex items-center gap-1">
                <GitFork className="h-3.5 w-3.5" />
                {project.forks}
              </span>
            </div>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-foreground transition-colors hover:text-primary"
            >
              <Globe className="h-4 w-4" />
              GitHub
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const featured = projects.find((project) => project.featured) ?? projects[0];
  const rest = projects.filter((project) => project !== featured);

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Work"
          title="Selected"
          accent="Projects"
          description="Production systems, side projects, and experiments — each built to solve a real problem end to end."
        />

        <div className="mt-16 space-y-6">
          <FeaturedProject project={featured} />

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {rest.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
