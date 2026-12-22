import { NextResponse } from 'next/server';

export const revalidate = 3600;

export async function GET() {
  const headers = { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' };
  const [publicResponse, starredResponse] = await Promise.all([
    fetch('https://api.github.com/users/Shridipa/repos?type=public&sort=updated&per_page=100', { headers, next: { revalidate: 3600 } }),
    fetch('https://api.github.com/users/Shridipa/starred?per_page=100', { headers, next: { revalidate: 3600 } }),
  ]);
  if (!publicResponse.ok) return NextResponse.json({ error: 'GitHub project feed is temporarily unavailable.' }, { status: 502 });
  const repos = await publicResponse.json();
  const starred = starredResponse.ok ? await starredResponse.json() : [];
  const starredIds = new Set(starred.map((repo: any) => repo.id));
  const projects = repos
    .filter((repo: any) => !repo.fork && !repo.archived)
    .map((repo: any) => ({
      id: repo.id,
      name: repo.name.replace(/[-_]/g, ' '),
      description: repo.description || 'A public project by Shridipa Dhar.',
      url: repo.html_url,
      homepage: repo.homepage || null,
      language: repo.language || null,
      topics: repo.topics || [],
      stars: repo.stargazers_count || 0,
      isStarredByOwner: starredIds.has(repo.id),
      updatedAt: repo.updated_at,
      category: classify(repo),
    }));
  return NextResponse.json({ projects, fetchedAt: new Date().toISOString() }, {
    headers: { 'Cache-Control': 's-maxage=3600, stale-while-revalidate=86400' },
  });
}

function classify(repo: any): string {
  const value = [repo.name, repo.description, ...(repo.topics || []), repo.language].filter(Boolean).join(' ').toLowerCase();
  if (/research|paper|benchmark|experiment|scientific/.test(value)) return 'Research';
  if (/nlp|language|speech|rag|retrieval|llm|transformer|text/.test(value)) return 'NLP & Language AI';
  if (/vision|image|video|detection|segmentation|medical imaging/.test(value)) return 'Computer Vision';
  if (/graph|gnn|networkx|knowledge graph/.test(value)) return 'Graph & Representation Learning';
  if (/machine learning|deep learning|neural|pytorch|tensorflow|scikit|classification|regression|forecast/.test(value)) return 'Machine Learning';
  if (/api|backend|frontend|react|next|typescript|javascript|web|app|platform|dashboard/.test(value)) return 'AI Products & Engineering';
  return 'Other Experiments';
}
