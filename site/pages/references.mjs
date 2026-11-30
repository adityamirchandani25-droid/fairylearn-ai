// references.mjs — /references (also served as /references.html, the address the app and
// older links use). Lists the sources behind the lessons and credits the tools, fonts, images
// and AI assistance used to build the site. Keep it in step with the lessons and the build.
import { legalPage } from './legal.mjs';

const ext = (href, label) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}<span class="ref-arrow" aria-hidden="true">&nbsp;↗</span><span class="sr-only"> (opens in a new tab)</span></a>`;
const source = (href, label, note) => `<li class="ref-item">${ext(href, label)}<p>${note}</p></li>`;
const doc = (href, title, note) => `<li class="doc-card"><a href="${href}" target="_blank" rel="noopener"><span class="doc-kind" aria-hidden="true">PDF</span><span class="doc-title">${title}</span><span class="doc-note">${note}</span><span class="doc-open">Open PDF<span aria-hidden="true">&nbsp;↗</span><span class="sr-only"> (opens in a new tab)</span></span></a></li>`;
const p = text => `<p>${text}</p>`;
const ul = items => `<ul>${items.map(item => `<li>${item}</li>`).join('')}</ul>`;

export default () => legalPage({
  path: '/references', file: 'references.html', tagLabel: 'Reference page', bodyClass: 'page-legal page-references',
  title: 'What shaped Fairylearn.',
  lead: 'Our reference page: every source behind the lessons, the competition documents, and the tools, fonts, images and AI help used to build the site.',
  description: 'Sources, credits and AI use for Fairylearn AI: the references behind each lesson and the tools used to build the site.',
  updated: 'Last updated November 29, 2026',
  note: 'Lesson explanations and examples were written for this project. They are not copied from the linked works.',
  sections: [
    { title: 'Competition documents', body: p('The three documents the TSA Webmaster event asks for. Each opens as a PDF in a new tab.') + `<ul class="doc-grid">${[
      doc('/assets/docs/student-copyright-checklist.pdf', 'Student Copyright Checklist', 'One page. What outside material the site uses and how each item is permitted.'),
      doc('/assets/docs/resources-and-ai-reflection.pdf', 'Resources and AI Reflection', 'The tools and AI assistance behind the site, how well they worked and how we used them responsibly.'),
      doc('/assets/docs/project-log.pdf', 'Project log', 'Dated record of the work. Also on the site as a page.')
    ].join('')}</ul>` + p('<a href="/project-log">Read the project log as a web page</a>.') },
    { title: 'Copyright and permissions', body: ul([
      '<strong>No third-party copyrighted text, images, music or video</strong> are used on this site, so no written permissions were needed.',
      '<strong>Text:</strong> every lesson, quiz question and page was written for this project. Ideas taken from the sources below are explained in our own words and credited here.',
      '<strong>Images:</strong> the three photographs were generated for this project. Covers, icons and diagrams are drawn in HTML, SVG and CSS. The logo was made by the team.',
      '<strong>Fonts:</strong> Inter and Fragment Mono are used under the SIL Open Font License, which allows use and hosting. The license files are served with the fonts.',
      '<strong>Sound and video:</strong> none.'
    ]) },
    { title: 'Frameworks and compliance', body: ul([
      '<strong>No website builder or CMS.</strong> No Wix, Squarespace, Webflow, WordPress, Joomla or Drupal, and no purchased or downloaded template or theme.',
      '<strong>No front-end framework.</strong> The pages are hand-written HTML, CSS and JavaScript. A small build script of our own (<code>site/build.mjs</code>) joins the page parts into the files you see.',
      '<strong>Server:</strong> Node.js with its built-in modules only, no Express. It serves the pages and a small API for accounts and AI lessons.',
      `<strong>Services:</strong> ${ext('https://supabase.com/docs/guides/auth', 'Supabase')} stores accounts and learning profiles, ${ext('https://developers.openai.com/api/docs/guides/structured-outputs', 'OpenAI')} writes personal lessons on the server, and ${ext('https://vercel.com/docs', 'Vercel')} hosts the site.`,
      '<strong>School year:</strong> every page was built during the 2026–2027 school year. The project log shows the dates.',
      '<strong>Open to judges:</strong> the home page, all three lessons, their quizzes, the unit test, the paths and this page need no account. An account only adds a saved personal path and the AI guide.'
    ]) },
    { title: 'Learning content', body: p('These sources support the learning modules. Each note says how it was used.') + `<ol class="ref-list">${[
      source('https://developers.google.com/machine-learning/intro-to-ml/what-is-ml', 'Google for Developers, “What is Machine Learning?”', 'Used for the basic explanation of models, training examples, prediction and generation in Lesson 1.'),
      source('https://developers.google.com/machine-learning/crash-course/llm', 'Google for Developers, “Introduction to Large Language Models”', 'Further reading for the generative AI and language model learning paths.'),
      source('https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt', 'OpenAI Help Center, “Prompt engineering best practices for ChatGPT”', 'Used for the clear task, context and revision technique in Lesson 2.'),
      source('https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research?hub=67076', 'UNESCO, “Guidance for generative AI in education and research”', 'Used for the education, privacy and human judgment considerations in Lesson 3.'),
      source('https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence', 'NIST, “AI Risk Management Framework: Generative AI Profile”', 'Used for Lesson 3’s emphasis on trustworthy information, bias and verifying AI outputs.'),
      source('https://developers.openai.com/api/docs/guides/text', 'OpenAI, “Text generation”', 'Further reading for the advanced building-with-models learning path.'),
      source('https://tsaweb.org/competitions/themes-and-problems?hspage=4&amp;mspage=3', 'Technology Student Association, “Themes and Problems: Webmaster”', 'Used to match the 2027–2028 high school Webmaster challenge: AI fundamentals, practical tools, ethical use and progress tracking.')
    ].join('')}</ol>` },
    { title: 'Technical and design references', body: ul([
      `${ext('https://supabase.com/docs/guides/auth', 'Supabase Auth documentation')}, used to build sign up, log in and session refresh.`,
      `${ext('https://developers.openai.com/api/docs/guides/structured-outputs', 'OpenAI Structured Outputs documentation')}, used so AI-written lessons always arrive in the shape the page expects.`,
      `${ext('https://developer.mozilla.org/en-US/docs/Web', 'MDN Web Docs')}, used for HTML, CSS and JavaScript reference.`,
      `${ext('https://www.w3.org/WAI/WCAG22/quickref/', 'W3C, “How to Meet WCAG”')}, used for contrast, keyboard access and alternative text.`,
      `${ext('https://styles.refero.design/', 'Refero Styles')}: a published style reference for duna.com was studied for type scale, spacing and layout rhythm when the pages were redesigned. No files, images, text or code from that site are used; the palette, photographs, copy, graphics and code here are our own.`
    ]) },
    { title: 'Fonts', body: ul([
      `${ext('https://rsms.me/inter/', 'Inter')} by Rasmus Andersson, used for all text. SIL Open Font License.`,
      `${ext('https://github.com/weiweihuanghuang/fragment-mono', 'Fragment Mono')} by Wei Huang, used for small labels. SIL Open Font License.`
    ]) + p('Both are served from this site, so no font requests go to other companies.') },
    { title: 'Images and icons', body: ul([
      '<strong>Logo:</strong> supplied by the project team.',
      '<strong>Photographs:</strong> the hero, night-sky and footer images are AI-generated for this project with Google’s Gemini image model (Nano Banana Pro), from one fixed photographic style prompt kept in the project’s image script. They show no real places or people.',
      '<strong>Lesson covers, icons and interface graphics:</strong> drawn in HTML, SVG and CSS for this project.'
    ]) },
    { title: 'Generative AI disclosure', body: p('OpenAI Codex assisted with planning, writing and revising code and learning text for this site. Anthropic’s Claude assisted with the site redesign, including the code and wording of these pages and the image prompts.') + p('When a signed-in learner asks for a personal lesson, GPT writes it from their learning profile, and the site labels that lesson as made with AI.') + p('Generative AI is permitted for this event when it is disclosed. Our full account of what AI did, how well it worked and how we checked it is in the Resources and AI Reflection above.') }
  ]
});
