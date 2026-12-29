import { motion } from 'framer-motion';
import { ACTIVITY_CONFIG } from '../../data/activity';
import { useGitHubData } from '../../hooks/useGitHubData';
import { Icon } from '../ui/Icon';
import { SectionHeader } from '../ui/SectionHeader';
import { GitHubContributionCalendar } from './GitHubContributionCalendar';

export function ActivitySection() {
  const github = useGitHubData(ACTIVITY_CONFIG.githubUsername);

  const sortedFeaturedRepos = (() => {
    if (github.reposStatus !== 'success') return [];
    const byName = new Map(github.repos.map((r) => [r.name, r]));
    const picked = ACTIVITY_CONFIG.featuredRepoNames
      .map((name) => byName.get(name))
      .filter((r): r is NonNullable<typeof r> => Boolean(r));
    if (picked.length >= 2) return picked.slice(0, 4);
    return github.repos.slice(0, 4);
  })();

  return (
    <motion.section
      id="activity"
      initial={{ opacity: 1, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-24 border-b border-outline"
    >
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 md:gap-6 mb-5 md:mb-10">
        <SectionHeader
          indexLabel="06 // DEVELOPER ACTIVITY"
          title="GITHUB & OPEN SOURCE."
          size="headline-lg"
        />
        <div className="flex flex-wrap items-center gap-3">
          {github.reposStatus === 'success' && github.profile ? (
            <div className="hidden sm:flex items-center gap-2 font-label text-label-sm text-on-surface-variant uppercase">
              <span className="px-3 py-2 rounded bg-surface-container border border-outline tabular-nums">
                {github.profile.publicRepos} REPOS
              </span>
              <span className="px-3 py-2 rounded bg-surface-container border border-outline tabular-nums">
                {github.profile.followers} FOLLOWERS
              </span>
            </div>
          ) : null}
          <a
            href={ACTIVITY_CONFIG.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] md:min-h-0 inline-flex items-center gap-2 px-4 py-2 rounded bg-surface-container border border-outline font-label text-label-sm text-on-surface uppercase hover:border-primary hover:text-primary transition-colors"
          >
            <span>@{ACTIVITY_CONFIG.githubUsername}</span>
            <Icon name="arrow_outward" className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>
      </div>

      <div className="flex flex-col gap-5 md:gap-6">
        {/* Authentic GitHub Contribution Calendar (classic GitHub greens) */}
        <GitHubContributionCalendar
          username={ACTIVITY_CONFIG.githubUsername}
          profileUrl={ACTIVITY_CONFIG.profileUrl}
          status={github.calendarStatus}
          data={github.calendar}
        />

        {/* Public Repositories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {github.reposStatus === 'success' && sortedFeaturedRepos.length > 0 ? (
            sortedFeaturedRepos.map((repo) => (
              <article
                key={repo.id}
                className="group bg-surface-container border border-outline rounded-lg p-4 md:p-5 flex flex-col justify-between gap-3 md:hover:border-primary transition-colors"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-primary uppercase truncate">
                      <Icon name="folder_code" className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">REPO</span>
                    </span>
                    {repo.language ? (
                      <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-on-surface-variant uppercase shrink-0">
                        <span className="w-2 h-2 rounded-full bg-primary" aria-hidden="true" />
                        <span>{repo.language}</span>
                      </span>
                    ) : null}
                  </div>
                  <h3 className="font-title text-title-md text-on-surface break-words">
                    {repo.name}
                  </h3>
                  {repo.description ? (
                    <p className="font-body text-body-sm text-on-surface-variant line-clamp-2">
                      {repo.description}
                    </p>
                  ) : null}
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-outline/60 font-label text-label-sm text-on-surface-variant uppercase">
                  <span className="tabular-nums">
                    ★ {repo.stargazersCount} // ⑂ {repo.forksCount}
                  </span>
                  <a
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary inline-flex items-center gap-1 hover:underline shrink-0"
                  >
                    <span>OPEN</span>
                    <Icon name="arrow_outward" className="w-3 h-3 shrink-0" />
                  </a>
                </div>
              </article>
            ))
          ) : (
            <div className="sm:col-span-2 lg:col-span-4 bg-surface-container border border-dashed border-outline-variant rounded-lg p-5 md:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <div className="inline-flex items-center gap-2">
                  <Icon name="folder_code" className="w-4 h-4 text-primary shrink-0" />
                  <span className="font-label text-label-sm text-primary uppercase">
                    {github.reposStatus === 'loading'
                      ? 'FETCHING REPOSITORIES'
                      : 'DIRECT GITHUB ACCESS'}
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {github.reposStatus === 'loading'
                    ? 'Connecting to the public GitHub REST API...'
                    : github.reposError ??
                      'Live repository metadata could not be loaded right now. Browse public repositories directly on GitHub.'}
                </p>
              </div>
              <a
                href={ACTIVITY_CONFIG.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start sm:self-auto min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded bg-surface-container-low border border-outline font-label text-label-sm text-primary uppercase hover:border-primary transition-colors shrink-0"
              >
                <span>VISIT GITHUB.COM/{ACTIVITY_CONFIG.githubUsername}</span>
                <Icon name="arrow_outward" className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
}
