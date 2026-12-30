import { profile } from "../data";
import { Reveal, Chips } from "./Reveal";

export default function About() {
  return (
    <>
      <Reveal className="card center">
        <img className="portrait" src="./profile.jpg" alt="Portrait of Krishna Sawale" loading="lazy" />
        <h3>{profile.name}</h3><p>{profile.positioning}</p><p className="muted">{profile.location}</p>
        <a className="btn" href="./resume.html" target="_blank" rel="noreferrer">Download Resume</a>
      </Reveal>
      <Reveal><h4>Introduction</h4><p>{profile.intro}</p></Reveal>
      <Reveal><h4>Engineering philosophy</h4><p>{profile.philosophy}</p></Reveal>
      <Reveal><h4>Career journey</h4>
        <ol className="journey">{[...profile.experience].reverse().map((x) => <li key={x.company}><b>{x.dates.slice(0, 8)}</b> {x.company}</li>)}</ol>
      </Reveal>
      <Reveal><h4>Current focus</h4><ul>{profile.focus.map((f) => <li key={f}>{f}</li>)}</ul></Reveal>
      <Reveal><h4>Technical interests</h4><Chips items={profile.interests} /></Reveal>
      <Reveal><h4>Education</h4><p>{profile.education.degree}<br /><span className="muted">{profile.education.school} · {profile.education.dates}</span></p>
        <h4>Certification</h4><p>{profile.certifications.join(", ")}</p></Reveal>
    </>
  );
}
