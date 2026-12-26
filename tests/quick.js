// Quick check, runs in about a second without a browser: every script parses, every offline file exists, versions match.
// .claude/hooks/guard.mjs runs it before each push. It does not replace tests/checklist.js.
const fs = require("fs"), path = require("path"), vm = require("vm"), assert = require("assert");
const ROOT = path.join(__dirname, ".."), read = f => fs.readFileSync(path.join(ROOT, f), "utf8");

const html = read("index.html"), sw = read("sw.js");
const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
assert(inline.length, "no inline script found in index.html");
inline.forEach((code, i) => new vm.Script(code, { filename: `index.html, script ${i + 1}` }));
for (const f of ["sw.js", "drive.js", "qr.js", "tests/app.test.js", "tests/checklist.js", "tests/lib.js"]) new vm.Script(`(function(require,module,exports){${read(f)}\n})`, { filename: f });

const shell = JSON.parse(/const SHELL = (\[[\s\S]*?\]);/.exec(sw)[1].replace(/,\s*\]$/, "]"));
for (const f of shell) assert(fs.existsSync(path.join(ROOT, f)), `sw.js caches a missing file: ${f}`);
const app = /const APP_VERSION = "1\.(\d+)"/.exec(html), cache = /const CACHE = "trening-za-decu-v(\d+)"/.exec(sw);
assert(app && cache && app[1] === cache[1], "APP_VERSION and CACHE differ: run python3 tools/release.py");
console.log("OK");
