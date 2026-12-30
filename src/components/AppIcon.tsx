import { motion } from "motion/react";
import { APPS } from "./apps-meta";
import type { AppId } from "../data";

export function AppIcon({ id, onOpen, label = true }: { id: AppId; onOpen: (id: AppId) => void; label?: boolean }) {
  const { icon: Icon, color, label: name } = APPS[id];
  return (
    <motion.button className="app-icon" whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.86 }} onClick={() => onOpen(id)} aria-label={`Open ${name}`}>
      <span style={{ "--c": color } as React.CSSProperties}><Icon aria-hidden /></span>
      {label && <small>{name}</small>}
    </motion.button>
  );
}
