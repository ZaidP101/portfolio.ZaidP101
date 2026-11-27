const GITHUB_USERNAME = "ZaidP101";
const GITHUB_API = "https://api.github.com";

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  updated_at: string;
  created_at: string;
  pushed_at: string;
}

export interface GitHubStats {
  totalRepos: number;
  totalStars: number;
  totalForks: number;
  totalCommits: number;
  languages: Record<string, number>;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

export async function fetchGitHubRepos(): Promise<GitHubRepo[]> {
  try {
    const response = await fetch(`${GITHUB_API}/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`, {
      headers: {
        Accept: "application/vnd.github.v3+json",
      },
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch repos");
    }

    return response.json();
  } catch (error) {
    console.error("Error fetching GitHub repos:", error);
    return [];
  }
}

export async function fetchGitHubStats(): Promise<GitHubStats> {
  const repos = await fetchGitHubRepos();
  
  const languages: Record<string, number> = {};
  let totalStars = 0;
  let totalForks = 0;

  repos.forEach((repo) => {
    totalStars += repo.stargazers_count;
    totalForks += repo.forks_count;
    if (repo.language) {
      languages[repo.language] = (languages[repo.language] || 0) + 1;
    }
  });

  return {
    totalRepos: repos.length,
    totalStars,
    totalForks,
    totalCommits: 0,
    languages,
  };
}

interface GitHubContributionDay {
  date: string;
  contributionCount: number;
}

interface GitHubContributionWeek {
  contributionDays: GitHubContributionDay[];
}

interface GitHubContributionResponse {
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: {
          weeks?: GitHubContributionWeek[];
        };
      };
    };
  };
}

export async function fetchContributionCalendar(): Promise<ContributionDay[]> {
  try {
    const query = `
      query {
        user(login: "${GITHUB_USERNAME}") {
          contributionsCollection {
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays {
                  date
                  contributionCount
                }
              }
            }
          }
        }
      }
    `;

    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.GITHUB_TOKEN || ""}`,
      },
      body: JSON.stringify({ query }),
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return generateMockContributions();
    }

    const data = (await response.json()) as GitHubContributionResponse;
    const weeks =
      data.data?.user?.contributionsCollection?.contributionCalendar?.weeks ?? [];

    const days: ContributionDay[] = [];
    weeks.forEach((week) => {
      week.contributionDays.forEach((day) => {
        days.push({
          date: day.date,
          count: day.contributionCount,
          level: getContributionLevel(day.contributionCount),
        });
      });
    });

    return days;
  } catch (error) {
    console.error("Error fetching contributions:", error);
    return generateMockContributions();
  }
}

function getContributionLevel(count: number): number {
  if (count === 0) return 0;
  if (count <= 3) return 1;
  if (count <= 6) return 2;
  if (count <= 9) return 3;
  return 4;
}

function generateMockContributions(): ContributionDay[] {
  const days: ContributionDay[] = [];
  const today = new Date();
  const startDate = new Date(today);
  startDate.setFullYear(today.getFullYear() - 1);

  for (let d = new Date(startDate); d <= today; d.setDate(d.getDate() + 1)) {
    const dateStr = d.toISOString().split("T")[0];
    const count = Math.random() > 0.3 ? Math.floor(Math.random() * 10) : 0;
    days.push({
      date: dateStr,
      count,
      level: getContributionLevel(count),
    });
  }

  return days;
}
