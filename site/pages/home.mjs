// home.mjs — the landing page. Sections live in site/sections/ and render in this order.
// The page is deliberately short: hero, the level strip, the three free lessons (one per
// part of the challenge), a tabbed tour that swaps in place instead of stacking, and one
// question to try. Everything else is one click away in the navigation.
import hero from '../sections/hero.mjs';
import levels from '../sections/levels.mjs';
import samples from '../sections/samples.mjs';
import modules from '../sections/modules.mjs';
import tryit from '../sections/tryit.mjs';
import { images } from '../lib/site.mjs';

export default function home() {
  return {
    path: '/',
    file: 'index.html',
    title: '',
    description: 'Fairylearn AI is an AI learning portal for grades 9–12: short lessons on how AI works, practical tools and ethical use, with quizzes, trophies and a path that fits you. Free to start.',
    bodyClass: 'page-home',
    preload: [`href="${images.heroWide.src}" as="image" type="image/webp" media="(min-width: 768px)" fetchpriority="high"`, `href="${images.heroTall.src}" as="image" type="image/webp" media="(max-width: 767px)" fetchpriority="high"`],
    body: [hero(), levels(), samples(), modules(), tryit()].join('\n')
  };
}
