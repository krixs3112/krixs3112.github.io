import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { profile } from "../data";
import { Reveal, Links } from "./Reveal";

export default function Experience() {
  const [open, setOpen] = useState<string>(profile.experience[0].company);
  return (
    <div className="timeline">
      {profile.experience.map((x) => (
        <Reveal key={x.company} className="card stop">
          <button aria-expanded={open === x.company} onClick={() => setOpen(open === x.company ? "" : x.company)}>
            <small>{x.dates}{x.place && ` · ${x.place}`}</small><b>{x.role}</b><span>{x.company}</span>
          </button>
          <AnimatePresence initial={false}>
            {open === x.company && (
              <motion.div className="fold" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                {x.summary ? <p>{x.summary}</p> : <p className="muted tba">Responsibilities and highlights to be added.</p>}
                <ul>{x.points.map((t) => <li key={t}>{t}</li>)}</ul>
                <Links items={x.links} />
              </motion.div>
            )}
          </AnimatePresence>
        </Reveal>
      ))}
    </div>
  );
}
