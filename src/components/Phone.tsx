import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { House, Lock } from "lucide-react";
import { profile, type AppId, type OS } from "../data";
import { APPS } from "./apps-meta";
import { AppWindow } from "./AppWindow";
import { HomeScreen } from "./HomeScreen";
import { ControlCenter, NotificationPanel, type Settings } from "./Panels";
import { StatusBar, clock, useNow } from "./StatusBar";

export type Nav = { app: AppId | null; project: string | null };
type Props = { os: OS; framed: boolean; nav: Nav; go: (n: Nav) => void; onSwitch: () => void; settings: Settings; set: (s: Partial<Settings>) => void };
const TABS: AppId[] = ["about", "projects", "experience", "contact"];

export function Phone({ os, framed, nav, go, onSwitch, settings, set }: Props) {
  const [panel, setPanel] = useState<"notifications" | "controls" | null>(null);
  const [locked, setLocked] = useState(false);
  const start = useRef<{ x: number; y: number; t: EventTarget } | null>(null);

  const open = (app: AppId) => { setPanel(null); setLocked(false); go({ app, project: null }); };
  const home = () => { setPanel(null); go({ app: null, project: null }); };
  const back = () => { if (panel) setPanel(null); else if (nav.project) go({ app: "projects", project: null }); else home(); };

  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === "Escape" && back();
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  });

  // Gestures: swipe down from the top opens panels, swipe right from the left edge goes back,
  // and on mobile a sideways swipe moves between the tab apps.
  const down = (e: React.PointerEvent) => { start.current = { x: e.clientX, y: e.clientY, t: e.target }; };
  const up = (e: React.PointerEvent) => {
    const s = start.current; start.current = null;
    if (!s || locked || (s.t as HTMLElement).closest("input,textarea,.filters,.panel")) return;
    const box = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - s.x, dy = e.clientY - s.y;
    if (s.y - box.top < 70 && dy > 50) setPanel(os === "ios" && s.x - box.left > box.width / 2 ? "controls" : "notifications");
    else if (s.x - box.left < 36 && dx > 70 && Math.abs(dy) < 60) back();
    else if (!framed && nav.app && !nav.project && Math.abs(dx) > 90 && Math.abs(dy) < 50) {
      const i = TABS.indexOf(nav.app), next = TABS[i + (dx < 0 ? 1 : -1)];
      if (i >= 0 && next) open(next);
    }
  };
  const swipeUp = (_: unknown, i: PanInfo) => { if (i.offset.y < -25) home(); };

  return (
    <div className={`device ${os} ${framed ? "framed" : "bare"} ${settings.light ? "light" : ""}`}>
      {framed && <div className="buttons" aria-hidden><i /><i /><i /></div>}
      <div className={`screen wall${settings.wall}`} style={{ filter: `brightness(${settings.bright / 100})` }} onPointerDown={down} onPointerUp={up}>
        {framed && (os === "ios" ? <button className="island" onClick={() => setPanel("notifications")} aria-label="Dynamic Island: show notifications"><span>Available</span></button> : <div className="punch" aria-hidden />)}
        <StatusBar os={os} onNotifications={() => setPanel("notifications")} onControls={() => setPanel("controls")} />
        <HomeScreen os={os} onOpen={open} />
        <AnimatePresence>
          {nav.app && <AppWindow key={nav.app} id={nav.app} os={os} project={nav.project} setProject={(p) => go({ app: "projects", project: p })} onBack={back} />}
        </AnimatePresence>
        {!framed && (
          <nav className="tabs" aria-label="Sections">
            <button aria-current={!nav.app} onClick={home}><i><House /></i>Home</button>
            {TABS.map((id) => { const I = APPS[id].icon; return <button key={id} aria-current={nav.app === id} onClick={() => open(id)}><i><I /></i>{APPS[id].label}</button>; })}
          </nav>
        )}
        {framed && <motion.button className="gesture" aria-label="Go to home screen" drag="y" dragConstraints={{ top: 0, bottom: 0 }} onDragEnd={swipeUp} onClick={home}><i /></motion.button>}
        <AnimatePresence>
          {panel === "notifications" && <NotificationPanel key="n" onOpen={open} onClose={() => setPanel(null)} />}
          {panel === "controls" && <ControlCenter key="c" os={os} settings={settings} set={set} onSwitch={onSwitch} onClose={() => setPanel(null)} onLock={() => { setPanel(null); setLocked(true); }} />}
          {locked && <LockScreen key="l" os={os} onUnlock={() => setLocked(false)} />}
        </AnimatePresence>
      </div>
    </div>
  );
}

function LockScreen({ os, onUnlock }: { os: OS; onUnlock: () => void }) {
  const now = useNow();
  return (
    <motion.div className="lock wall0" initial={{ y: "-100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }} drag="y" dragConstraints={{ top: 0, bottom: 0 }} onDragEnd={(_, i) => i.offset.y < -60 && onUnlock()} role="dialog" aria-label="Lock screen">
      <Lock aria-hidden />
      <span>{now.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long" })}</span>
      <b>{clock(now)}</b>
      <p>{profile.name} · {profile.title}</p>
      <button className="btn" autoFocus onClick={onUnlock}>{os === "ios" ? "Swipe up or tap to open" : "Swipe up or tap to unlock"}</button>
    </motion.div>
  );
}
