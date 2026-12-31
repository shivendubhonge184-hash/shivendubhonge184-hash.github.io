import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  GitFork,
  Github,
  RefreshCw,
  Star,
  TerminalSquare,
} from 'lucide-react';
import {
  IDENTITY,
  VERIFIED_GITHUB_FALLBACK,
  type GitHubProfileSummary,
  type GitHubRepoSummary,
} from '../data/portfolio';

export function GitHubActivity() {
  const [profile, setProfile] = useState<GitHubProfileSummary>(
    VERIFIED_GITHUB_FALLBACK.profile
  );
  const [repos, setRepos] = useState<GitHubRepoSummary[]>(VERIFIED_GITHUB_FALLBACK.repos);
  const [syncState, setSyncState] = useState<'verified' | 'live' | 'syncing'>('verified');

  const fetchLiveGitHub = async () => {
    setSyncState('syncing');
    try {
      const [profileRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${IDENTITY.handle}`),
        fetch(
          `https://api.github.com/users/${IDENTITY.handle}/repos?sort=updated&per_page=10`
        ),
      ]);

      if (!profileRes.ok || !reposRes.ok) {
        setSyncState('verified');
        return;
      }

      const profileJson = (await profileRes.json()) as GitHubProfileSummary;
      const reposJson = (await reposRes.json()) as GitHubRepoSummary[];

      if (profileJson?.login) setProfile(profileJson);
      if (Array.isArray(reposJson) && reposJson.length > 0) setRepos(reposJson);
      setSyncState('live');
    } catch {
      setSyncState('verified');
    }
  };

  useEffect(() => {
    void fetchLiveGitHub();
  }, []);

  return (
    <section id="github" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55 }}
          >
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-emerald-400">
              05 // GitHub Activity
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#f0f6fc] sm:text-4xl">
              Public repositories &amp; profile telemetry.
            </h2>
          </motion.div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#0c1014] px-3 py-1.5 font-mono text-[11px] text-[#8d9ba8]">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  syncState === 'live'
                    ? 'bg-emerald-400'
                    : syncState === 'syncing'
                      ? 'bg-amber-400 animate-pulse'
                      : 'bg-emerald-400/70'
                }`}
              />
              {syncState === 'live'
                ? 'Live GitHub API'
                : syncState === 'syncing'
                  ? 'Syncing...'
                  : 'Verified Snapshot'}
            </span>
            <button
              type="button"
              onClick={() => void fetchLiveGitHub()}
              aria-label="Refresh GitHub activity"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0c1014] text-[#8d9ba8] transition-colors hover:border-emerald-400/40 hover:text-emerald-300"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${syncState === 'syncing' ? 'animate-spin' : ''}`}
              />
            </button>
          </div>
        </div>

        {/* Telemetry Summary Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 gap-4 lg:grid-cols-12"
        >
          <div className="rounded-2xl border border-white/[0.07] bg-[#0c1014] p-5 lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#667584]">
              Handle
            </p>
            <p className="mt-2 font-mono text-sm font-semibold text-emerald-300 sm:text-base">
              @{profile.login}
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4 lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.07] bg-[#0c1014] p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#667584]">
                Public Repos
              </p>
              <p className="mt-2 font-display text-2xl font-bold text-[#f0f6fc]">
                {profile.public_repos}
              </p>
            </div>
            <div className="rounded-2xl border border-white/[0.07] bg-[#0c1014] p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#667584]">
                Followers
              </p>
              <p className="mt-2 font-display text-2xl font-bold text-[#f0f6fc]">
                {profile.followers}
              </p>
            </div>
            <div className="rounded-2xl border border-white/[0.07] bg-[#0c1014] p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#667584]">
                Following
              </p>
              <p className="mt-2 font-display text-2xl font-bold text-[#f0f6fc]">
                {profile.following}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Public Repositories List */}
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {repos.map((repo, idx) => (
            <motion.a
              key={repo.name}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0c1014] p-5 transition-all hover:border-emerald-400/35 hover:bg-[#0f151b]"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <TerminalSquare className="h-4 w-4 text-emerald-400" />
                    <h3 className="font-mono text-sm font-semibold text-[#f0f6fc] transition-colors group-hover:text-emerald-300">
                      {repo.name}
                    </h3>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#667584] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-300" />
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#8b98a5]">
                  {repo.description || 'Public GitHub repository.'}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/[0.06] pt-3.5 font-mono text-xs text-[#738290]">
                {repo.language && (
                  <span className="inline-flex items-center gap-1.5 text-[#b6c3cf]">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    {repo.language}
                  </span>
                )}
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 text-emerald-400/80" />
                  {repo.stargazers_count}
                </span>
                <span className="inline-flex items-center gap-1">
                  <GitFork className="h-3.5 w-3.5" />
                  {repo.forks_count}
                </span>
                {repo.license?.spdx_id && (
                  <span className="ml-auto rounded border border-white/[0.08] bg-white/[0.02] px-2 py-0.5 text-[10px]">
                    {repo.license.spdx_id}
                  </span>
                )}
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href={IDENTITY.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-[#0c1116] px-5 py-2.5 font-mono text-xs text-[#dce5ec] transition-all hover:border-emerald-400/45 hover:text-emerald-300"
          >
            <Github className="h-4 w-4" />
            Explore Full GitHub Profile
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
