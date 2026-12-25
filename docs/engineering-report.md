# Engineering report

Checkup of 2026-12-25 on commit `c800c19` (version 1.13), the first one. Made by the engineering lead agent
(`.claude/agents/trening-za-decu-engineering.md`), then checked by the main session: the problems in issues #8 to #14
were reproduced in the real app with the tests' fake Google Drive, the rest was read in the code and settings.
Replace this file at the next checkup; git keeps the old one.

**In one sentence:** well built for its size, with real tests and a strict release check; the weakest part is what
happens when saving or the Drive backup goes wrong.

| # | Practice | Result | Proof, or what is missing |
|---|---|---|---|
| 1 | Clear goal | OK | bigger work starts from an issue and an agreed plan (#1, #3); `CHECKLIST.md` sets the bar |
| 2 | Structure | OK | storage, network and offline each have one place; one big `index.html` is the owner's decision |
| 3 | Tests | SMALL | 126 browser checks plus speed limits in the checklist; none for a Drive read that fails (#8) |
| 4 | Data | SERIOUS | an unreadable Drive copy is overwritten (#8); also #9, #11, #13, #14. Restore tested only with a fake Google |
| 5 | Changes | SMALL | branches and PRs; guard hooks are waiting in PR #6 |
| 6 | Security | OK | no secrets, narrowest Drive permission, no server; the Google client ID is public by design |
| 7 | Failures | SMALL | Drive errors are shown, but failed saving is silent (#10) and Drive calls have no time limit (#12) |
| 8 | Release | SMALL | one path to live, checked after each release; no written way back (#16) |
| 9 | Handover | SMALL | two documents describe the GitHub tests wrongly (#15); fuller handoff in PR #6 |
| 10 | Learning | OK | lessons go to the Cookbook at the end of each session |

## Fix first
1. **#8, SERIOUS, small job:** restoring on a new phone with a broken connection can empty the Drive copy.
2. **#9, medium job:** two open windows can erase each other's workout.
3. **#10, small job:** when the phone can't save, the app says "Bravo!" and the workout is lost.

Then #11, #12 and #13 (all in `drive.js`, best done together with #8), and #14, #15, #16.

## Changed from the agent's draft
- Practices 1 and 10 went from SMALL to OK: the plans are in the issues and the lessons are in the Cookbook.
- #13 was added by the main session, from the Cookbook's warning about Drive backups. The other half of that warning,
  deleting local data that is missing from the copy, does **not** happen here: the app only adds, and deletes only what
  was deleted on purpose.

## Not checked
Real Google sign-in and restore, real phones and tablets, whether Drive's own version history could bring back an
overwritten copy, and the picture tools.
