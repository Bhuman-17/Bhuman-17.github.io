// Pulls public repositories from GitHub into src/data/repos.json before each build.
// Runs in GitHub Actions (daily and on every push). If the API fails, the existing file is kept.
import { writeFileSync, readFileSync } from 'node:fs';

const USER = 'Bhuman-17';
const OUT = new URL('../src/data/repos.json', import.meta.url);
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-sync' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

try {
  const res = await fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`, { headers });
  if (!res.ok) throw new Error(`GitHub API ${res.status}`);
  const data = await res.json();
  // Keep descriptions you wrote by hand when GitHub has none.
  let old = [];
  try { old = JSON.parse(readFileSync(OUT, 'utf8')); } catch {}
  const oldDesc = Object.fromEntries(old.map((r) => [r.name, r.description]));
  const repos = data
    .filter((r) => !r.private)
    .map((r) => ({
      name: r.name,
      description: r.description || oldDesc[r.name] || '',
      language: r.language || '',
      stars: r.stargazers_count,
      pushed_at: r.pushed_at,
      html_url: r.html_url,
      homepage: r.homepage || '',
      fork: r.fork,
    }));
  writeFileSync(OUT, JSON.stringify(repos, null, 2) + '\n');
  console.log(`Synced ${repos.length} repositories from GitHub.`);
} catch (e) {
  console.warn(`GitHub sync skipped: ${e.message}. Using the existing repos.json.`);
}
