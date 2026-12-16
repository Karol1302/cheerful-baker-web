import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdir, mkdtemp, open, readFile, rename, rm, rmdir, writeFile } from 'node:fs/promises';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const publicDir = fileURLToPath(new URL('../public/', import.meta.url));
const setsDir = join(publicDir, 'sets');
const setsOutputDir = join(setsDir, 'thumbnails');
const setsManifestFile = new URL('../src/config/offerThumbnails.json', import.meta.url);

const categoriesDir = join(publicDir, 'categories');
const categoriesOutputDir = join(categoriesDir, 'thumbnails');
const categoriesManifestFile = new URL('../src/config/categoryThumbnails.json', import.meta.url);

const previewWidths = [400, 800];

const { sets } = JSON.parse(await readFile(join(setsDir, 'sets.json'), 'utf8'));
const { categories } = JSON.parse(await readFile(join(categoriesDir, 'categories.json'), 'utf8'));

await mkdir(setsOutputDir, { recursive: true });
await mkdir(categoriesOutputDir, { recursive: true });
const workingDir = await mkdtemp(join(setsOutputDir, '.generate-'));
const workingImage = join(workingDir, 'preview.webp');
const logFile = join(workingDir, 'ffmpeg.log');

async function encodeWebp(source, targetWidth, quality = 86) {
  const log = await open(logFile, 'w');
  let exitCode;
  try {
    const ffmpeg = spawn('ffmpeg', [
      '-hide_banner', '-nostdin', '-y', '-i', source,
      '-map', '0:v:0', '-frames:v', '1',
      '-vf', `scale=w='min(${targetWidth},iw)':h=-1:flags=lanczos,showinfo=checksum=0`,
      '-c:v', 'libwebp', '-quality', String(quality), '-compression_level', '5',
      '-f', 'webp', workingImage,
    ], { stdio: ['inherit', 'inherit', log.fd] });
    [exitCode] = await once(ffmpeg, 'exit');
  } finally {
    await log.close();
  }

  const output = await readFile(logFile, 'utf8');
  if (exitCode !== 0) {
    throw new Error(`FFmpeg failed for ${source}:\n${output.trim()}`);
  }

  const width = Number(output.match(/\bs:(\d+)x\d+\b/)?.[1]);
  if (!width) throw new Error(`FFmpeg produced no usable thumbnail for ${source}`);
  return width;
}

try {
  // 1. Product thumbnails (main thumbnail + extra/hover photos)
  const offerPreviews = new Map();
  for (const set of sets) {
    const { id, thumbnail, images = [] } = set;
    if (!/^[a-z0-9_-]+$/i.test(id)) {
      throw new Error(`Invalid product id: ${id}`);
    }

    const urls = [thumbnail, ...images.map((img) => img.url)].filter(Boolean);
    const uniqueUrls = [...new Set(urls)];

    let extraIndex = 0;
    for (const imgUrl of uniqueUrls) {
      if (offerPreviews.has(imgUrl)) continue;

      const source = resolve(publicDir, `.${imgUrl}`);
      if (!imgUrl.startsWith('/sets/') || relative(setsDir, source).startsWith('..')) {
        throw new Error(`Invalid image for product ${id}: ${imgUrl}`);
      }

      const suffix = imgUrl === thumbnail ? '' : `-alt${++extraIndex}`;
      const variants = [];
      for (const targetWidth of previewWidths) {
        const width = await encodeWebp(source, targetWidth);
        if (variants.some((variant) => variant.width === width)) continue;

        const filename = `${id}${suffix}-${width}.webp`;
        await rename(workingImage, join(setsOutputDir, filename));
        variants.push({ url: `/sets/thumbnails/${filename}`, width });
      }
      offerPreviews.set(imgUrl, variants);
    }
  }
  await writeFile(setsManifestFile, `${JSON.stringify(Object.fromEntries(offerPreviews), null, 2)}\n`);
  console.log(`Generated responsive thumbnails for ${offerPreviews.size} product photos.`);

  // 2. Category gallery & collage thumbnails
  const categoryPreviews = new Map();
  for (const category of categories) {
    const urls = new Set([category.thumbnail, ...(category.images || []).map((img) => img.url)]);
    let idx = 0;
    for (const imgUrl of urls) {
      if (!imgUrl || categoryPreviews.has(imgUrl)) continue;
      idx += 1;

      const source = resolve(publicDir, `.${imgUrl}`);
      if (!imgUrl.startsWith('/categories/') || relative(categoriesDir, source).startsWith('..')) {
        throw new Error(`Invalid category image for ${category.id}: ${imgUrl}`);
      }

      const variants = [];
      for (const targetWidth of previewWidths) {
        const width = await encodeWebp(source, targetWidth, 84);
        if (variants.some((variant) => variant.width === width)) continue;

        const safeId = category.id.toLowerCase().replace(/[^a-z0-9_-]/g, '-');
        const filename = `${safeId}-${idx}-${width}.webp`;
        await rename(workingImage, join(categoriesOutputDir, filename));
        variants.push({ url: `/categories/thumbnails/${filename}`, width });
      }
      categoryPreviews.set(imgUrl, variants);
    }
  }
  await writeFile(categoriesManifestFile, `${JSON.stringify(Object.fromEntries(categoryPreviews), null, 2)}\n`);
  console.log(`Generated responsive thumbnails for ${categoryPreviews.size} category photos.`);

  // 3. Hero image optimization
  const heroSource = join(publicDir, 'hero', 'hero1.jpg');
  const heroTarget = join(publicDir, 'hero', 'hero1.webp');
  await encodeWebp(heroSource, 1600, 84);
  await rename(workingImage, heroTarget);
  console.log('Generated optimized hero1.webp.');
} finally {
  await rm(workingImage, { force: true });
  await rm(logFile, { force: true });
  await rmdir(workingDir);
}