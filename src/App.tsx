import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useMotionValue, useSpring } from "motion/react";
import { profile, type OS, type AppId } from "./data";
import { Phone, type Nav } from "./components/Phone";
import type { Settings } from "./components/Panels";
import { deviceOS, isMobileDevice, isPhone } from "./data/device";
import { APP_IDS } from "./components/apps-meta";

const BARE = "(max-width: 760px)";
const SECTIONS: [string, AppId][] = [["About", "about"], ["Experience", "experience"], ["Projects", "projects"], ["Skills", "skills"], ["Contact", "contact"]];

function useViewport() {
  const read = () => ({ bare: isPhone || matchMedia(BARE).matches, w: innerWidth, h: innerHeight });
  const [v, set] = useState(read);
  useEffect(() => { const f = () => set(read()); addEventListener("resize", f); return () => removeEventListener("resize", f); }, []);
  return v;
}

const fromHash = (): Nav => {
  const id = location.hash.slice(1) as AppId;
  return { app: APP_IDS.includes(id) ? id : null, project: null };
};

export default function App() {
  const [os, setOs] = useState<OS>(deviceOS);
  const [nav, setNav] = useState<Nav>(fromHash);
  const [settings, setSettings] = useState<Settings>({ light: false, calm: false, wall: 0, bright: 100 });
  const [booting, setBooting] = useState(true);
  const { bare, w, h } = useViewport();
  // Leave room for the OS switcher above the device (and the side columns below 1100px).
  const scale = Math.min(1.05, (h - 110) / 864, w < 1100 ? (w - 40) / 414 : 1.05);

  const go = (n: Nav) => { setNav(n); history.replaceState(null, "", n.app ? `#${n.app}` : location.pathname); };
  const set = (s: Partial<Settings>) => setSettings((v) => ({ ...v, ...s }));
  const toggle = () => setOs((o) => (o === "ios" ? "android" : "ios"));

  useEffect(() => { const t = setTimeout(() => setBooting(false), 700); return () => clearTimeout(t); }, []);
  useEffect(() => {
    const hash = () => setNav(fromHash());
    const vis = () => document.documentElement.classList.toggle("paused", document.hidden);
    addEventListener("hashchange", hash); document.addEventListener("visibilitychange", vis);
    return () => { removeEventListener("hashchange", hash); document.removeEventListener("visibilitychange", vis); };
  }, []);

  const phone = <Phone os={os} framed={!bare} nav={nav} go={go} onSwitch={toggle} settings={settings} set={set} />;
  // Only desktop visitors get to choose; phones and tablets show their own OS.
  const switcher = !isMobileDevice && (
    <div className="switch" role="group" aria-label="Choose operating system">
      {(["ios", "android"] as OS[]).map((o) => (
        <button key={o} aria-pressed={os === o} onClick={() => setOs(o)}>
          {os === o && <motion.i layoutId="pill" />}<span>{o === "ios" ? "iOS" : "Android"}</span>
        </button>
      ))}
    </div>
  );

  return (
    <MotionConfig reducedMotion={settings.calm ? "always" : "user"}>
      <div className={settings.calm ? "calm" : ""}>
        <AnimatePresence>
          {booting && <motion.div className="boot" exit={{ opacity: 0 }} aria-hidden><motion.b initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>KS</motion.b></motion.div>}
        </AnimatePresence>
        {bare ? (
          <main className="mobile"><h1 className="sr">{profile.name}, {profile.title}</h1>{switcher}{phone}</main>
        ) : (
          <main className="desk" onPointerMove={(e) => { e.currentTarget.style.setProperty("--px", String(e.clientX / w - 0.5)); e.currentTarget.style.setProperty("--py", String(e.clientY / h - 0.5)); }}>
            <aside className="intro">
              <p className="eyebrow"><i />Open to roles and consulting</p>
              <h1>{["Senior", "React Native", "Engineer."].map((t, i) => <motion.span key={t} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.1, type: "spring" }}>{t}</motion.span>)}</h1>
              <p className="lead">{profile.name} · Mobile product builder for iOS and Android, {profile.years} years, based in {profile.location}.</p>
              <div className="cta">
                <Magnetic><button className="btn" onClick={() => go({ app: "contact", project: null })}>Let's Connect</button></Magnetic>
                <Magnetic><a className="btn ghost" href="./resume.html" target="_blank" rel="noreferrer">Resume</a></Magnetic>
              </div>
              <nav aria-label="Portfolio sections">
                {SECTIONS.map(([label, id]) => <button key={id} aria-current={nav.app === id} onClick={() => go({ app: id, project: null })}>{label}</button>)}
              </nav>
            </aside>
            <div className="stage">
              {switcher}
              <div className="fit" style={{ width: 414 * scale, height: 864 * scale }}>
                <div style={{ transform: `scale(${scale})` }}>
                  <motion.div key={os} initial={{ rotateY: -28, opacity: 0, y: 30 }} animate={{ rotateY: 0, opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 110, damping: 18 }}>{phone}</motion.div>
                </div>
              </div>
            </div>
            <aside className="side">
              <button className="float" onClick={() => go({ app: "github", project: null })}><small>GitHub</small><b>@{profile.github}</b><span>See repositories</span></button>
              <button className="float" onClick={() => go({ app: "skills", project: null })}><small>Stack</small><b>React Native · TypeScript</b><span>Redux-Saga · BLE · WebRTC</span></button>
              <button className="float" onClick={() => go({ app: "experience", project: null })}><small>Experience</small><b>{profile.years} years</b><span>{profile.experience.length} companies</span></button>
            </aside>
          </main>
        )}
      </div>
    </MotionConfig>
  );
}

function Magnetic({ children }: { children: React.ReactNode }) {
  const x = useSpring(useMotionValue(0)), y = useSpring(useMotionValue(0));
  return (
    <motion.span style={{ x, y, display: "inline-block" }} onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * 0.25); y.set((e.clientY - r.top - r.height / 2) * 0.35); }} onPointerLeave={() => { x.set(0); y.set(0); }}>{children}</motion.span>
  );
}
