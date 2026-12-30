import { motion } from "motion/react";
import { Sun, Moon, Lock, Smartphone, Image, Zap, Download, X } from "lucide-react";
import { profile, type OS, type AppId } from "../data";
import { isMobileDevice } from "../data/device";

export type Settings = { light: boolean; calm: boolean; wall: number; bright: number };

const sheet = { initial: { y: "-100%" }, animate: { y: 0 }, exit: { y: "-100%" }, transition: { type: "spring" as const, stiffness: 320, damping: 34 } };

function Close({ onClose }: { onClose: () => void }) {
  return <button className="panel-close" onClick={onClose} aria-label="Close panel"><X /></button>;
}

export function NotificationPanel({ onOpen, onClose }: { onOpen: (id: AppId) => void; onClose: () => void }) {
  const notes: [AppId, string, string][] = [
    ["contact", "Availability", "Open to senior React Native roles and consulting."],
    ["experience", "Current role", `${profile.experience[0].role} at ${profile.experience[0].company}`],
    ["projects", "Projects", `${profile.projects.length} projects to explore`],
  ];
  return (
    <motion.div className="panel notifications" role="dialog" aria-label="Notifications" {...sheet}>
      <header><h3>Notifications</h3><Close onClose={onClose} /></header>
      {notes.map(([id, t, body], i) => (
        <motion.button key={id} className="note" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }} onClick={() => onOpen(id)}>
          <b>{t}</b><span>{body}</span>
        </motion.button>
      ))}
    </motion.div>
  );
}

export function ControlCenter({ os, settings, set, onSwitch, onLock, onClose }: {
  os: OS; settings: Settings; set: (s: Partial<Settings>) => void; onSwitch: () => void; onLock: () => void; onClose: () => void;
}) {
  const tiles = [
    { label: settings.light ? "Light" : "Dark", icon: settings.light ? Sun : Moon, on: !settings.light, run: () => set({ light: !settings.light }) },
    { label: "Less motion", icon: Zap, on: settings.calm, run: () => set({ calm: !settings.calm }) },
    { label: "Wallpaper", icon: Image, on: false, run: () => set({ wall: (settings.wall + 1) % 3 }) },
    ...(isMobileDevice ? [] : [{ label: os === "ios" ? "Android" : "iOS", icon: Smartphone, on: false, run: onSwitch }]),
    { label: "Lock", icon: Lock, on: false, run: onLock },
    { label: "Resume", icon: Download, on: false, run: () => window.open("./resume.html", "_blank", "noopener") },
  ];
  return (
    <motion.div className="panel controls" role="dialog" aria-label={os === "ios" ? "Control Center" : "Quick Settings"} {...sheet}>
      <header><h3>{os === "ios" ? "Control Center" : "Quick Settings"}</h3><Close onClose={onClose} /></header>
      <label className="slider"><Sun aria-hidden /><input type="range" min={45} max={100} value={settings.bright} onChange={(e) => set({ bright: +e.target.value })} aria-label="Screen brightness" /></label>
      <div className="tiles">
        {tiles.map(({ label, icon: I, on, run }) => (
          <motion.button key={label} whileTap={{ scale: 0.9 }} className={on ? "on" : ""} onClick={run}><I aria-hidden /><span>{label}</span></motion.button>
        ))}
      </div>
    </motion.div>
  );
}
