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

const block = (output: string | undefined, lang = ""): string =>
  output === undefined
    ? "_missing_"
    : output === ""
      ? "_compiled without errors_"
      : ["```" + lang, output, "```"].join("\n");

// Line diff via longest common subsequence; the outputs are a few dozen lines.
const diff = (before: string, after: string): string => {
  const a = before.split("\n");
  const b = after.split("\n");
  const lcs = Array.from({ length: a.length + 1 }, () =>
    new Array<number>(b.length + 1).fill(0),
  );
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      lcs[i]![j] =
        a[i] === b[j]
          ? lcs[i + 1]![j + 1]! + 1
          : Math.max(lcs[i + 1]![j]!, lcs[i]![j + 1]!);
  const lines: string[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      lines.push(`  ${a[i]}`);
      i++;
      j++;
    } else if (
      j >= b.length ||
      (i < a.length && lcs[i + 1]![j]! >= lcs[i]![j + 1]!)
    )
      lines.push(`- ${a[i++]}`);
    else lines.push(`+ ${b[j++]}`);
  }
  return lines.join("\n");
};

// One collapsed diff per pair of consecutive Elm versions.
const elmDiffs = (elm: Record<ElmVersion, string> | undefined): string[] =>
  elm === undefined
    ? []
    : elmVersions.slice(1).flatMap((version, index) => {
        const previous = elmVersions[index]!;
        const title = `Elm ${previous} → ${version}`;
        return elm[previous] === elm[version]
          ? [`_${title}: identical output_`]
          : [
              [
                "<details>",
                `<summary>${title}: diff</summary>`,
                "",
                block(diff(elm[previous], elm[version]), "diff"),
                "",
                "</details>",
              ].join("\n"),
            ];
      });

const prelude = `# successful-failures

A repo that produces a side-by-side comparison of errors in Elm vs Typescript.

Each subfolder of \`src\` represents a "kind of error"; each filename represents an instance of that error in its respective language.

Everything below this line is generated by \`bun run gen\`, which compiles every example and records what each compiler says. The same results are written to [\`report.json\`](report.json) as structured data, keyed by kind of error, then instance, then compiler.`;

// GitHub anchors are the lowercased heading, with -1, -2... appended to repeats.
const toc = (results: Results): string => {
  const seen = new Map<string, number>();
  const link = (heading: string): string => {
    const slug = heading.toLowerCase();
    const count = seen.get(slug) ?? 0;
    seen.set(slug, count + 1);
    return `[${heading}](#${count === 0 ? slug : `${slug}-${count}`})`;
  };
  return Object.entries(results)
    .flatMap(([kind, instances]) => [
      `- ${link(kind)}`,
      ...Object.keys(instances).map((instance) => `  - ${link(instance)}`),
    ])
    .join("\n");
};

const render = (results: Results): string =>
  [
    prelude,
    "### Table of Contents",
    toc(results),
    ...Object.entries(results).flatMap(([kind, instances]) => [
      `## ${kind}`,
      ...Object.entries(instances).map(([instance, { elm, ts }]) =>
        [
          `### ${instance}`,
          ...elmDiffs(elm),
          ...elmVersions.flatMap((v) => [`**Elm ${v}**`, block(elm?.[v])]),
          "**TypeScript**",
          block(ts === undefined ? ts : wrap(ts)),
        ].join("\n\n"),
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
writeFileSync(join(root, "README.md"), render(results));
console.error("wrote report.json and README.md");
