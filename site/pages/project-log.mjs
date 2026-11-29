// project-log.mjs — /project-log: the dated record of how the site was built. The rows come
// from site/lib/log.mjs, the same list the PDF on the reference page is made from.
import { legalPage } from './legal.mjs';
import { projectLog } from '../lib/log.mjs';
import { escapeHtml as e } from '../lib/site.mjs';

const rows = projectLog.map(([date, who, work]) => `<tr><td>${e(date)}</td><td>${e(who)}</td><td>${e(work)}</td></tr>`).join('');

export default () => legalPage({
  path: '/project-log', file: 'project-log.html', tagLabel: 'Project log', bodyClass: 'page-legal page-references',
  title: 'How Fairylearn was built.',
  lead: 'A dated record of the work, from reading the challenge to testing the finished site.',
  description: 'The Fairylearn AI project log: a dated record of how the team planned, built, redesigned and tested the site.',
  updated: 'Last updated November 29, 2026',
  note: '',
  sections: [
    { title: 'Work log', body: `<div class="log-wrap"><table class="log-table"><thead><tr><th scope="col">Date</th><th scope="col">Who</th><th scope="col">Work completed</th></tr></thead><tbody>${rows}</tbody></table></div>` },
    { title: 'How we worked', body: '<ul><li><strong>Plan from the rubric.</strong> We listed every rubric row and rule first, then built the pages that answer them.</li><li><strong>Build in small steps.</strong> Each change was saved to version control with a message, so we could always go back.</li><li><strong>Test, then fix.</strong> After each step we opened the site on a phone and a laptop, tried the quizzes and ran the automated tests.</li></ul>' }
  ]
});
