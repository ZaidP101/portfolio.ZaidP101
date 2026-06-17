"use client";

import { motion } from "framer-motion";
import { ContributionDay } from "@/lib/github";

interface GitHubHeatmapProps {
  contributions: ContributionDay[];
  className?: string;
}

const LEVEL_COLORS_CLASS = [
  "bg-zinc-200 dark:bg-zinc-800",
  "bg-green-300 dark:bg-green-900/30",
  "bg-green-400 dark:bg-green-800/50",
  "bg-green-500 dark:bg-green-700/70",
  "bg-green-600 dark:bg-green-600",
];

const LEVEL_COLORS_HEX = [
  "#e4e4e7",
  "#86efac",
  "#4ade80",
  "#22c55e",
  "#16a34a",
];

export function GitHubHeatmap({ contributions, className }: GitHubHeatmapProps) {
  const today = new Date();
  const startDate = new Date(today);
  startDate.setFullYear(today.getFullYear() - 1);
  startDate.setDate(startDate.getDate() - startDate.getDay());

  const weeks: ContributionDay[][] = [];
  let currentWeek: ContributionDay[] = [];

  const contribMap = new Map(contributions.map((d) => [d.date, d]));

  for (let d = new Date(startDate); d <= today; d.setDate(d.getDate() + 1)) {
    const dateStr = d.toISOString().split("T")[0];
    const contrib = contribMap.get(dateStr) || { date: dateStr, count: 0, level: 0 };
    currentWeek.push(contrib);

    if (d.getDay() === 6 || d >= today) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }

  const monthLabels = weeks
    .filter((_, i) => i % 4 === 0)
    .map((week) => {
      const date = new Date(week[0].date);
      return date.toLocaleString("default", { month: "short" });
    });

  return (
    <div className={className}>
      <div className="flex items-start gap-4">
        <div className="flex flex-col gap-1.5 text-[10px] text-muted-foreground select-none">
          {["Sun", "", "Tue", "", "Thu", "", "Sat"].map((day, i) => (
            <div key={day} className="h-6 flex items-end" style={{ height: "11px" }}>
              {day && <span>{day}</span>}
            </div>
          ))}
        </div>
        <div className="flex gap-1">
          {weeks.map((week, weekIndex) => (
            <motion.div
              key={weekIndex}
              className="flex flex-col gap-1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: weekIndex * 0.02, duration: 0.3 }}
            >
              {week.map((day, dayIndex) => (
                <motion.div
                  key={day.date}
                  className="w-2.5 h-2.5 rounded-[2px] transition-colors"
                    style={{
                      backgroundColor: LEVEL_COLORS_HEX[day.level],
                    }}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: weekIndex * 0.02 + dayIndex * 0.01, type: "spring", stiffness: 500 }}
                  whileHover={{ scale: 2.5, zIndex: 10 }}
                >
                  <div className="absolute invisible group-hover:visible" />
                </motion.div>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2 mt-4 text-xs text-muted-foreground">
        <span>Less</span>
        <div className="flex gap-1">
          {LEVEL_COLORS_CLASS.map((color, i) => (
            <div key={i} className={`w-3 h-3 rounded-[2px] ${color}`} />
          ))}
        </div>
        <span>More</span>
      </div>
    </div>
  );
}