"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { AnimatedNumber } from "@/components/AnimatedNumber";
import { GitHubHeatmap } from "./GitHubHeatmap";
import type { GitHubStats, ContributionDay } from "@/lib/github";
import { Calendar, Code2, GitFork, Globe, Star } from "lucide-react";

interface Props {
  stats: GitHubStats;
  contributions: ContributionDay[];
}

export function GitHubStatsClient({ stats, contributions }: Props) {
  const totalContributions = contributions.reduce((sum, day) => sum + day.count, 0);
  const topLanguages = Object.entries(stats.languages)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 6);
  const maxLanguageCount = Math.max(1, ...topLanguages.map(([, count]) => count));

  const metrics = [
    { icon: Globe, value: stats.totalRepos, label: "Repositories" },
    { icon: Star, value: stats.totalStars, label: "Stars" },
    { icon: GitFork, value: stats.totalForks, label: "Forks" },
    { icon: Calendar, value: totalContributions, label: "Contributions" },
  ];

  return (
    <section id="github" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="GitHub"
          title="Open source"
          accent="activity"
          description="A year of commits, pull requests, and the languages I keep coming back to."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07, duration: 0.45 }}
                className="glass-card card-lift rounded-2xl p-5"
              >
                <Icon className="h-5 w-5 text-primary" />
                <div className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                  <AnimatedNumber value={metric.value} />
                </div>
                <div className="mt-1 text-xs text-muted-foreground sm:text-sm">
                  {metric.label}
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="glass-card mt-6 rounded-2xl p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="flex items-center gap-2 text-base font-semibold">
              <Calendar className="h-4 w-4 text-primary" />
              Contribution calendar
            </h3>
            <span className="text-xs text-muted-foreground">
              Last 12 months · {totalContributions.toLocaleString()} contributions
            </span>
          </div>
          <div className="mt-5 overflow-x-auto pb-1">
            <GitHubHeatmap contributions={contributions} />
          </div>
        </motion.div>

        {topLanguages.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="glass-card mt-6 rounded-2xl p-5 sm:p-6"
          >
            <h3 className="flex items-center gap-2 text-base font-semibold">
              <Code2 className="h-4 w-4 text-primary" />
              Top languages
            </h3>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {topLanguages.map(([language, count]) => (
                <div key={language}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-foreground">{language}</span>
                    <span className="text-xs text-muted-foreground">
                      {count} {count === 1 ? "repo" : "repos"}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(count / maxLanguageCount) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full bg-gradient-to-r from-primary to-accent-2"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
