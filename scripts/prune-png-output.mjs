import { rm } from "node:fs/promises";
import { resolve } from "node:path";

for (const asset of [
  "dist/backgrounds/hero-dark.png",
  "dist/backgrounds/hero-light.png",
  "dist/images/N0ctane-sitting.png",
]) {
  await rm(resolve(asset), { force: true });
}
process.stdout.write("Removed PNG source masters from the production output; WebP assets are deployed.\n");
