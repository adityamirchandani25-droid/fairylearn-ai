// build-docs.mjs — writes the three competition documents as print-ready HTML files.
//   node scripts/build-docs.mjs <output folder>
// Print each file to PDF (Chrome: File → Print → Save as PDF, or headless --print-to-pdf)
// and save the PDFs in public/assets/docs/. The project log rows come from site/lib/log.mjs.
import { writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { projectLog } from '../site/lib/log.mjs';

const out = process.argv[2] || 'docs-html';
const css = `@page{size:letter;margin:0.7in}*{box-sizing:border-box}body{font:11pt/1.45 -apple-system,'Segoe UI',Helvetica,Arial,sans-serif;color:#111;margin:0}
h1{font-size:18pt;margin:0 0 2pt}h2{font-size:12pt;margin:14pt 0 4pt;border-bottom:1px solid #999;padding-bottom:2pt}p{margin:4pt 0}.meta{color:#444;font-size:10pt}
table{width:100%;border-collapse:collapse;margin-top:6pt;font-size:10pt}th,td{border:1px solid #888;padding:5pt 6pt;text-align:left;vertical-align:top}th{background:#eee}
ul{margin:4pt 0;padding-left:16pt}li{margin:2pt 0}.sign{margin-top:18pt;display:grid;grid-template-columns:1fr 1fr;gap:18pt 28pt}.sign div{border-top:1px solid #111;padding-top:3pt;font-size:9.5pt;color:#333}.yn{white-space:nowrap;font-weight:600}`;
const page = (title, body) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${title}</title><style>${css}</style></head><body>${body}</body></html>`;
const head = title => `<h1>${title}</h1><p class="meta">TSA High School Webmaster, 2027–2028 challenge · Entry: Fairylearn AI · https://fairylearn-ai.vercel.app</p>`;

const checklist = page('Student Copyright Checklist', `<style>@page{margin:0.5in}body{font-size:9.5pt;line-height:1.32}table{font-size:9pt}th,td{padding:3pt 5pt}.sign{margin-top:22pt;gap:20pt 28pt}</style>${head('Student Copyright Checklist')}
<table><thead><tr><th style="width:44%">Question</th><th style="width:9%">Answer</th><th>Details and where it is documented</th></tr></thead><tbody>
<tr><td>1. Does the entry use any music or sound?</td><td class="yn">No</td><td>The site has no audio.</td></tr>
<tr><td>2. Does the entry use any graphics (photos, illustrations, logos, icons)?</td><td class="yn">Yes</td><td>Three photographs (hero, night sky, footer), lesson covers, icons and the logo.</td></tr>
<tr><td>2a. Are any of those graphics copyrighted by someone else?</td><td class="yn">No</td><td>The photographs were generated for this project with Google’s Gemini image model from our own prompt. Covers, icons and diagrams are drawn in HTML, SVG and CSS by the team. The logo was made by the team. Listed on the reference page under “Images and icons”.</td></tr>
<tr><td>3. Does the entry use video?</td><td class="yn">No</td><td>The site has no video.</td></tr>
<tr><td>4. Does the entry use another person’s text, thoughts or research?</td><td class="yn">Yes</td><td>Lessons draw on published guidance from Google for Developers, OpenAI, UNESCO and NIST. Everything is written in our own words; nothing is copied.</td></tr>
<tr><td>4a. Are those sources cited?</td><td class="yn">Yes</td><td>Every source is linked on the reference page with a note saying how it was used, and each lesson links its main source.</td></tr>
<tr><td>5. Does the entry use fonts, code libraries or other licensed material?</td><td class="yn">Yes</td><td>Inter and Fragment Mono fonts, SIL Open Font License (license files are served with the fonts). No code libraries, frameworks, templates or themes. Supabase, OpenAI and Vercel are used as services under their terms.</td></tr>
<tr><td>6. Was written permission needed for any item?</td><td class="yn">No</td><td>No third-party copyrighted material is used, so no permission letters apply.</td></tr>
<tr><td>7. Was generative AI used to make any content?</td><td class="yn">Yes</td><td>Disclosed on the reference page and described in the Resources and AI Reflection.</td></tr>
</tbody></table>
<p style="margin-top:10pt">We confirm that the answers above are accurate, that all outside material is cited on the reference page, and that no copyrighted material is used without permission.</p>
<div class="sign"><div>Student name and signature</div><div>Date</div><div>Student name and signature</div><div>Date</div><div>Chapter advisor name and signature</div><div>Date</div></div>`);

const reflection = page('Resources and AI Reflection', `${head('Resources and AI Reflection')}
<h2>1. Resources we used</h2>
<table><thead><tr><th style="width:26%">Resource</th><th>What we used it for</th></tr></thead><tbody>
<tr><td>HTML, CSS, JavaScript</td><td>Every page, style and interaction. No framework, builder, CMS or template.</td></tr>
<tr><td>Node.js (built-in modules)</td><td>The server: serves pages, checks logins, limits request rates and keeps the AI key secret.</td></tr>
<tr><td>Supabase</td><td>Accounts (email and password) and one learning profile row per learner, protected by row-level security.</td></tr>
<tr><td>OpenAI API (gpt-4.1-mini)</td><td>Inside the product: places a learner on a level, writes personal lessons and answers guide questions.</td></tr>
<tr><td>Vercel, GitHub</td><td>Hosting that stays online all day, and version control for every change.</td></tr>
<tr><td>Google for Developers, OpenAI Help Center, UNESCO, NIST</td><td>The research behind the three lessons. Each is cited on the reference page.</td></tr>
<tr><td>MDN Web Docs, W3C WCAG</td><td>Reference for web standards, contrast, keyboard access and alt text.</td></tr>
<tr><td>Refero Styles</td><td>A published style reference studied for type scale and spacing during the redesign. No files, text or code were taken.</td></tr>
</tbody></table>
<h2>2. Was generative AI used?</h2>
<p><strong>Yes, in two ways.</strong> AI is part of the product, and AI assistants helped us build it.</p>
<table><thead><tr><th style="width:22%">Tool</th><th style="width:39%">What it did</th><th>What the team did</th></tr></thead><tbody>
<tr><td>OpenAI Codex</td><td>Helped plan the first version and write and revise code and lesson text.</td><td>Chose the topics from the challenge, set the requirements, read and tested the result, and matched lesson claims to the cited sources.</td></tr>
<tr><td>Anthropic Claude (Claude Code)</td><td>Helped redesign the pages, write code and page wording, write image prompts, shorten the landing page, build the reference page and test the site.</td><td>Decided what to build and why, reviewed changes, tested on phones and laptops, and rejected or corrected output that was wrong.</td></tr>
<tr><td>Google Gemini image model</td><td>Generated the three photographs from one fixed style prompt.</td><td>Wrote the brief, picked the images and wrote the alt text.</td></tr>
<tr><td>OpenAI gpt-4.1-mini (in the product)</td><td>Writes personal lessons and guide replies for signed-in learners.</td><td>Wrote the rules it follows, labels its lessons as made with AI, and limits how often it can be called.</td></tr>
</tbody></table>
<h2>3. How effective was it?</h2>
<ul>
<li><strong>Worked well:</strong> speed. Repetitive code, the automated tests (54 of them) and first drafts of explanations arrived quickly, which left more time for testing and for the learning design.</li>
<li><strong>Worked poorly:</strong> judgment. An early AI-made design followed its reference too closely and did not feel like ours, so we changed the palette, photographs and graphics. AI also made a landing page ten screens long; we cut it to about four. One working session was lost and had to be rebuilt.</li>
<li><strong>Needed checking:</strong> facts. AI drafts sound confident even when wrong, which is exactly what our first lesson teaches. Lesson claims were matched to the cited sources, and the site was tested by hand as well as by the automated tests.</li>
</ul>
<h2>4. How it shaped our decisions</h2>
<ul>
<li>We kept the three free lessons hand-checked and fixed, and limited AI-written lessons to signed-in learners where they are clearly labeled.</li>
<li>We designed the server so the AI output must fit a fixed structure before a learner sees it, and falls back to a standard path if the AI fails.</li>
<li>Seeing AI get things wrong made the ethics lesson more concrete: verify, credit, protect privacy.</li>
</ul>
<h2>5. Ethics</h2>
<ul>
<li><strong>Honesty:</strong> AI use is disclosed on the reference page and here. AI-written lessons are labeled in the product.</li>
<li><strong>Privacy:</strong> the guide is told never to ask for personal details. The site stores an email and five learning answers, nothing more, and has no ads or trackers.</li>
<li><strong>Credit:</strong> no text is copied from sources; ideas are cited. AI-generated photographs are labeled as AI-generated and show no real people or places.</li>
<li><strong>Fair use of the tool:</strong> rate limits stop one account from overusing the AI, and the secret key never reaches the browser.</li>
<li><strong>Our responsibility:</strong> AI wrote much of the code, so we made sure we can explain how each part works. We are responsible for what is published.</li>
</ul>`);

const log = page('Project Log', `${head('Project Log')}
<table><thead><tr><th style="width:15%">Date</th><th style="width:16%">Who</th><th>Work completed</th></tr></thead><tbody>
${projectLog.map(([date, who, work]) => `<tr><td>${date}</td><td>${who}</td><td>${work}</td></tr>`).join('')}
</tbody></table>`);

await mkdir(out, { recursive: true });
for (const [name, html] of [['student-copyright-checklist', checklist], ['resources-and-ai-reflection', reflection], ['project-log', log]]) await writeFile(join(out, `${name}.html`), html);
console.log(`Wrote 3 documents to ${out}`);
