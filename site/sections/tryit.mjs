// tryit.mjs — "Try one now": a real question from the first free lesson, answerable right on
// the landing page (site/scripts/34-home.js). A wrong pick shows the lesson's hint and lets
// the visitor try again; the right pick shows the explanation and a link to the full lesson.
// The choices are placed in a fixed mixed order so the right answer is not always first.
import { button, explore, tag } from '../lib/components.mjs';
import { freeLessons, escapeHtml as e } from '../lib/site.mjs';

const ORDER = [2, 0, 3, 1];

export default function tryit() {
  const lesson = freeLessons[0];
  const q = lesson.quiz[3];
  const choices = ORDER.map(i => `<button class="tryit-choice" type="button" data-tryit-choice${i === q.answer ? ' data-correct' : ''}><span class="tryit-dot" aria-hidden="true"></span><span>${e(q.choices[i])}</span></button>`).join('');
  return `<section class="tryit" aria-labelledby="tryit-title">
  <div class="container tryit-inner">
    <div class="tryit-copy" data-reveal>
      ${tag('Try one now')}
      <h2 class="t-heading-lg" id="tryit-title">One question. No account.</h2>
      <p class="tryit-text">Every lesson ends with a short quiz like this one. Three lessons, their quizzes and a ten-question unit test are free, with no ads.</p>
      <ul class="tryit-facts"><li><strong>3</strong> free lessons</li><li><strong>0</strong> ads</li><li><strong>~2</strong> min to start</li></ul>
      <div class="tryit-actions">${button({ label: 'Start free', href: '/signup', size: 'md' })}${explore('/pricing', 'See what’s free')}</div>
    </div>
    <div class="card tryit-card" data-tryit data-reveal data-reveal-delay="0.1">
      <p class="tryit-kicker">From “${e(lesson.title)}”</p>
      <p class="tryit-question" id="tryit-question">${e(q.question)}</p>
      <div class="tryit-choices" role="group" aria-labelledby="tryit-question">${choices}</div>
      <p class="tryit-feedback" data-tryit-feedback aria-live="polite" data-hint="${e(q.hint)}" data-explanation="${e(q.explanation)}"></p>
      <div class="tryit-next" data-tryit-next hidden>${explore(lesson.url, 'Take the full lesson')}</div>
    </div>
  </div>
</section>`;
}
