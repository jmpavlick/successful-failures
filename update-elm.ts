// Re-pins the checksums of pre-release Elm binaries (e.g. the 0.19.4 beta) to
// whatever is currently published on the elm/compiler release, so that
// `bun install` picks up refreshed builds. Stable releases are left alone.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { elmVersions } from "./install-elm.ts";

type Release = {
  prerelease: boolean;
  assets: { name: string; digest: string | null }[];
};

const file = join(import.meta.dirname, "elm-checksums.json");
const checksums: Record<string, Record<string, string>> = JSON.parse(
  readFileSync(file, "utf8"),
);
const token = process.env.GITHUB_TOKEN;

let changed = false;
for (const version of elmVersions) {
  const response = await fetch(
    `https://api.github.com/repos/elm/compiler/releases/tags/${version}`,
    { headers: token ? { authorization: `Bearer ${token}` } : {} },
  );
  if (!response.ok)
    throw new Error(`${response.status} fetching release ${version}`);
  const release = (await response.json()) as Release;
  if (!release.prerelease) continue;

  for (const target of Object.keys(checksums[version]!)) {
    const name = `elm-${version}-${target}.gz`;
    const digest = release.assets.find((asset) => asset.name === name)?.digest;
    if (!digest?.startsWith("sha256:"))
      throw new Error(`no sha256 digest published for ${name}`);
    const sha = digest.slice("sha256:".length);
    if (checksums[version]![target] === sha) continue;
    console.error(`${name}: ${checksums[version]![target]} -> ${sha}`);
    checksums[version]![target] = sha;
    changed = true;
  }
}

if (changed) writeFileSync(file, JSON.stringify(checksums, null, 2) + "\n");
console.error(changed ? "updated elm-checksums.json" : "already up to date");
