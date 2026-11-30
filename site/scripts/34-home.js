// 34-home.js — two small landing page interactions.
//   1. The tour: three product panels that swap in place when a tab is pressed, so the page
//      stays short. Without JavaScript the panels simply stack and everything is readable.
//   2. Try one now: a quiz question with a hint on a wrong pick and the explanation on the
//      right one.
(() => {
  const tour = document.querySelector('[data-tour]');
  if (tour) {
    const tabs = [...tour.querySelectorAll('[data-tour-tab]')];
    const panels = [...tour.querySelectorAll(':scope > .module')];
    const show = index => {
      tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', String(i === index)));
      panels.forEach((panel, i) => { panel.hidden = i !== index; });
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => show(i));
      tab.addEventListener('keydown', event => {
        const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
        if (!step) return;
        const next = (i + step + tabs.length) % tabs.length;
        show(next);
        tabs[next].focus();
      });
    });
    if (tabs.length === panels.length && tabs.length) { tour.classList.add('is-tabbed'); show(0); }
  }

  document.querySelectorAll('[data-tryit]').forEach(card => {
    const feedback = card.querySelector('[data-tryit-feedback]');
    const next = card.querySelector('[data-tryit-next]');
    const choices = [...card.querySelectorAll('[data-tryit-choice]')];
    choices.forEach(choice => choice.addEventListener('click', () => {
      const correct = choice.hasAttribute('data-correct');
      choices.forEach(other => other.classList.remove('is-wrong'));
      choice.classList.add(correct ? 'is-right' : 'is-wrong');
      feedback.textContent = correct ? `Correct. ${feedback.dataset.explanation}` : `Not quite. Hint: ${feedback.dataset.hint}`;
      feedback.classList.toggle('is-right', correct);
      if (correct) { choices.forEach(other => { other.disabled = true; }); next.hidden = false; }
    }));
  });
})();
