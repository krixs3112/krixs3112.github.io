import { useCallback, useEffect, useState } from "react";
import { profile } from "../data";
import { Reveal } from "./Reveal";

type Repo = { id: number; name: string; html_url: string; description: string | null; language: string | null; stargazers_count: number; forks_count: number; pushed_at: string; fork: boolean };
type Event = { created_at: string };
let cache: { repos: Repo[]; events: Event[] } | null = null;

export default function GitHub() {
  const [data, setData] = useState(cache);
  const [error, setError] = useState("");
  const load = useCallback(async () => {
    setError("");
    try {
      const get = async (path: string) => {
        const r = await fetch(`https://api.github.com/users/${profile.github}/${path}`);
        if (!r.ok) throw new Error(r.status === 403 ? "GitHub's rate limit was reached. Try again later." : "GitHub data is unavailable right now.");
        return r.json();
      };
      const [repos, events] = await Promise.all([get("repos?per_page=100&sort=pushed"), get("events/public?per_page=100").catch(() => [])]);
      setData((cache = { repos, events }));
    } catch (e) {
      setError(e instanceof TypeError ? "Couldn't reach GitHub. Check your connection." : (e as Error).message);
    }
  }, []);
  useEffect(() => { if (!cache) load(); }, [load]);

  const profileLink = <a className="btn" href={`https://github.com/${profile.github}`} target="_blank" rel="noreferrer">Open github.com/{profile.github}</a>;
  if (error) return <div className="card center" role="alert"><p>{error}</p><button className="btn ghost" onClick={load}>Retry</button>{profileLink}</div>;
  if (!data) return <div aria-busy="true" aria-label="Loading GitHub data">{[1, 2, 3].map((i) => <div key={i} className="card skeleton" />)}</div>;

  const own = data.repos.filter((r) => !r.fork);
  const langs = Object.entries(own.reduce<Record<string, number>>((m, r) => (r.language ? { ...m, [r.language]: (m[r.language] ?? 0) + 1 } : m), {})).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const days = Array.from({ length: 56 }, (_, i) => new Date(Date.now() - (55 - i) * 864e5).toISOString().slice(0, 10));
  const counts = days.map((d) => data.events.filter((e) => e.created_at.startsWith(d)).length);
  return (
    <>
      <Reveal className="card center"><h3>@{profile.github}</h3><p>{data.repos.length} public repositories</p>{profileLink}</Reveal>
      <Reveal><h4>Recent public activity</h4>
        <div className="heat" role="img" aria-label={`${counts.reduce((a, b) => a + b, 0)} public events in the last 8 weeks`}>
          {counts.map((c, i) => <i key={days[i]} title={`${days[i]}: ${c}`} style={{ opacity: c ? Math.min(1, 0.4 + c / 6) : 0.12 }} />)}
        </div>
        <p className="muted">Public events, last 8 weeks. GitHub may return only recent ones.</p>
      </Reveal>
      {langs.length > 0 && <Reveal><h4>Most-used languages</h4>{langs.map(([l, n]) => <div className="lang" key={l}><span>{l}</span><i><b style={{ width: `${(n / own.length) * 100}%` }} /></i><small>{n} repos</small></div>)}</Reveal>}
      {own.slice(0, 8).map((r) => (
        <Reveal key={r.id}><a className="repo" href={r.html_url} target="_blank" rel="noreferrer"><b>{r.name}</b>{r.description && <span>{r.description}</span>}
          <small>{[r.language, `★ ${r.stargazers_count}`, `${r.forks_count} forks`, new Date(r.pushed_at).toLocaleDateString([], { month: "short", year: "numeric" })].filter(Boolean).join(" · ")}</small></a></Reveal>
      ))}
      {own.length === 0 && <p className="muted">No public repositories to show.</p>}
    </>
  );
}
