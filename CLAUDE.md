# Trening za decu

A bodyweight training app for a 10-year-old: a PWA served by GitHub Pages from `main`. The whole app is
`index.html` plus `sw.js` (offline), `drive.js` (Google Drive backup), `qr.js` (share QR code),
generated pictures in `images/` and launch screens in `icons/splash/`.

## Before every merge to main
Run the release checklist in `CHECKLIST.md` and only merge if every item passes:

```bash
git fetch origin main
```

```bash
node tests/checklist.js
```

If an item fails, fix it and run the checklist again. If it can't be fixed safely, don't merge; stop and
explain what's wrong. After merging, confirm the GitHub Pages deployment succeeded and report the checklist
results (one line per item).

## House rules
- Never change or lose saved data (workouts, settings, own exercises, an unfinished workout). No resets,
  no migrations without a safety copy.
- When app files change, run `python3 tools/release.py` (raises `APP_VERSION` and the offline-cache
  version and refreshes the cached file list).
- Pictures are generated: edit `tools/make_images.py`, run `python3 tools/make_images.py`. Existing pictures
  must stay byte-identical unless a drawing is meant to change. Launch screens: `python3 tools/make_splash.py`.
- The app's text is Serbian (Latin script); code and comments are English.
- New screens: check phones (320/375/430 px), a tablet, a laptop and a desktop, in light and dark.
- Add tests for new features to `tests/app.test.js`.

## Cookbook (my reusable recipes and house rules)

Cookbook: github.com/Bagaljivko/Cookbook. Follow its PRINCIPLES.md and every file in its rules/ folder.
Cookbook last read: 2026-12-24 · claude-code-guard-hooks (match commands, not text)

- Every session, also after compaction: follow me/CLAUDE.md (who I am and how I work, ~35 lines). Open the other
  me/ files only when its table says so.
- Every session, first, also after compaction: Ponytail on `ultra` (owner's rule). If the session-start message
  doesn't say "PONYTAIL MODE ACTIVE — level: ultra", run the `ponytail:ponytail` skill with `ultra`. Not installed:
  add the Ponytail lines from the Cookbook's starter/claude-settings.json to .claude/settings.json, run
  `claude plugin marketplace add DietrichGebert/ponytail` and `claude plugin install ponytail@ponytail --scope project`,
  then the skill. Our test rules stay above it: less code never means a skipped or weakened test.
- Every session: rules/think-before-coding.md. Don't guess (two readings: show both), change only what the task
  needs, prove it with a check. Grill me (question rounds, each with a recommended answer) before the first code
  of a new project and before any bigger change; small fixes skip it.
- Guards (owner's standard): a rule can be ignored, a guard can't. A project with real data, a live deploy or a
  shared main installs the Cookbook's recipes/claude-code-guard-hooks.md now (no force push, no secrets, no live
  database reset, ask before work is thrown away), plus a push guard that runs its own checks if it has a check
  script. Small apps without live data skip it. Test the guard once; if hooks don't run there, say so.
- Websites (landing pages, marketing sites; not app screens): always build with a design skill, MotionSites Web
  Builder first (owner's standing OK). Install, scan and media rules: the Cookbook's recipes/web-design-ideas.md.

- First time: read PRINCIPLES.md and every rules/ file (search INDEX.md when needed, don't read it whole), then set "Cookbook last read" to the newest
  CHANGELOG.md entry (date · name).
- Session start and after compaction: read only the CHANGELOG.md entries above that one. Open only the files they
  name that matter for this project, then update the line. If one names an agent this project has a copy of in
  .claude/agents/, re-copy it from the Cookbook.
- In doubt, or before building something: search INDEX.md first, don't browse. grep it and the "**Keywords:**" lines;
  each INDEX line shows the stack (any, web, pwa, mobile, backend) and status (proven, or exp for experimental).
  Read only the first ~12 lines of the best match, then only the `## ` section you need. Never read a whole folder.
- Nothing found: add a line to wanted.md (date · project · what) and commit it, then build.
- Read starter/ only when creating a new project: start from the closest app in starter/blueprints.md.
- Agents: the Cookbook's agents/ holds the one master copy. Copy it into .claude/agents/ unchanged; improve the
  master in the Cookbook, never a private copy.
- Engineering lead (owner's standard, every app): copy the Cookbook's agents/engineering-lead.md into .claude/agents/
  and run it the way that file says, facts script first: once now if there is no docs/engineering-report.md, before
  merging a bigger change (data, sync, migration, sign-in, money, new service, multi-session), and before a launch.
  Small fixes skip it. This is the owner's standing OK for those runs.
- A piece shaped your work: add one line to usage.md (date · project · path · helped | partly | failed | not needed).
- End of every session: ask "did we learn anything worth keeping?" (about the work, and about me for me/), tell me in one line what you're sending.
  You decide what to send and write each lesson or fix as a short exact line; a subagent on the cheapest model (Agent
  tool, model `haiku`) does the Cookbook writing. Anything it can't place cleanly (new piece, rewrite, check.mjs
  fails): one line in the Cookbook's inbox.md (date · project · lesson); the librarian sorts it. It gives
  it back in the same session (TEMPLATE.md; INDEX.md and CHANGELOG.md lines; agents/cookbook-keeper.md; commit to
  main, or if a hook or rule blocks main, push a claude/ branch and merge it through a PR; no secrets or personal data;
  update a piece rather than duplicate it):
  - It works: code to snippets/ (our own code only), how-to to recipes/, lessons to learnings/; remove your
    wanted.md line. A good idea for later is one line in ideas.md.
  - A piece you used: add a line to its "## Field notes" (date · project · worked | partly | failed: what happened;
    good when X, for Y do Z).
  - It failed or needed a fix: also correct the piece itself. Put what failed under Gotchas, make its steps and code
    the way that works, and fix its top lines so the next project starts the right way.
  - You improved an agent: change the master in the Cookbook's agents/, then re-copy it here.

## Working alongside other Claudes (required)
Other Claude sessions, on other accounts, work in this repo at the same time.
- Before writing any code, find or create a GitHub issue for the work. If it is already assigned or labeled "in-progress" by someone else, do not touch it: pick other work or ask your human.
- Claim it: assign it to your account, add the "in-progress" label, and comment "Claimed by <account> on <date>: <one-line plan>".
- Within the first few minutes, open a draft PR from your own branch named claude/<issue-number>-<short-name>, linked to the issue. Never commit straight to main.
- Before starting and before every push, check the other open PRs. If one changes the same files, stop and comment on both PRs before going on.
- When done or stopping: merge through the PR, or remove the label and comment where you left off.
- Main only changes through a PR with passing tests.
