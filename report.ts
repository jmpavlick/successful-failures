import { spawnSync } from "node:child_process";
import {
  cpSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { basename, extname, join } from "node:path";
import {
  elmBin,
  elmDir,
  elmVersions,
  installElm,
  type ElmVersion,
} from "./install-elm";

type Instance = { elm?: Record<ElmVersion, string>; ts?: string };
type Results = Record<string, Record<string, Instance>>;

const root = import.meta.dirname;
const src = join(root, "src");

type Stream = "stdout" | "stderr";

// elm writes errors to stderr and progress ("Verifying dependencies...",
// "Compiling ...") to stdout; tsc writes its errors to stdout.
const exec = (
  cmd: string,
  args: string[],
  cwd: string,
  stream: Stream,
): string => {
  const result = spawnSync(cmd, args, {
    cwd,
    encoding: "utf8",
    env: { ...process.env, NO_COLOR: "1" },
  });
  if (result.error) throw result.error;
  return result[stream].trim();
};

// Each compiler insists that elm.json names its own version, so every version
// gets a project directory of its own: a rewritten elm.json plus a copy of src
// (a symlink would make the compiler print absolute paths).
const prepareElm = (version: ElmVersion): void => {
  const elmJson = JSON.parse(readFileSync(join(root, "elm.json"), "utf8"));
  writeFileSync(
    join(elmDir(version), "elm.json"),
    JSON.stringify({ ...elmJson, "elm-version": version }, null, 4),
  );
  const copy = join(elmDir(version), "src");
  rmSync(copy, { recursive: true, force: true });
  cpSync(src, copy, { recursive: true });
};

const compileElm = (file: string): Record<ElmVersion, string> =>
  Object.fromEntries(
    elmVersions.map((version) => [
      version,
      exec(
        elmBin(version),
        ["make", file, "--output=/dev/null"],
        elmDir(version),
        "stderr",
      ),
    ]),
  ) as Record<ElmVersion, string>;

const compileTs = (file: string): string =>
  exec(
    join(root, "node_modules", ".bin", "tsc"),
    ["--ignoreConfig", "--noEmit", "--strict", "--pretty", "false", file],
    root,
    "stdout",
  );

const gather = (): Results => {
  const results: Results = {};
  const kinds = readdirSync(src, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  for (const kind of kinds) {
    const instances: Record<string, Instance> = (results[kind] = {});
    for (const file of readdirSync(join(src, kind)).sort()) {
      const ext = extname(file);
      if (ext !== ".elm" && ext !== ".ts") continue;
      const path = join("src", kind, file);
      const instance = (instances[basename(file, ext)] ??= {});
      console.error(path);
      if (ext === ".elm") instance.elm = compileElm(path);
      else instance.ts = compileTs(path);
    }
  }
  return results;
};

const escape = (output: string): string =>
  output
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("|", "&#124;");

const cell = (output: string | undefined): string =>
  output === undefined
    ? "_missing_"
    : output === ""
      ? "_compiled without errors_"
      : `<pre>${escape(output).replaceAll("\n", "<br>")}</pre>`;

// tsc prints each error on one very long line, and GitHub code blocks don't
// wrap, so break at the last space before the limit.
const wrap = (output: string, width = 120): string =>
  output
    .split("\n")
    .flatMap((line) => {
      const lines: string[] = [];
      let rest = line;
      while (rest.length > width) {
        const at = rest.lastIndexOf(" ", width);
        if (at <= 0) break;
        lines.push(rest.slice(0, at));
        rest = rest.slice(at + 1);
      }
      return [...lines, rest];
    })
    .join("\n");

const block = (output: string | undefined): string =>
  output === undefined
    ? "_missing_"
    : output === ""
      ? "_compiled without errors_"
      : ["```", wrap(output), "```"].join("\n");

const render = (results: Results): string =>
  [
    "# Successful failures",
    ...Object.entries(results).flatMap(([kind, instances]) => [
      `## ${kind}`,
      ...Object.entries(instances).map(([instance, { elm, ts }]) =>
        [
          `### ${instance}`,
          "",
          `| ${elmVersions.map((v) => `Elm ${v}`).join(" | ")} |`,
          `| ${elmVersions.map(() => "---").join(" | ")} |`,
          `| ${elmVersions.map((v) => cell(elm?.[v])).join(" | ")} |`,
          "",
          "**TypeScript**",
          "",
          block(ts),
        ].join("\n"),
      ),
    ]),
  ].join("\n\n") + "\n";

await installElm();
elmVersions.forEach(prepareElm);
const results = gather();
writeFileSync(
  join(root, "report.json"),
  JSON.stringify(results, null, 2) + "\n",
);
writeFileSync(join(root, "REPORT.md"), render(results));
console.error("wrote report.json and REPORT.md");
