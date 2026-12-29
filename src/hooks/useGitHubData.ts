import { useEffect, useState } from 'react';
import type {
  ContributionCalendarData,
  ContributionDay,
  GitHubProfileSummary,
  GitHubRepo,
} from '../types/portfolio';

interface RawGitHubUser {
  login: string;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
}

interface RawGitHubRepo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  updated_at: string;
  fork: boolean;
}

interface RawContributionsResponse {
  total?: Record<string, number>;
  contributions?: Array<{
    date: string;
    count: number;
    level: number;
  }>;
}

interface CachedReposPayload {
  timestamp: number;
  profile: GitHubProfileSummary;
  repos: GitHubRepo[];
}

interface CachedCalendarPayload {
  timestamp: number;
  calendar: ContributionCalendarData;
}

export interface GitHubState {
  reposStatus: 'loading' | 'success' | 'rate_limited' | 'error';
  profile: GitHubProfileSummary | null;
  repos: GitHubRepo[];
  reposError: string | null;
  calendarStatus: 'loading' | 'success' | 'error';
  calendar: ContributionCalendarData | null;
}

const CACHE_TTL_MS = 15 * 60 * 1000;

function readJsonCache<T extends { timestamp: number }>(key: string): T | null {
  try {
    const raw = window.sessionStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as T;
    if (Date.now() - parsed.timestamp > CACHE_TTL_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeJsonCache(key: string, payload: unknown): void {
  try {
    window.sessionStorage.setItem(key, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or private-mode errors.
  }
}

function normalizeLevel(value: number): ContributionDay['level'] {
  if (value <= 0) return 0;
  if (value === 1) return 1;
  if (value === 2) return 2;
  if (value === 3) return 3;
  return 4;
}

/**
 * Fetches:
 * 1) Public GitHub profile & repositories via official GitHub REST API (no token).
 * 2) Actual public GitHub contribution calendar via public CORS-enabled
 *    github-contributions-api.jogruber.de/v4 endpoint (no token, no fake events).
 */
export function useGitHubData(username: string): GitHubState {
  const [state, setState] = useState<GitHubState>({
    reposStatus: 'loading',
    profile: null,
    repos: [],
    reposError: null,
    calendarStatus: 'loading',
    calendar: null,
  });

  useEffect(() => {
    const reposCacheKey = `gh_repos_v2_${username.toLowerCase()}`;
    const calendarCacheKey = `gh_calendar_v2_${username.toLowerCase()}`;
    const cachedRepos = readJsonCache<CachedReposPayload>(reposCacheKey);
    const cachedCalendar = readJsonCache<CachedCalendarPayload>(calendarCacheKey);

    if (cachedRepos) {
      setState((prev) => ({
        ...prev,
        reposStatus: 'success',
        profile: cachedRepos.profile,
        repos: cachedRepos.repos,
        reposError: null,
      }));
    }

    if (cachedCalendar) {
      setState((prev) => ({
        ...prev,
        calendarStatus: 'success',
        calendar: cachedCalendar.calendar,
      }));
    }

    if (cachedRepos && cachedCalendar) return;

    const controller = new AbortController();
    const { signal } = controller;

    async function loadRepos() {
      if (cachedRepos) return;
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
            signal,
            headers: { Accept: 'application/vnd.github+json' },
          }),
          fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`,
            {
              signal,
              headers: { Accept: 'application/vnd.github+json' },
            },
          ),
        ]);

        if (
          userRes.status === 403 ||
          userRes.status === 429 ||
          reposRes.status === 403 ||
          reposRes.status === 429
        ) {
          setState((prev) => ({
            ...prev,
            reposStatus: 'rate_limited',
            reposError:
              'GitHub public API rate limit reached. Live repository data will resume shortly.',
          }));
          return;
        }

        if (!userRes.ok || !reposRes.ok) {
          throw new Error(`GitHub API returned ${userRes.status}/${reposRes.status}`);
        }

        const rawUser = (await userRes.json()) as RawGitHubUser;
        const rawRepos = (await reposRes.json()) as RawGitHubRepo[];

        const profile: GitHubProfileSummary = {
          login: rawUser.login,
          avatarUrl: rawUser.avatar_url,
          htmlUrl: rawUser.html_url,
          publicRepos: rawUser.public_repos,
          followers: rawUser.followers,
        };

        const repos: GitHubRepo[] = rawRepos
          .filter((repo) => !repo.fork)
          .map((repo) => ({
            id: repo.id,
            name: repo.name,
            description: repo.description,
            language: repo.language,
            stargazersCount: repo.stargazers_count,
            forksCount: repo.forks_count,
            htmlUrl: repo.html_url,
            updatedAt: repo.updated_at,
          }));

        writeJsonCache(reposCacheKey, { timestamp: Date.now(), profile, repos });
        setState((prev) => ({
          ...prev,
          reposStatus: 'success',
          profile,
          repos,
          reposError: null,
        }));
      } catch (err) {
        if (signal.aborted) return;
        const msg =
          err instanceof Error ? err.message : 'Unable to reach GitHub API right now.';
        setState((prev) => ({
          ...prev,
          reposStatus: 'error',
          reposError: msg,
        }));
      }
    }

    async function loadCalendar() {
      if (cachedCalendar) return;
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
          { signal },
        );
        if (!res.ok) {
          throw new Error(`Contribution calendar API returned ${res.status}`);
        }
        const data = (await res.json()) as RawContributionsResponse;
        const rawDays = data.contributions;
        if (!Array.isArray(rawDays) || rawDays.length === 0) {
          throw new Error('No contribution records returned');
        }

        const contributions: ContributionDay[] = rawDays.map((day) => ({
          date: day.date,
          count: day.count,
          level: normalizeLevel(day.level),
        }));

        const total =
          typeof data.total?.lastYear === 'number'
            ? data.total.lastYear
            : contributions.reduce((sum, day) => sum + day.count, 0);

        const calendar: ContributionCalendarData = { total, contributions };
        writeJsonCache(calendarCacheKey, { timestamp: Date.now(), calendar });

        setState((prev) => ({
          ...prev,
          calendarStatus: 'success',
          calendar,
        }));
      } catch {
        if (signal.aborted) return;
        setState((prev) => ({
          ...prev,
          calendarStatus: 'error',
          calendar: null,
        }));
      }
    }

    void loadRepos();
    void loadCalendar();

    return () => controller.abort();
  }, [username]);

  return state;
}
