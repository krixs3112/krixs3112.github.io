import { motion } from "motion/react";
import { profile, type AppId, type OS } from "../data";
import { AppIcon } from "./AppIcon";
import { clock, useNow } from "./StatusBar";

export function HomeScreen({ os, onOpen }: { os: OS; onOpen: (id: AppId) => void }) {
  const now = useNow();
  const date = now.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long" });
  const widget = (id: AppId, big: string, small: string, cls = "") => (
    <motion.button className={`widget ${cls}`} whileTap={{ scale: 0.95 }} onClick={() => onOpen(id)}><b>{big}</b><span>{small}</span></motion.button>
  );
  return (
    <div className="home">
      {os === "android" && <div className="glance"><span>{date}</span><b>{clock(now)}</b></div>}
      <button className="hello" onClick={() => onOpen("about")}>
        <img src="./profile.jpg" alt="Krishna Sawale" />
        <span>{os === "ios" && <em>{date} · {clock(now)}</em>}<strong>Hey, I'm Krishna.</strong><small>{profile.title}</small></span>
      </button>
      <div className="widgets">
        {widget("experience", `${profile.years} Years`, "Building Mobile Experiences")}
        {widget("projects", String(profile.projects.length), "Projects to explore")}
        {widget("skills", "React Native", "TypeScript · BLE · Real-time", "wide")}
        {widget("contact", "● Available", "Open to roles and consulting", "wide avail")}
      </div>
      <div className="grid">
        <AppIcon id="skills" onOpen={onOpen} />
        <AppIcon id="github" onOpen={onOpen} />
        <a className="app-icon" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><span style={{ "--c": "#0a66c2" } as React.CSSProperties}><b>in</b></span><small>LinkedIn</small></a>
        <a className="app-icon" href="./resume.html" target="_blank" rel="noreferrer"><span style={{ "--c": "#5b6270" } as React.CSSProperties}><b>CV</b></span><small>Resume</small></a>
      </div>
      <nav className="dock" aria-label="Dock">
        {(["about", "projects", "experience", "contact"] as AppId[]).map((id) => <AppIcon key={id} id={id} onOpen={onOpen} label={false} />)}
      </nav>
    </div>
  );
}
