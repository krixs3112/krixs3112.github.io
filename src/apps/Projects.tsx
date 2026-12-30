import { useState } from "react";
import { motion } from "motion/react";
import { profile, type Project } from "../data";
import { Reveal, Chips, Links } from "./Reveal";

const TBA = <p className="muted tba">Details to be added.</p>;

export default function Projects({ open, setOpen }: { open?: string | null; setOpen?: (n: string | null) => void }) {
  const [filter, setFilter] = useState("All");
  const industries = ["All", ...new Set(profile.projects.map((p) => p.industry))];
  const project = profile.projects.find((p) => p.name === open);
  if (project) return <ProjectDetails p={project} onBack={() => setOpen?.(null)} />;
  return (
    <>
      <div className="filters" role="group" aria-label="Filter by industry">
        {industries.map((i) => <button key={i} aria-pressed={i === filter} onClick={() => setFilter(i)}>{i}</button>)}
      </div>
      {profile.projects.filter((p) => filter === "All" || p.industry === filter).map((p) => (
        <motion.button key={p.name} layoutId={p.name} className="card project" style={{ "--c": p.color } as React.CSSProperties} whileTap={{ scale: 0.97 }} onClick={() => setOpen?.(p.name)}>
          <i aria-hidden>{p.name[0].toUpperCase()}</i>
          <span><b>{p.name}</b><small>{p.industry}</small></span>
          <p>{p.description}</p>
        </motion.button>
      ))}
    </>
  );
}

function ProjectDetails({ p, onBack }: { p: Project; onBack: () => void }) {
  return (
    <>
      <motion.div layoutId={p.name} className="card hero-project" style={{ "--c": p.color } as React.CSSProperties}>
        <small>{p.industry}</small><h3>{p.name}</h3><p>{p.description}</p>
      </motion.div>
      <Reveal><h4>My role</h4>{p.role ? <p>{p.role}</p> : TBA}</Reveal>
      <Reveal><h4>Technologies</h4><Chips items={p.tech} /></Reveal>
      <Reveal><h4>Key features</h4><ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul></Reveal>
      <Reveal><h4>Engineering challenges</h4>{p.challenges.length ? <ul>{p.challenges.map((f) => <li key={f}>{f}</li>)}</ul> : TBA}</Reveal>
      <Reveal><h4>Screenshots and links</h4>
        {!p.github && !p.live && !p.links.length && <p className="muted tba">No screenshots or public links added yet.</p>}
        <Links items={p.links} />
        {p.github && <a className="btn" href={p.github} target="_blank" rel="noreferrer">View on GitHub</a>}
        {p.live && <a className="btn" href={p.live} target="_blank" rel="noreferrer">Open live app</a>}
      </Reveal>
      <button className="btn ghost" onClick={onBack}>All projects</button>
    </>
  );
}
