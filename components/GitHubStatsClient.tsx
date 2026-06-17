"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GitHubHeatmap } from "./GitHubHeatmap";
import type { GitHubStats, ContributionDay } from "@/lib/github";
import { Globe, Star, GitFork, Code2, Calendar } from "lucide-react";

interface Props {
  stats: GitHubStats;
  contributions: ContributionDay[];
}

export function GitHubStatsClient({ stats, contributions }: Props) {
  const totalContributions = contributions.reduce((sum, d) => sum + d.count, 0);
  const topLanguages = Object.entries(stats.languages)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 6);

  return (
    <section id="github" className="relative py-24 overflow-hidden">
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
            GitHub
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            GitHub{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Statistics
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My open source activity and contribution history over the past year.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Globe, value: stats.totalRepos, label: "Repositories" },
            { icon: Star, value: stats.totalStars, label: "Stars" },
            { icon: GitFork, value: stats.totalForks, label: "Forks" },
            { icon: Calendar, value: totalContributions, label: "Contributions" },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
            >
              <Card className="text-center hover:border-primary/50 transition-all duration-300">
                <CardContent className="p-6">
                  <item.icon className="w-6 h-6 mx-auto text-primary mb-2" />
                  <div className="text-2xl font-bold">{item.value}</div>
                  <div className="text-sm text-muted-foreground">{item.label}</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <Card className="hover:border-primary/50 transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calendar className="w-5 h-5 text-primary" />
                Contribution Calendar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <GitHubHeatmap contributions={contributions} className="overflow-x-auto pb-2" />
            </CardContent>
          </Card>
        </motion.div>

        {topLanguages.length > 0 && (
          <motion.div
            className="mt-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <Card className="hover:border-primary/50 transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Code2 className="w-5 h-5 text-primary" />
                  Top Languages
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {topLanguages.map(([lang, count]) => (
                    <Badge key={lang} variant="secondary" className="px-3 py-1.5 text-sm">
                      {lang}
                      <span className="ml-1.5 text-muted-foreground">{count}</span>
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </section>
  );
}
