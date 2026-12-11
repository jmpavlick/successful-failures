import { spawnSync } from "node:child_process";
import { readdirSync, writeFileSync } from "node:fs";
import { basename, extname, join } from "node:path";

type Lang = "elm" | "ts";
type Instance = Partial<Record<Lang, string>>;
type Results = Record<string, Record<string, Instance>>;

const root = import.meta.dirname;
const src = join(root, "src");
const bin = join(root, "node_modules", ".bin");

const compilers: Record<Lang, (file: string) => [string, string[]]> = {
  elm: (file) => [join(bin, "elm"), ["make", file, "--output=/dev/null"]],
  ts: (file) => [
    join(bin, "tsc"),
    ["--ignoreConfig", "--noEmit", "--strict", "--pretty", "false", file],
  ],
};

const compile = (lang: Lang, file: string): string => {
  const [cmd, args] = compilers[lang](file);
  const { stdout, stderr, error } = spawnSync(cmd, args, {
    cwd: root,
    encoding: "utf8",
    env: { ...process.env, NO_COLOR: "1" },
  });
  if (error) throw error;
  return `${stderr}${stdout}`.replace(/Compiling \.\.\.\s*/g, "").trim();
};

const gather = (): Results => {
  const results: Results = {};
  const kinds = readdirSync(src, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  for (const kind of kinds) {
    results[kind] = {};
    for (const file of readdirSync(join(src, kind)).sort()) {
      const ext = extname(file).slice(1);
      if (ext !== "elm" && ext !== "ts") continue;
      const instance = basename(file, `.${ext}`);
      console.error(`${ext}\t${kind}/${instance}`);
      (results[kind][instance] ??= {})[ext] = compile(
        ext,
        join("src", kind, file),
      );
    }
  }
  return results;
};

const cell = (output: string | undefined): string =>
  output === undefined
    ? "_missing_"
    : output === ""
      ? "_compiled without errors_"
      : `<pre>${output
          .replaceAll("&", "&amp;")
          .replaceAll("<", "&lt;")
          .replaceAll(">", "&gt;")
          .replaceAll("|", "&#124;")
          .replaceAll("\n", "<br>")}</pre>`;

const render = (results: Results): string =>
  [
    "# Successful failures",
    ...Object.entries(results).flatMap(([kind, instances]) => [
      `## ${kind}`,
      ...Object.entries(instances).map(([instance, { elm, ts }]) =>
        [
          `### ${instance}`,
          "",
          "| Elm | TypeScript |",
          "| --- | --- |",
          `| ${cell(elm)} | ${cell(ts)} |`,
        ].join("\n"),
      ),
    ]),
  ].join("\n\n") + "\n";

const out = join(root, "REPORT.md");
writeFileSync(out, render(gather()));
console.error(`wrote ${out}`);
