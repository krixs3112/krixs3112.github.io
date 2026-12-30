import { lazy, Suspense, useState } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ArrowLeft } from "lucide-react";
import { APPS } from "./apps-meta";
import type { AppId, OS } from "../data";

const views = {
  about: lazy(() => import("../apps/About")),
  projects: lazy(() => import("../apps/Projects")),
  experience: lazy(() => import("../apps/Experience")),
  skills: lazy(() => import("../apps/Skills")),
  github: lazy(() => import("../apps/GitHub")),
  contact: lazy(() => import("../apps/Contact")),
};

export function AppWindow({ id, os, project, setProject, onBack }: { id: AppId; os: OS; project: string | null; setProject: (p: string | null) => void; onBack: () => void }) {
  const View = views[id] as React.ComponentType<{ open?: string | null; setOpen?: (p: string | null) => void }>;
  const [scrolled, setScrolled] = useState(false);
  const title = project ?? APPS[id].title;
  const anim = os === "ios"
    ? { initial: { scale: 0.3, opacity: 0 }, animate: { scale: 1, opacity: 1 }, exit: { scale: 0.3, opacity: 0 } }
    : { initial: { y: 90, opacity: 0, scale: 0.94 }, animate: { y: 0, opacity: 1, scale: 1 }, exit: { y: 90, opacity: 0, scale: 0.94 } };
  return (
    <motion.section className="app" aria-label={APPS[id].title} {...anim} transition={{ type: "spring", stiffness: 340, damping: 32 }}>
      <header className={scrolled ? "scrolled" : ""}>
        <button onClick={onBack} aria-label="Back">{os === "ios" ? <><ChevronLeft />{project ? "Projects" : "Home"}</> : <ArrowLeft />}</button>
        <h2>{title}</h2>
      </header>
      <div className="app-body" key={project ?? id} tabIndex={-1} onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 8)}>
        <Suspense fallback={<div className="card skeleton" />}>
          <View open={project} setOpen={setProject} />
        </Suspense>
      </div>
    </motion.section>
  );
}
