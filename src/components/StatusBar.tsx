import { useEffect, useState } from "react";
import { Wifi, SignalHigh, BatteryFull } from "lucide-react";
import type { OS } from "../data";

export function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 10_000); return () => clearInterval(t); }, []);
  return now;
}
export const clock = (d: Date) => d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/\s?[AP]M/i, "");

// Real battery level where the browser exposes it, otherwise a full icon.
function useBattery() {
  const [level, setLevel] = useState<number | null>(null);
  useEffect(() => { (navigator as any).getBattery?.().then((b: any) => setLevel(Math.round(b.level * 100))).catch(() => {}); }, []);
  return level;
}

export function StatusBar({ os, onNotifications, onControls }: { os: OS; onNotifications: () => void; onControls: () => void }) {
  const now = useNow();
  const level = useBattery();
  return (
    <div className="status">
      <button onClick={onNotifications} aria-label="Open notifications">{clock(now)}</button>
      <button onClick={onControls} aria-label={os === "ios" ? "Open Control Center" : "Open Quick Settings"}>
        <SignalHigh /><Wifi />{os === "android" && level !== null && <em>{level}%</em>}<BatteryFull />
      </button>
    </div>
  );
}
