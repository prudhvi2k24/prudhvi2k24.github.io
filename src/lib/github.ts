export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  updated_at: string;
  fork: boolean;
}

export const LANGUAGE_COLORS: Record<string, string> = {
  Python: "#3572A5",
  JavaScript: "#f1e05a",
  TypeScript: "#2b7489",
  Java: "#b07219",
  Go: "#00ADD8",
  Rust: "#dea584",
  "Jupyter Notebook": "#DA5B0B",
  Shell: "#89e051",
  HTML: "#e34c26",
  CSS: "#563d7c",
  R: "#198CE7",
  Scala: "#c22d40",
  Kotlin: "#A97BFF",
};

export async function fetchGitHubRepos(username: string): Promise<GitHubRepo[]> {
  const res = await fetch(
    `https://api.github.com/users/${username}/repos?sort=updated&per_page=30&type=owner`,
    { headers: { Accept: "application/vnd.github.v3+json" } }
  );
  if (!res.ok) throw new Error(`GitHub API ${res.status}`);
  const repos: GitHubRepo[] = await res.json();
  return repos
    .filter((r) => !r.fork && r.description)
    .sort((a, b) => b.stargazers_count - a.stargazers_count);
}
