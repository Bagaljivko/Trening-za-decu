// Feeds sample tool calls to .claude/hooks/guard.mjs. Nothing in them is executed. Run: node tests/guard.test.js
const { spawnSync } = require("child_process"), path = require("path"), assert = require("assert");
const ROOT = path.join(__dirname, "..");
const run = tool_input => {
  const r = spawnSync(process.execPath, [path.join(ROOT, ".claude/hooks/guard.mjs")], { input: JSON.stringify({ tool_input }), encoding: "utf8", env: { ...process.env, CLAUDE_PROJECT_DIR: ROOT } });
  return r.status === 2 ? "block" : r.status !== 0 ? `crash: ${r.stderr}` : r.stdout.includes('"ask"') ? "ask" : r.stdout ? `noise: ${r.stdout}` : "ok";
};
const cmd = (want, command) => assert.strictEqual(run({ command }), want, command);
const file = (want, f) => assert.strictEqual(run({ file_path: path.join(ROOT, f) }), want, f);

cmd("block", "git push -f origin main");
cmd("block", "git push origin x --force");
cmd("block", "git commit --no-verify -m 'x'");
cmd("block", "git commit -m 'x' --no-verify");
cmd("block", "rm -rf ~/");
cmd("block", "git reset --hard && git push -f");
cmd("block", "cat <<'EOF' > a; git push -f\ntext\nEOF");
cmd("ask", "git reset --hard HEAD~1");
cmd("ask", "git checkout .");
cmd("ok", "git push --force-with-lease origin x");
cmd("ok", "git push -u origin x\nrm -f a.txt");
cmd("ok", "git commit -m \"never git push -f here, or --no-verify\"");
cmd("ok", "cat <<'EOF' > a\ngit push -f\nEOF");
cmd("ok", "rm -rf node_modules");
file("block", ".env");
file("block", ".env.local");
file("ok", ".env.example");
file("ok", "index.html");
file("ask", ".github/workflows/tests.yml");
file("ask", ".claude/settings.json");
console.log("OK");
