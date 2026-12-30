import { useState } from "react";
import { profile, useEmail } from "../data";
import { Reveal } from "./Reveal";

export default function Contact() {
  const email = useEmail();
  const [f, setF] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Partial<typeof f>>({});
  const [status, setStatus] = useState("");
  const draft = () => `From: ${f.name} <${f.email}>\n\n${f.message}`;

  const valid = () => {
    const er: Partial<typeof f> = {};
    if (!f.name.trim()) er.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) er.email = "Enter a valid email address.";
    if (f.message.trim().length < 10) er.message = "Write at least 10 characters.";
    setErrors(er);
    if (Object.keys(er).length) setStatus("");
    return !Object.keys(er).length;
  };
  const copy = () => navigator.clipboard.writeText(draft()).then(
    () => setStatus(`Message copied. Paste it into ${email ? "any email" : "a LinkedIn message"}.`),
    () => setStatus("Couldn't copy. Please reach out on LinkedIn."));
  // Static hosting has no mail server, so the form hands a ready-made draft to the visitor's mail app.
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid()) return;
    if (!email) return void copy();
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(`Portfolio enquiry from ${f.name}`)}&body=${encodeURIComponent(draft())}`;
    setStatus("Your email app should open with the message ready. Press send there to deliver it.");
  };

  const field = (k: keyof typeof f, label: string, type = "text") => (
    <label>{label}
      {k === "message"
        ? <textarea rows={4} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-invalid={!!errors[k]} />
        : <input type={type} autoComplete={k} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-invalid={!!errors[k]} />}
      {errors[k] && <em role="alert">{errors[k]}</em>}
    </label>
  );
  return (
    <>
      <Reveal><h4>Availability</h4><p>{profile.availability}</p></Reveal>
      <Reveal className="card links">
        {email && <a href={`mailto:${email}`}><span>Email</span><b>{email}</b></a>}
        <a href={`tel:${profile.phone.replace(/\s/g, "")}`}><span>Phone</span><b>{profile.phone}</b></a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer"><span>LinkedIn</span><b>Krishna Sawale</b></a>
        <a href={`https://github.com/${profile.github}`} target="_blank" rel="noreferrer"><span>GitHub</span><b>{profile.github}</b></a>
        <a href="./resume.html" target="_blank" rel="noreferrer"><span>Resume</span><b>Download</b></a>
      </Reveal>
      <form className="card" onSubmit={submit} noValidate>
        <h4>Send a message</h4>
        {field("name", "Name")}{field("email", "Email", "email")}{field("message", "Message")}
        <button className="btn" type="submit">{email ? "Open in email app" : "Copy message"}</button>
        <p className="ok" role="status">{status}</p>
      </form>
    </>
  );
}
