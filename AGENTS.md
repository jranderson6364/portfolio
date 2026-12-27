# Portfolio: agent instructions

One page. `projects.js` holds every entry; `index.html`, `style.css` and `app.js` only draw it.

## When a project reaches a milestone
Nothing runs in the background. An agent working in a project does this when that project's pointer says a milestone was reached.

1. Open `projects.js` and find the entry by its `id`. Edit only that entry.
2. Add `{ date: "YYYY-MM-DD", text: "One plain sentence." }` to its `milestones`.
3. Fix whatever is now out of date in that entry: `status`, `next`, `facts`, `result`, `media`, and `opener` (the large visual at the top of a section).
4. Run `node check.mjs`. It must print PASS.
5. Tell Jason what changed, in one line. Do not commit, push or publish unless Jason says so.

| `id` | Section | Project |
|---|---|---|
| `frc-5531-2026` | FRC 5531 | finished, no pointer |
| `skyrunners-tilt-pod` | Skyrunners | `../skyrunners-tilt-rotor` |
| `dronehacks-2026` | DroneHacks | notes folder, not a repo |
| `driftbar` | Other projects | `../Driftbar` |
| `sf-shot-planner` | Other projects | `../sf-shot-planner` |
| `anchor` | Other projects, in progress | `../Anchor` |
| `aiphoto` | Other projects, in progress | `../aiphoto` |
| `penquire` | Other projects, in progress | `../penquire` |
| `sage`, `pokemon-tcg-agent` | Other projects | finished, no pointer |

The FRC deep dives and code excerpts are the `frc-writeup` template in `index.html` (the entry's `writeup` field points to it). The old `frc-2026-portfolio` page only redirects here; keep that repo and its Pages site on, because the link is on resumes.

An in-progress `row` can become a `card` once it has a real picture and a result. Ask Jason first; copy the fields of an existing card.

## Rules
- Only facts you can point to. Say "calculated", "tested" or "in progress" as it really is.
- Keep Jason's work separate from the team's. No teammate names.
- This folder becomes public. No private notes, contacts, internal team documents or credentials, not even in comments.
- Media goes in `media/`: images up to 1400 px wide (about 300 KB), location data removed. Originals stay where they are.
- Team pictures and figures need the team's OK before they are published.
