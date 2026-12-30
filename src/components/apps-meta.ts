import { User, LayoutGrid, Briefcase, Cpu, GitBranch, Mail, type LucideIcon } from "lucide-react";
import type { AppId } from "../data";
export const APPS: Record<AppId, { label: string; title: string; icon: LucideIcon; color: string }> = {
  about: { label: "Portfolio", title: "About Me", icon: User, color: "#0a84ff" },
  projects: { label: "Projects", title: "Projects", icon: LayoutGrid, color: "#7d5cff" },
  experience: { label: "Experience", title: "Experience", icon: Briefcase, color: "#ff8a1f" },
  skills: { label: "Skills", title: "Skills", icon: Cpu, color: "#1faa59" },
  github: { label: "GitHub", title: "GitHub", icon: GitBranch, color: "#2b3038" },
  contact: { label: "Contact", title: "Contact", icon: Mail, color: "#e0405e" },
};
export const APP_IDS = Object.keys(APPS) as AppId[];
