import { SectionTitle } from './common';
import { Github, ArrowUpRight } from 'lucide-react';

async function fetchGitHubData() {
  const [userResponse, reposResponse] = await Promise.all([
    fetch('https://api.github.com/users/Shridipa', { next: { revalidate: 3600 } }),
    fetch('https://api.github.com/users/Shridipa/repos?per_page=100', { next: { revalidate: 3600 } })
  ]);
  if (!userResponse.ok || !reposResponse.ok) return null;
  const user = await userResponse.json();
  const repos = await reposResponse.json();
  const totalStars = repos.reduce((sum: number, repo: any) => sum + (repo.stargazers_count ?? 0), 0);
  const languages = Array.from(new Set(repos.map((repo: any) => repo.language).filter(Boolean))).slice(0, 5);
  return { followers: user.followers, publicRepos: user.public_repos, totalStars, languages };
}

export async function GitHubMetrics() {
  const data = await fetchGitHubData();
  if (!data) return null;
  const stats = [
    { label: 'Public repositories', value: data.publicRepos },
    { label: 'GitHub stars', value: data.totalStars },
    { label: 'Followers', value: data.followers },
    { label: 'Languages', value: data.languages.join(' · ') || 'Python' }
  ];
  return (
    <section id="github" className="github-band w-full px-6 py-16 sm:px-10 lg:px-[8vw]">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionTitle title="An open body of work." subtitle="A live view of the public repositories and tools behind the experiments."/>
          <a href="https://github.com/Shridipa" target="_blank" rel="noreferrer" className="mb-12 inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[.17em] text-primary hover:underline"><Github size={15}/> Explore GitHub <ArrowUpRight size={14}/></a>
        </div>
        <div className="grid grid-cols-2 gap-y-9 border-y border-[#c7cbbb] py-8 md:grid-cols-4">
          {stats.map((stat,index)=><div key={stat.label} className={`px-4 sm:px-7 ${index%2===1?'md:border-l':''} ${index>1?'md:border-l':''}`}><p className="font-sans text-[9px] uppercase tracking-[.18em] text-muted">{stat.label}</p><p className="mt-3 break-words text-3xl text-text sm:text-4xl">{stat.value}</p></div>)}
        </div>
      </div>
    </section>
  );
}
