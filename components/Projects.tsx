"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import {
  ExternalLink,
  Globe,
  Star,
  GitFork,
  FileText,
  Dumbbell,
  ListTodo,
  MessageSquareReply,
  Download,
} from "lucide-react";

const projects = [
  {
    title: "DocuMate",
    description:
      "An intelligent documentation automation platform that auto-generates and maintains READMEs, Dockerfiles, .env examples, and .gitignore by analyzing your codebase via Git, with AI-powered suggestions from Google Gemini.",
    icon: FileText,
    tech: ["Spring Boot", "React", "PostgreSQL", "JGit", "Gemini API"],
    github: "https://github.com/ZaidP101/DocuMate",
    stars: 2,
    forks: 0,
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
      "AI-powered email assistant that generates contextual, professional replies via Gemini API with tone/style customization. Includes a Chrome extension with a 'Generate with AI' button for seamless Gmail integration.",
    icon: MessageSquareReply,
    tech: ["Java", "Spring Boot", "React", "Gemini API", "Chrome Extension", "Python", "FastAPI"],
    github: "https://github.com/ZaidP101/Smart-Email-Reply-Assistant",
    downloadUrl: "/flashmail-2.0.xpi",
    stars: 0,
    forks: 0,
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0] & { firefoxDownload?: string; downloadUrl?: string };
  index: number;
}) {
  const Icon = project.icon;
  const isFlashmail = project.title === "flashmail.ai";
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.5 }}
    >
      <Card className="group h-full hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
        <CardContent className="p-6 flex flex-col h-full">
          <div className="flex items-start justify-between mb-4">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 group-hover:from-primary/20 group-hover:to-accent/20 transition-all duration-300">
              {isFlashmail ? (
                <Image
                  src="/flashmail-icon.png"
                  alt="flashmail.ai"
                  width={24}
                  height={24}
                  className="w-6 h-6"
                />
              ) : (
                <Icon className="w-6 h-6 text-primary" />
              )}
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Star className="w-4 h-4" />
                {project.stars}
              </span>
              <span className="flex items-center gap-1">
                <GitFork className="w-4 h-4" />
                {project.forks}
              </span>
            </div>
          </div>

          <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tech.map((t) => (
              <Badge key={t} variant="secondary" className="text-xs">
                {t}
              </Badge>
            ))}
          </div>

          {project.downloadUrl && (
            <Button variant="default" size="sm" asChild className="w-full mb-2">
              <a
                href={project.downloadUrl}
                className="flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Extension (.xpi)
              </a>
            </Button>
          )}

          {project.firefoxDownload && (
            <Button variant="default" size="sm" asChild className="w-full mb-2">
              <a
                href={project.firefoxDownload}
                className="flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Install for Firefox
              </a>
            </Button>
          )}

          <Button variant="outline" size="sm" asChild className="w-full">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <Globe className="w-4 h-4" />
              View on GitHub
              <ExternalLink className="w-3 h-3 ml-auto" />
            </a>
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative py-24 overflow-hidden">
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
            Projects
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Featured{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A collection of projects showcasing my expertise in full-stack
            development, microservices architecture, and AI integration.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
