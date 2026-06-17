"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  GraduationCap,
  Briefcase,
  MapPin,
  Calendar,
  Building2,
  BookOpen,
  Award,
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

function ExperienceCard({
  experience: exp,
  index,
}: {
  experience: (typeof experience)[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2, duration: 0.5 }}
    >
      <Card className="group hover:border-primary/50 transition-all duration-300">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-foreground">
                  {exp.role}
                </h3>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Building2 className="w-4 h-4" />
                  <span>{exp.company}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground shrink-0">
              <Calendar className="w-4 h-4" />
              <span>{exp.period}</span>
            </div>
          </div>
          <p className="text-muted-foreground text-sm mb-4">
            {exp.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {exp.technologies.map((tech) => (
              <Badge key={tech} variant="secondary" className="text-xs">
                {tech}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function EducationCard({
  edu,
  index,
}: {
  edu: (typeof education)[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2, duration: 0.5 }}
    >
      <Card className="group hover:border-primary/50 transition-all duration-300">
        <CardContent className="p-6">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-accent/10 text-accent">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-semibold text-lg text-foreground">
                    {edu.degree}
                  </h3>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <BookOpen className="w-4 h-4" />
                    <span>{edu.institution}</span>
                  </div>
                </div>
                <span className="text-sm text-muted-foreground shrink-0">
                  {edu.period}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">
                  {edu.score}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function AboutExperience() {
  return (
    <section id="about" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Badge variant="outline" className="mb-4 px-4 py-1.5 text-sm">
            About Me
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Background &{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Full Stack Developer from Mumbai with a passion for building scalable
            applications. Currently pursuing MCA at GNIMS with a focus on modern
            web technologies and AI/ML integration.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <motion.div
              className="flex items-center gap-3 mb-8"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <div className="p-2 rounded-lg bg-primary/10">
                <Briefcase className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold">Experience</h3>
            </motion.div>
            <div className="space-y-6">
              {experience.map((exp, i) => (
                <ExperienceCard key={exp.company} experience={exp} index={i} />
              ))}
            </div>
          </div>

          <div>
            <motion.div
              className="flex items-center gap-3 mb-8"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <div className="p-2 rounded-lg bg-accent/10">
                <GraduationCap className="w-5 h-5 text-accent" />
              </div>
              <h3 className="text-2xl font-semibold">Education</h3>
            </motion.div>
            <div className="space-y-6">
              {education.map((edu, i) => (
                <EducationCard key={edu.institution} edu={edu} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
