// hero.mjs — the landing hero: a full-bleed photograph that fades into the canvas, with the
// announcement pill, headline, subtext and two actions. "Start a free lesson" needs no
// account, so a first-time visitor (or a judge) reaches real content in one click. The small
// link underneath goes straight to the sources, TSA forms and project log.
import { pillGlass, button, chevron } from '../lib/components.mjs';
import { images, escapeHtml } from '../lib/site.mjs';

export default function hero() {
  const { heroWide: wide, heroTall: tall } = images;
  return `<section class="hero" aria-labelledby="hero-title">
  <div class="hero-art">
    <picture>
      <source media="(max-width: 767px)" srcset="${tall.src}" width="${tall.width}" height="${tall.height}">
      <img class="hero-img" src="${wide.src}" width="${wide.width}" height="${wide.height}" alt="${escapeHtml(wide.alt)}" loading="eager" decoding="async" fetchpriority="high">
    </picture>
  </div>
  <div class="hero-content">
    ${pillGlass('An AI learning portal for grades 9–12', '/about')}
    <h1 class="t-display hero-title" id="hero-title">A little curiosity goes a long way</h1>
    <p class="hero-sub">Learn how AI works, how to use it well and how to use it fairly, in short lessons with quizzes, trophies and a guide that answers back.</p>
    <div class="hero-actions">
      ${button({ label: 'Start a free lesson', href: '/lessons', size: 'hero' })}
      ${button({ label: 'Find my path', href: '/signup', variant: 'outline', className: 'hero-ghost' })}
    </div>
    <a class="hero-docs" href="/references"><span>Sources, TSA forms and project log</span>${chevron()}</a>
  </div>
</section>`;
}
