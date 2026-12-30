import { profile } from "../data";
import { Reveal } from "./Reveal";

// Proficiency is shown as evidence (where a skill appears in real work), never as made-up ratings.
const evidence = (skill: string) => {
  const re = new RegExp(`\\b${skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
  return [
    ...profile.experience.filter((x) => re.test([x.summary, ...x.points].join(" "))).map((x) => x.company),
    ...profile.projects.filter((p) => re.test(p.tech.join(" "))).map((p) => p.name),
  ];
};

export default function Skills() {
  return (
    <>
      {profile.skills.map((g) => (
        <Reveal key={g.group}>
          <h4>{g.group}</h4>
          <ul className="skills">
            {g.items.map((s) => {
              const used = evidence(s);
              return <li key={s}><i aria-hidden>{s.slice(0, 2)}</i><span><b>{s}</b>{used.length > 0 && <small>Used in {used.slice(0, 2).join(", ")}{used.length > 2 && ` +${used.length - 2}`}</small>}</span></li>;
            })}
          </ul>
        </Reveal>
      ))}
    </>
  );
}
