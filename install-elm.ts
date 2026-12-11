// Downloads the Elm compilers we compare into .elm/<version>/elm, straight from
// the elm/compiler GitHub releases (0.19.4 isn't on npm). Runs on `bun install`.
import { createHash } from "node:crypto";
import {
  chmodSync,
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";
import pinned from "./elm-checksums.json" with { type: "json" };

export const elmVersions = ["0.19.3", "0.19.4"] as const;
export type ElmVersion = (typeof elmVersions)[number];

export const elmDir = (version: ElmVersion): string =>
  join(import.meta.dirname, ".elm", version);
export const elmBin = (version: ElmVersion): string =>
  join(elmDir(version), "elm");

// sha256 of the .gz release assets, per version and platform. Pre-release
// entries are refreshed by update-elm.ts when upstream replaces the binaries.
const checksums: Record<ElmVersion, Record<string, string>> = pinned;

const platform = (): string => {
  const os = { darwin: "mac", linux: "linux" }[process.platform as string];
  const arch = { arm64: "arm", x64: "x64" }[process.arch as string];
  if (!os || !arch)
    throw new Error(`no Elm binary for ${process.platform}/${process.arch}`);
  return `${os}-${arch}`;
};

export const installElm = async (): Promise<void> => {
  const target = platform();
  for (const version of elmVersions) {
    const expected = checksums[version][target];
    // Records which download is installed, so a changed pin triggers a re-download.
    const marker = join(elmDir(version), "elm.sha256");
    if (
      existsSync(elmBin(version)) &&
      existsSync(marker) &&
      readFileSync(marker, "utf8") === expected
    )
      continue;
    const url = `https://github.com/elm/compiler/releases/download/${version}/elm-${version}-${target}.gz`;
    console.error(`downloading ${url}`);
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${response.status} fetching ${url}`);
    const gz = Buffer.from(await response.arrayBuffer());
    const actual = createHash("sha256").update(gz).digest("hex");
    if (actual !== expected)
      throw new Error(
        `checksum mismatch for ${url}: got ${actual}. If upstream published new binaries, run \`bun run update-elm\`.`,
      );
    mkdirSync(elmDir(version), { recursive: true });
    writeFileSync(elmBin(version), gunzipSync(gz));
    chmodSync(elmBin(version), 0o755);
    writeFileSync(marker, actual);
  }
};

if (import.meta.main) await installElm();
