// generate-images.mjs — makes the marketing site's photographs with Gemini's image model
// ("Nano Banana") and saves them as webp in public/assets/img/.
//
//   npm run images                     (all images)
//   npm run images -- --only=hero,sky  (some images; names below)
//   npm run images -- --dry-run        (print the prompts; no network, no key needed)
//
// The API key is read only from process.env.GEMINI_API_KEY. `npm run images` loads it from
// .env.local, which is gitignored (.env* in .gitignore). The key is never printed or logged.
// Optional: GEMINI_IMAGE_MODEL overrides the model (default gemini-3-pro-image-preview, Nano Banana Pro).
//
// Every prompt starts with the same locked style prompt (realistic, low-key photography), so
// images that are each their own scene still read as one series.
// Filenames and pixel sizes match the `images` registry in site/lib/site.mjs, which is also
// the single source of the alt text.
import { writeFile, mkdir, rm } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const run = promisify(execFile);
const outDir = fileURLToPath(new URL('../public/assets/img/', import.meta.url));
const model = process.env.GEMINI_IMAGE_MODEL || 'gemini-3-pro-image-preview';

export const STYLE = 'Photorealistic fine-art photograph, natural light only, taken on a full-frame camera with a prime lens. Low-key, cinematic exposure: deep shadows that fall towards near-black, soft highlights, gentle film grain. Colour grade of muted dusky violet, lavender-grey and desaturated sage, with one small warm glow only where described. Quiet, atmospheric, contemplative mood with real-world textures and detail. Not an illustration, not a painting, not a drawing, not CGI or a 3D render. No text, no letters, no numbers, no logos, no signatures, no watermarks, no borders, no frames, no user interface, no people\u2019s faces.';

// Scenes that sit behind text must reach every edge; a border would show as a box.
const FULL_BLEED = 'Full-bleed composition that fills the entire frame edge to edge, including all four corners. No border, no frame, no letterbox bars.';

// Photographs set the brand's mood only (hero, night-sky band, footer). Lessons have no photos:
// their covers show each lesson's idea and are built in site/lib/covers.mjs.
export const jobs = [
  { name: 'hero', file: 'hero-16x9.webp', width: 2400, height: 1350, aspectRatio: '16:9', fadeBottom: 0.34,
    fullBleed: true,
    prompt: 'Blue hour, about twenty minutes after sunset, over a wild meadow in rolling hill country. A narrow, worn dirt footpath winds from the lower left foreground through tall grasses and seeding wildflowers towards distant layered hills that fade into haze. A thin band of soft amber-rose afterglow lies along the horizon; the rest of the sky is deep dusky violet-blue with a few soft, slow clouds. A handful of fireflies glow faintly above the grass. The middle of the frame, just above the horizon, is calm open sky with nothing in it, so a headline can sit there. The bottom third falls into deep shadow, almost black, with only faint grass silhouettes at the far left and right.' },
  { name: 'hero', file: 'hero-4x5.webp', width: 1080, height: 1350, aspectRatio: '4:5', fadeBottom: 0.36,
    fullBleed: true,
    prompt: 'Portrait frame of a wild meadow at blue hour, about twenty minutes after sunset. A narrow, worn dirt footpath winds from the lower centre through tall grasses and seeding wildflowers towards distant hazy hills. A thin band of soft amber-rose afterglow on the horizon at about 45% height, deep dusky violet-blue sky above with a few soft clouds, a few faint fireflies above the grass. Calm, open sky in the upper middle for a headline. The bottom 40% falls into deep shadow, almost black.' },
  { name: 'sky', file: 'sky.webp', width: 2400, height: 1240, aspectRatio: '16:9',
    fullBleed: true,
    prompt: 'Looking up into a clear night sky from a very dark valley far from any city: the soft band of the Milky Way crosses the frame diagonally, with thousands of faint stars, a gentle violet airglow and thin wisps of high cloud catching faint light near the edges. The centre of the frame is dark, calm sky, so white text placed there stays readable. Nothing but sky: no land, no trees, no horizon, no silhouettes.' },
  { name: 'footer', file: 'footer.webp', width: 2400, height: 1400, aspectRatio: '16:9',
    fullBleed: true,
    prompt: 'A lone old oak tree on a gentle hill, seen from far away under a moonlit night sky. A faint trodden path leads towards it through dew-covered grass, low mist lies in the hollow below and distant hills fade into the dark. Cool silver-lavender moonlight. The whole upper half of the frame is dark, open night sky, so white text placed over it reads clearly; the tree sits in the lower left third.' }
];

async function paint(job, apiKey) {
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
    body: JSON.stringify({
      contents: [{ parts: [{ text: `${STYLE}${job.fullBleed ? ` ${FULL_BLEED}` : ''}\n\n${job.prompt}` }] }],
      generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: job.aspectRatio } }
    }),
    signal: AbortSignal.timeout(180000)
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(`${job.file}: the image API answered ${response.status}${data.error?.message ? ` (${data.error.message})` : ''}.`);
  const part = data.candidates?.[0]?.content?.parts?.find(p => p.inlineData?.data);
  if (!part) throw new Error(`${job.file}: no image came back${data.candidates?.[0]?.finishReason ? ` (finish reason: ${data.candidates[0].finishReason})` : ''}.`);
  return Buffer.from(part.inlineData.data, 'base64');
}

// Cover-resize to the exact registry size and save as webp: sharp if installed, else ImageMagick.
// `fadeBottom` (a share of the height) blends the bottom of the image into the page canvas,
// the dark night canvas (#0e0b0d), so the hero melts into the page below it.
const CANVAS = '14,11,13';
async function toWebp(buffer, job) {
  const target = join(outDir, job.file);
  const fade = job.fadeBottom ? Math.round(job.height * job.fadeBottom) : 0;
  try {
    const { default: sharp } = await import('sharp');
    let image = sharp(buffer).resize(job.width, job.height, { fit: 'cover', position: 'attention' });
    if (fade) {
      const overlay = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${job.width}" height="${fade}"><defs><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgb(${CANVAS})" stop-opacity="0"/><stop offset="0.75" stop-color="rgb(${CANVAS})" stop-opacity="0.92"/><stop offset="1" stop-color="rgb(${CANVAS})"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#f)"/></svg>`);
      image = sharp(await image.toBuffer()).composite([{ input: overlay, gravity: 'south' }]);
    }
    await image.webp({ quality: 82 }).toFile(target);
    return 'sharp';
  } catch (error) {
    if (error.code !== 'ERR_MODULE_NOT_FOUND') throw error;
  }
  const source = join(tmpdir(), `fairylearn-${process.pid}-${job.file}.png`);
  await writeFile(source, buffer);
  const args = [source, '-resize', `${job.width}x${job.height}^`, '-gravity', 'center', '-extent', `${job.width}x${job.height}`];
  if (fade) args.push('(', '-size', `${job.width}x${fade}`, `gradient:rgba(${CANVAS},0)-rgba(${CANVAS},1)`, ')', '-gravity', 'south', '-composite');
  args.push('-quality', '82', target);
  try {
    for (const bin of ['magick', 'convert']) {
      try { await run(bin, args); return bin; } catch (error) { if (error.code !== 'ENOENT') throw error; }
    }
    throw new Error('Saving webp needs either the sharp package (npm install --no-save sharp) or ImageMagick (magick/convert) on your PATH.');
  } finally { await rm(source, { force: true }); }
}

async function main() {
  const only = process.argv.find(arg => arg.startsWith('--only='))?.slice(7).split(',').map(s => s.trim()).filter(Boolean);
  const dryRun = process.argv.includes('--dry-run');
  const selected = only ? jobs.filter(job => only.includes(job.name) || only.includes(job.file.replace('.webp', ''))) : jobs;
  if (!selected.length) throw new Error(`Nothing matches --only. Names: ${[...new Set(jobs.map(j => j.name))].join(', ')} (or a filename without .webp).`);

  if (dryRun) {
    console.log(`Style prompt:\n${STYLE}\n`);
    for (const job of selected) console.log(`${job.file} (${job.width}×${job.height}, ${job.aspectRatio})\n${job.fullBleed ? `${FULL_BLEED}\n` : ''}${job.prompt}\n`);
    return;
  }
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error('GEMINI_API_KEY is not set. Add it to .env.local (gitignored) and run npm run images.');

  await mkdir(outDir, { recursive: true });
  let failed = 0;
  for (const job of selected) {
    try {
      const via = await toWebp(await paint(job, apiKey), job);
      console.log(`✓ ${job.file} (${job.width}×${job.height}, saved with ${via})`);
    } catch (error) {
      failed++;
      console.error(`✗ ${error.message}`);
    }
  }
  console.log('Run `npm run build:site` so the local server lists any new files.');
  if (failed) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
}
