// covers.mjs — lesson covers that show the lesson's one idea instead of a picture.
// Each cover is a small scene built from the site's own surfaces, sized in em on a 40×26em
// stage that scales to whatever box holds it (see site/styles/18-covers.css). The words come
// from the lessons themselves in public/course.mjs.
import { escapeHtml as e } from './site.mjs';

const svg = (paths, cls = 'cv-glyph') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${paths}</svg>`;
const plants = {
  fern: svg('<path d="M12 21V4"/><path d="M12 7 8.5 5M12 7l3.5-2M12 11 7.5 9M12 11l4.5-2M12 15l-4.5-2M12 15l4.5-2M12 19l-3.5-2M12 19l3.5-2"/>'),
  maple: svg('<path d="M12 21v-6"/><path d="m12 15-6 1 2-3-4-3 3-1-1-4 4 2 2-4 2 4 4-2-1 4 3 1-4 3 2 3z"/>'),
  oak: svg('<path d="M12 21v-4"/><path d="M12 17c-3 0-5-2-4-4-2-1-1-4 1-4-1-2 1-4 3-3 0-2 4-2 4 0 2-1 4 1 3 3 2 0 3 3 1 4 1 2-1 4-4 4z"/>')
};
const arrow = svg('<path d="M3 12h17M14.5 6.5 20 12l-5.5 5.5"/>', 'cv-arrow');

// How does AI learn? Labeled examples train a model; a new photo gets a confident guess,
// and the lesson's limit sits underneath it: sounding sure is not the same as being right.
function foundations() {
  const examples = ['fern', 'maple', 'fern', 'oak', 'maple', 'fern', 'oak', 'fern', 'maple'];
  return `<div class="cv-examples">
    <span class="cv-mono">Labeled examples</span>
    <ul class="cv-grid">${examples.map(name => `<li>${plants[name]}<span>${name}</span></li>`).join('')}</ul>
  </div>
  <div class="cv-model"><span class="cv-pill">Model learns<br>the pattern</span>${arrow}</div>
  <div class="cv-predict" data-cv-rise>
    <div class="cv-card cv-guess">
      <span class="cv-mono">New photo</span>
      <div class="cv-guess-row"><span class="cv-photo">${plants.fern}<b>?</b></span><span class="cv-guess-text">Probably<br><strong>a fern</strong></span></div>
      <div class="cv-meter"><i style="--v:87%"></i></div><span class="cv-meter-num">87% sure</span>
    </div>
    <p class="cv-note">Sounding sure ≠ being right</p>
  </div>`;
}

// Ask better questions: the lesson's own exercise, "help with science" rewritten with the
// recipe's three parts marked.
function tools() {
  return `<div class="cv-card cv-before">
    <span class="cv-mono">Before</span>
    <p><s>help with science</s></p>
  </div>
  <div class="cv-down">${arrow}</div>
  <div class="cv-card cv-after" data-cv-rise>
    <span class="cv-mono">After</span>
    <p><mark data-n="1">I’m in ninth-grade biology, studying photosynthesis.</mark> <mark data-n="2">Ask me three short questions,</mark> <mark data-n="3">one at a time, and explain my mistakes.</mark></p>
    <ul class="cv-recipe"><li><b>1</b>Context</li><li><b>2</b>Task</li><li><b>3</b>Format</li></ul>
  </div>`;
}

// Use AI with care: an AI answer marked up with the lesson's three habits:
// keep private details out, check claims, ask whose view is missing.
function ethics() {
  return `<div class="cv-card cv-answer">
    <span class="cv-mono">AI answer</span>
    <p>Here’s feedback on <span class="cv-mark" data-n="1"><span class="cv-redact">Maya Chen</span></span>’s essay. <span class="cv-mark" data-n="2"><u>Studies show 9 in 10 students agree.</u></span> <span class="cv-mark" data-n="3">Everyone sees it this way.</span></p>
  </div>
  <ol class="cv-notes" data-cv-rise>
    <li><b>1</b>Keep private details out</li>
    <li><b>2</b>Which study? Check the source</li>
    <li><b>3</b>Whose view is missing?</li>
  </ol>`;
}

const scenes = { foundations, tools, ethics };
export const coverLabels = {
  foundations: 'Labeled plant examples teach a model a pattern; it guesses a new photo is probably a fern, 87% sure, with the reminder that sounding sure is not the same as being right.',
  tools: 'The vague prompt “help with science” rewritten as “I’m in ninth-grade biology, studying photosynthesis. Ask me three short questions, one at a time, and explain my mistakes,” with its context, task and format marked.',
  ethics: 'An AI answer marked up three ways: a classmate’s name to keep out, an unsourced “9 in 10 students” claim to check, and a one-sided line that asks whose view is missing.'
};

// decorative: the cover sits inside a link that already names the lesson, so it is hidden from
// screen readers; otherwise it gets role="img" and a description.
export function cover(id, { decorative = false, className = '' } = {}) {
  const a11y = decorative ? 'aria-hidden="true"' : `role="img" aria-label="${e(coverLabels[id])}"`;
  return `<div class="cover cover-${id}${className ? ` ${className}` : ''}" ${a11y}><div class="cv-stage"${decorative ? '' : ' aria-hidden="true"'}>${scenes[id]()}</div></div>`;
}
