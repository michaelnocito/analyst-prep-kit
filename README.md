# Skill by Skill

A browser-based learning suite for the Excel, SQL and Tableau skills you use at work. Three kits, no install, with optional sign-in to sync your progress across devices.

**Live:** https://michaelnocito.github.io/analyst-prep-kit/

## What's here

| Part | What it is | How you practice |
|---|---|---|
| [Excel kit](excel/) | 78 short lessons for everyday office work | Formulas checked by the result they give, a PivotTable builder, Free Lab |
| [SQL kit](sql/) | 78 short lessons, from SELECT to window functions | Queries run in a real SQLite database in the browser |
| [Tableau kit](tableau/) | 62 short lessons, from reading a dashboard to building one | Charts you build on a practice screen, and formulas checked by the result they give |
| [SQL Drill](drill/) | 6 tracks, 69 drills, plus Keep going mode | One query at a time, each with one new idea |
| [Guides](guides/) | 43 how-to guides | Explained first, with a short question per section |

The [Sprint games](https://michaelnocito.github.io/prep-companion-apps/) (Excel, SQL and Tableau, 14 short lessons each) live in [their own repo](https://github.com/michaelnocito/prep-companion-apps).

*Trimmed to Excel and SQL on 2026-12-07. The Tableau kit came back, rebuilt, on 2027-01-01. The other kits are in `99_Archive/2026-12_kits/` (see `MANIFEST.md`). The mixed Excel and SQL review page that used to sit at `final/` was retired on 2026-12-24. Old addresses go to the home page.*

## How a lesson works

A lesson opens on its first question, with the idea in a few lines above it and a worked example one tap away. You try it, see the result, and the help steps in after a miss: part of the answer first, the whole answer second. Lessons come back later as short reviews.

The kits also use the "Say It Out Loud" method: read a query or formula piece by piece in plain words. If you can say what each part does, you own it.

```sql
SELECT name FROM customers WHERE status = 'active';
```

- `SELECT name`: get the name column
- `FROM customers`: from the customers table
- `WHERE status = 'active'`: only rows where status is active

## Tech

- One self-contained `index.html` per kit. No build step.
- Light or dark follows the device until you pick one. The look is shared across pages (`localStorage` key `candy.theme.v1`).
- Progress is saved in `localStorage`. Signing in syncs it (`assets/apk-cloud.js`), and the home page can export and import it as a code (`assets/apk-sync.js`).

## Status

Actively in development. Content and layout may change between sessions. Updates keep your saved progress.

## License & credits

Built by [Michael Nocito](https://michaelnocito.github.io). The CONTOSO and DataBridge Analytics datasets are fictional.
