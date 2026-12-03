// Deletes generated folders from the project root, whatever the current directory is.
import { rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const targets = ['build', 'dist', 'node_modules'];

for (const name of targets) {
  const path = fileURLToPath(new URL(`../${name}`, import.meta.url));
  await rm(path, { recursive: true, force: true, maxRetries: 3 });
  console.log(`removed ${name}`);
}
