// make.fun bounty entry: news-image-20261128
// "Sum up 28 November's world news in one image"
// Date summed up: Saturday 28 November 2026.
// The image is entry.png beside this file: a 1024x1024 summary of that
// day's world news in a 2x3 grid (six stories, cross-region, cross-field).
// This program copies entry.png to /output/entry.png.
// Node 22, standard library only. No network, no timestamps, deterministic.
// Run locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const src = new URL('./entry.png', import.meta.url);
if (!existsSync(src)) throw new Error('entry.png missing beside main.ts');
const size = statSync(src).size;
if (size > 1024 * 1024) throw new Error(`entry.png is ${size} bytes, over the 1 MiB limit`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, 'entry.png');
copyFileSync(src, dest);
// Verify a copy: the destination must exist and its size must match the
// source. Throws an error naming the check that failed, and returns the
// verified size so the caller can log the exact number that was checked.
function verifyCopy(srcPath: string, destPath: string, expectedSize: number): number {
  if (!existsSync(destPath)) {
    throw new Error(`copy failed: ${destPath} does not exist after copy (source ${srcPath})`);
  }
  const copiedSize = statSync(destPath).size;
  if (copiedSize !== expectedSize) {
    throw new Error(
      `copy mismatch: ${destPath} is ${copiedSize} bytes, expected ${expectedSize} (source ${srcPath})`,
    );
  }
  return copiedSize;
}

const verified = verifyCopy(src.pathname, dest, size);
console.log(`${src.pathname} (${verified} bytes) -> ${dest}`);
