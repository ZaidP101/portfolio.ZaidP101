import { fetchGitHubStats, fetchContributionCalendar } from "@/lib/github";
import { GitHubStatsClient } from "./GitHubStatsClient";

export async function GitHubStats() {
  const [stats, contributions] = await Promise.all([
    fetchGitHubStats(),
    fetchContributionCalendar(),
  ]);

  return (
    <GitHubStatsClient stats={stats} contributions={contributions} />
  );
}
