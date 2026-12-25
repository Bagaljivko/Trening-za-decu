# Handoff: Trening za decu

Read this first, then CLAUDE.md (how the app is built, released and tested).

## Saving GitHub minutes and Claude credits
The rules live in the Cookbook (github.com/Bagaljivko/Cookbook); follow them there, they are not copied here.
- GitHub Actions: follow `recipes/spend-fewer-github-minutes.md`. Run the full suite locally before every push;
  GitHub tests only pushes to `main`, never `.md`/`docs/` changes.
- Claude credits: follow `rules/save-credits.md` (cheapest model that fits, subagents for broad searches, no
  re-reading, `/compact` between phases). Agent models are set in `.claude/agents/`.
- Keep Ponytail on `ultra` in every session (set in `.claude/settings.json`).
- End of session: run the Cookbook give-back on the cheapest model (a `haiku` subagent); anything it can't place
  goes as one line in the Cookbook's `inbox.md`.
- Follow `rules/think-before-coding.md`: grill the owner (question rounds) before a new project or a bigger change.

## Is it well built?
[engineering-report.md](engineering-report.md): the last engineering checkup, with one issue per open problem. The agent
that makes it runs before a bigger change is merged and before a launch (CLAUDE.md, "Engineering lead").
