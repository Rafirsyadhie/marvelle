// npm run build:static
// Writes a plain HTML, CSS and JS site to /out for hosts without Node.js.
import { spawnSync } from "node:child_process";
import { readdirSync, renameSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

const next = createRequire(import.meta.url).resolve("next/dist/bin/next");
const { status } = spawnSync(process.execPath, [next, "build"], {
  stdio: "inherit",
  env: { ...process.env, STATIC_EXPORT: "1" },
});
if (status !== 0) process.exit(status ?? 1);

/**
 * On Windows, Next.js writes the prefetch files as folders ("__next.a/b.txt"),
 * while the browser asks for "__next.a.b.txt". Without this step pages still
 * work, but every prefetch ends in a 404.
 */
function flatten(folder) {
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const current = path.join(folder, entry.name);
    if (!entry.name.startsWith("__next.")) {
      flatten(current);
      continue;
    }
    for (const file of readdirSync(current, { recursive: true, withFileTypes: true })) {
      if (!file.isFile()) continue;
      const source = path.join(file.parentPath, file.name);
      renameSync(source, path.join(folder, path.relative(folder, source).split(path.sep).join(".")));
    }
    rmSync(current, { recursive: true });
  }
}
flatten(path.resolve("out"));
