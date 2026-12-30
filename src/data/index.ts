import { useEffect, useState } from "react";
import data from "./profile.json";
export const profile = data;
export type Project = (typeof data.projects)[number];
export type OS = "ios" | "android";
export type AppId = "about" | "projects" | "experience" | "skills" | "github" | "contact";

// The email address lives in public/contact.json so it can be changed without a rebuild.
let request: Promise<string> | null = null;
export function useEmail() {
  const [email, set] = useState("");
  useEffect(() => {
    request ??= fetch("./contact.json").then((r) => r.json()).then((c) => String(c.email ?? "")).catch(() => "");
    request.then(set);
  }, []);
  return email;
}
