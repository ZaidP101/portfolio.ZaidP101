"use client";

import { motion } from "framer-motion";
import { ContributionDay } from "@/lib/github";

interface GitHubHeatmapProps {
  contributions: ContributionDay[];
  className?: string;
}

const LEVEL_CLASSES = [
  "bg-secondary",
  "bg-primary/20",
  "bg-primary/40",
  "bg-primary/65",
  "bg-primary",
];

export function GitHubHeatmap({ contributions, className }: GitHubHeatmapProps) {
  const today = new Date();
  const startDate = new Date(today);
  startDate.setFullYear(today.getFullYear() - 1);
  startDate.setDate(startDate.getDate() - startDate.getDay());

  const weeks: ContributionDay[][] = [];
  let currentWeek: ContributionDay[] = [];

  const contribMap = new Map(contributions.map((day) => [day.date, day]));

  for (let day = new Date(startDate); day <= today; day.setDate(day.getDate() + 1)) {
    const dateStr = day.toISOString().split("T")[0];
    const contribution =
      contribMap.get(dateStr) || { date: dateStr, count: 0, level: 0 };
    currentWeek.push(contribution);

    if (day.getDay() === 6 || day >= today) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }

  return (
    <div className={`mx-auto w-fit ${className ?? ""}`}>
      <div className="flex items-start gap-2">
        <div className="flex shrink-0 flex-col gap-1 pt-0.5 text-[10px] text-muted-foreground select-none">
          {["Sun", "", "Tue", "", "Thu", "", "Sat"].map((label, index) => (
            <div key={index} className="flex h-3.5 items-center">
              {label}
            </div>
          ))}
        </div>

        <div className="flex gap-1">
          {weeks.map((week, weekIndex) => (
            <div key={weekIndex} className="flex flex-col gap-1">
              {week.map((day, dayIndex) => (
                <motion.div
                  key={day.date}
                  title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`}
                  className={`h-3.5 w-3.5 rounded-[2px] transition-colors ${LEVEL_CLASSES[day.level]}`}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    delay: Math.min(weekIndex * 0.012 + dayIndex * 0.006, 0.5),
                    type: "spring",
                    stiffness: 500,
                  }}
                  whileHover={{ scale: 2.2, zIndex: 10 }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
        <span>Less</span>
        <div className="flex gap-1">
          {LEVEL_CLASSES.map((color, index) => (
            <div key={index} className={`h-3.5 w-3.5 rounded-[2px] ${color}`} />
          ))}
        </div>
        <span>More</span>
      </div>
    </div>
  );
}
