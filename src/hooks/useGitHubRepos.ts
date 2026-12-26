import { useEffect, useState } from 'react'
import { PROFILE } from '../data/profile'
import { PROJECTS } from '../data/projects'

export interface PublicRepo {
  name: string
  description: string
  language: string
  htmlUrl: string
  homepage?: string | null
  stars: number
  forks: number
  updatedAt?: string
}

const FALLBACK_REPOS: PublicRepo[] = PROJECTS.map((p) => ({
  name: p.repoName,
  description: p.shortDescription,
  language: p.slug === 'smart-banking-system' ? 'C++ / HTML' : 'Python / C++',
  htmlUrl: p.githubUrl,
  homepage: p.liveUrl ?? null,
  stars: 0,
  forks: 0,
}))

interface GitHubApiRepo {
  name: string
  description: string | null
  language: string | null
  html_url: string
  homepage: string | null
  stargazers_count: number
  forks_count: number
  updated_at: string
  fork: boolean
}

export function useGitHubRepos() {
  const [repos, setRepos] = useState<PublicRepo[]>(FALLBACK_REPOS)
  const [source, setSource] = useState<'curated' | 'live'>('curated')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()
    const username = PROFILE.profiles.github.username

    async function load() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${username}/repos?sort=updated&per_page=12`,
          {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          },
        )
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data = (await res.json()) as GitHubApiRepo[]
        const filtered = data
          .filter((r) => !r.fork && r.name.toLowerCase() !== username.toLowerCase())
          .map((r) => ({
            name: r.name,
            description: r.description ?? 'Public repository on GitHub.',
            language: r.language ?? 'Code',
            htmlUrl: r.html_url,
            homepage: r.homepage,
            stars: r.stargazers_count,
            forks: r.forks_count,
            updatedAt: r.updated_at,
          }))
        if (filtered.length > 0) {
          setRepos(filtered)
          setSource('live')
        }
      } catch {
        // Silently retain curated verified repositories when API is rate-limited or offline
      } finally {
        setLoading(false)
      }
    }

    void load()
    return () => controller.abort()
  }, [])

  return { repos, source, loading }
}
