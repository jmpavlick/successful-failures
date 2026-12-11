// Downloads the Elm compilers we compare into .elm/<version>/elm, straight from
// the elm/compiler GitHub releases (0.19.4 isn't on npm). Runs on `bun install`.
import { createHash } from "node:crypto";
import { chmodSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";

export const elmVersions = ["0.19.3", "0.19.4"] as const;
export type ElmVersion = (typeof elmVersions)[number];

export const elmDir = (version: ElmVersion): string =>
  join(import.meta.dirname, ".elm", version);
export const elmBin = (version: ElmVersion): string =>
  join(elmDir(version), "elm");

// sha256 of the .gz release assets
const checksums: Record<ElmVersion, Record<string, string>> = {
  "0.19.3": {
    "mac-arm": "a426e47d14cba0588aa81475adc32ba24bbf045209d0c560d0a89a5c4f3c34d0",
    "mac-x64": "4a9c5578e53c4feb55b91c8ee9a0f46da9913414c6303d1c55add0d3abcd9921",
    "linux-arm": "4d22c4d10f89e482d3554b7af4f6527f8a05e4d82648a07b23f1f211495b5d24",
    "linux-x64": "d11702b31577ed8b720b9d81c52c8a19a52b72b1fcfadef0fcad92f21798c58a",
  },
  "0.19.4": {
    "mac-arm": "e89cee00774ca0d0c2c682f82174afffeff437ebccb2da27f27a31b166e397e5",
    "mac-x64": "a50797e88dbbfe9454987c28c3d4190932004cb2c4d0fcb4dccff5c839dc8578",
    "linux-arm": "95ba6e13057df80974892bd44a926263601fbfafeb1861a56a456cf6393aa1f0",
    "linux-x64": "f1358d8a618acb9d6e13343fdeb65941ac1153beebe353074a5e2d85b163f7b1",
  },
};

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
    if (existsSync(elmBin(version))) continue;
    const url = `https://github.com/elm/compiler/releases/download/${version}/elm-${version}-${target}.gz`;
    console.error(`downloading ${url}`);
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${response.status} fetching ${url}`);
    const gz = Buffer.from(await response.arrayBuffer());
    const actual = createHash("sha256").update(gz).digest("hex");
    if (actual !== checksums[version][target])
      throw new Error(`checksum mismatch for ${url}: got ${actual}`);
    mkdirSync(elmDir(version), { recursive: true });
    writeFileSync(elmBin(version), gunzipSync(gz));
    chmodSync(elmBin(version), 0o755);
  }
};

if (import.meta.main) await installElm();
