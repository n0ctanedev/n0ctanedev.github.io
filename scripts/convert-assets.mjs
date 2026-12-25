import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const assets = [
  ["public/backgrounds/hero-dark.png", "public/backgrounds/hero-dark.webp", { quality: 86, effort: 6 }],
  ["public/backgrounds/hero-light.png", "public/backgrounds/hero-light.webp", { quality: 86, effort: 6 }],
  ["public/images/N0ctane-sitting.png", "public/images/N0ctane-sitting.webp", { quality: 92, alphaQuality: 100, effort: 6 }],
];

for (const [source, destination, options] of assets) {
  const output = resolve(destination);
  await mkdir(dirname(output), { recursive: true });
  await sharp(resolve(source)).webp(options).toFile(output);
  process.stdout.write(`Converted ${source} -> ${destination}\n`);
}
