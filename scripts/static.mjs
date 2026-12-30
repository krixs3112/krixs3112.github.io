// Generates the crawlable files (resume, sitemap, robots) from the same data as the app.
import { readFileSync, writeFileSync } from "node:fs";
const p = JSON.parse(readFileSync("src/data/profile.json", "utf8"));
const e = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
writeFileSync("public/resume.html", `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(p.name)} – Resume</title><link rel="icon" href="./favicon.svg?v=2" type="image/svg+xml"><style>
body{font:14px/1.5 system-ui,sans-serif;max-width:760px;margin:32px auto;padding:0 20px;color:#16181d;background:#fff}h1{margin:0}h2{font-size:15px;border-bottom:1px solid #ccc;padding-bottom:4px;margin-top:26px;text-transform:uppercase;letter-spacing:.06em}h3{margin:14px 0 0;font-size:15px}small{color:#555}ul{margin:4px 0;padding-left:18px}button{font:inherit;padding:8px 16px;border-radius:8px;border:0;background:#0a6cff;color:#fff;cursor:pointer}@media print{.no-print{display:none}body{margin:0}h3{break-after:avoid}}</style></head><body>
<p class="no-print"><button onclick="print()">Save as PDF</button> <a href="./">Back to portfolio</a></p>
<h1>${e(p.name)}</h1><div>${e(p.title)} · ${e(p.location)}</div><div><span id="mail"></span>${e(p.phone)} · <a href="https://github.com/${e(p.github)}">github.com/${e(p.github)}</a> · <a href="${e(p.linkedin)}">LinkedIn</a></div>
<h2>Summary</h2><p>${e(p.years)} years of mobile application development. ${e(p.intro)}</p>
<h2>Experience</h2>${p.experience.map((x) => `<h3>${e(x.role)} — ${e(x.company)}</h3><small>${e(x.dates)}${x.place ? " · " + e(x.place) : ""}</small>${x.points.length ? `<ul>${x.points.map((t) => `<li>${e(t)}</li>`).join("")}</ul>` : ""}${x.links.length ? `<div>${x.links.map((l) => `<a href="${e(l.url)}">${e(l.label)}</a>`).join(" · ")}</div>` : ""}`).join("")}
<h2>Skills</h2><ul>${p.skills.map((s) => `<li><b>${e(s.group)}:</b> ${s.items.map(e).join(", ")}</li>`).join("")}</ul>
<h2>Education</h2><p>${e(p.education.degree)}, ${e(p.education.school)} (${e(p.education.dates)})</p>
<h2>Certifications</h2><p>${p.certifications.map(e).join(", ")}</p>
<script>fetch("./contact.json").then(r=>r.json()).then(c=>{if(c.email)document.getElementById("mail").textContent=c.email+" · "}).catch(()=>{})</script></body></html>`);
writeFileSync("public/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${p.site}sitemap.xml\n`);
writeFileSync("public/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${p.site}</loc></url><url><loc>${p.site}resume.html</loc></url></urlset>\n`);
writeFileSync("public/.nojekyll", "");
