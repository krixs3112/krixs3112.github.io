import { motion } from "motion/react";
export const Reveal = ({ children, className = "card" }: { children: React.ReactNode; className?: string }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ type: "spring", stiffness: 200, damping: 24 }}>{children}</motion.div>
);
export const Chips = ({ items }: { items: string[] }) => <ul className="chips">{items.map((s) => <li key={s}>{s}</li>)}</ul>;
export const Links = ({ items }: { items: { label: string; url: string }[] }) => <>{items.map((l) => <a key={l.url} className="btn" href={l.url} target="_blank" rel="noreferrer">{l.label}</a>)}</>;
