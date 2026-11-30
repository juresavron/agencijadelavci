// Keep the browser and its Linux libraries inside the disposable build workspace.
import { spawnSync } from "node:child_process";
import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";

const directory = path.resolve(".wrangler/browser-ci");
const archives = path.join(directory, "archives");
const root = path.join(directory, "root");
await mkdir(archives, { recursive: true });
await mkdir(root, { recursive: true });
const environment = { ...process.env, CI: "true", LD_LIBRARY_PATH: [
  path.join(root, "usr/lib/x86_64-linux-gnu"), path.join(root, "lib/x86_64-linux-gnu"),
  path.join(root, "usr/lib"), process.env.LD_LIBRARY_PATH,
].filter(Boolean).join(":") };

function run(command, args, options = {}) {
  const result = spawnSync(command, args, { env: environment, encoding: "utf8", ...options });
  if (result.error || result.status !== 0) throw new Error(`${command} failed: ${result.error?.message || result.stderr || result.stdout}`);
  return result.stdout;
}

run("npx", ["playwright", "install", "--no-shell", "chromium"], { stdio: "inherit" });
if (process.platform === "linux") {
  const initial = run("ldd", [chromium.executablePath()]);
  if (/=>\s+not found/.test(initial)) {
    const lists = path.join(directory, "lists");
    await mkdir(path.join(lists, "partial"), { recursive: true });
    await mkdir(path.join(archives, "partial"), { recursive: true });
    const aptConfig = path.join(directory, "apt.conf");
    await writeFile(aptConfig, [
      `Dir::State::lists "${lists}";`, `Dir::Cache::archives "${archives}";`,
      `Dir::Cache::pkgcache "${directory}/pkgcache.bin";`,
      `Dir::Cache::srcpkgcache "${directory}/srcpkgcache.bin";`,
      'Debug::NoLocking "true";',
    ].join("\n"));
    environment.APT_CONFIG = aptConfig;
    run("apt-get", ["update"]);
    const simulation = spawnSync("npx", ["playwright", "install-deps", "--dry-run", "chromium"], { env: environment, encoding: "utf8" });
    const plan = `${simulation.stdout || ""}\n${simulation.stderr || ""}`;
    if (simulation.error || (simulation.status !== 0 && !/Missing system dependencies \(\d+\):/.test(plan))) throw new Error(`Cannot simulate browser dependencies: ${plan}`);
    const packages = [...new Set([...plan.matchAll(/^[ \t]*(lib[a-z0-9][a-z0-9+.-]+|mesa-libgallium)[ \t]*$/gm)].map(match => match[1]))];
    if (packages.length < 10) throw new Error(`Could not read browser dependency plan: ${plan}`);
    console.log(`Preparing ${packages.length} browser libraries in the build workspace`);
    run("apt-get", ["download", ...packages], { cwd: archives });
    for (const archive of await readdir(archives)) if (archive.endsWith(".deb")) run("dpkg-deb", ["-x", path.join(archives, archive), root]);
  }
  const remaining = run("ldd", [chromium.executablePath()]);
  if (/=>\s+not found/.test(remaining)) throw new Error(`Unresolved browser libraries: ${remaining}`);
}
run("npm", ["run", "test:e2e"], {
  env: { ...environment, PLAYWRIGHT_CHROMIUM_EXECUTABLE: chromium.executablePath() },
  stdio: "inherit",
});
