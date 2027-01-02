# Changelog

All notable changes to Skill by Skill (formerly the Analyst Prep Kit). Loose Keep-a-Changelog
conventions; semver where it makes sense for a static-site product:
- `MAJOR.MINOR.PATCH`
- PATCH = bug fixes only (no UX change)
- MINOR = new features or visible UX changes, no breaking content reorg
- MAJOR = structural changes that invalidate prior progress / URLs

---

## [4.94.0] - 2027-01-02

### Added
- The Excel tables guide 3.1 has a screenshot at each menu step, with a ring around what to click. They're whole windows from Excel for the web, and on a phone each one starts at the ring.
- A simple drawing of the AutoCorrect box, because that setting is only in Excel on Windows.
- `tools/page-pieces/helper-screenshot.html`, so other guides can use the same picture frame.

### Changed
- The steps now say what's different in Excel for the web: Insert and Table instead of Ctrl+T, Name Manager instead of Define Name, Apply instead of OK, and Values only under the Paste arrow.
- The step for the headings box says to check it yourself, because Excel didn't check it for a list with only text.

## [4.93.0] - 2027-01-02

### Changed
- The Excel tables guide 3.0 is now a how-to page, in the same shape as the other guides redone this week. It names the problem, totals that miss new rows, gives the answer, Ctrl+T, and goes straight into the steps.
- New title, "How to Make an Excel Table That Grows as You Add Rows". The address is the same.
- Ten sections became eight tasks, and all of them use the same 16 orders. Extra detail is folded, one tap away.
- Two lines were corrected. Dragging a table formula sideways changes its column, but copying and pasting it doesn't. A chart picks up new rows by itself when it shows the whole table, and it may miss them when it shows part of it.

### Added
- What to do when a table stops growing, starting with the setting that controls it.
- Why a dropdown needs a named list when the choices are on another sheet.
- `tables-practice.xlsx`, the 16 orders as an ordinary list, with a commission rate and a sheet of products.
- Fifteen sources, checked on January 2, 2027, a Listen button on every task, a wellness ad, a box that points readers to the Excel Kit, and products that fit.

### Kept
- Every old section address, including the ones the four retired guides on named data, the $ sign, dropdowns and Paste Special forward to. The copy buttons and the practice questions. Version 2.0 is in `99_Archive`.

## [4.92.1] - 2027-01-01

### Changed
- The opening of the SQL query guide (5.1) is shorter and plainer. It says what the first two lines do, then tells you to add a line when you need one.

## [4.92.0] - 2027-01-01

### Changed
- The SQL foundations guide 5.0 is now a how-to page, in the same shape as the other guides redone this week. A three-line query to look at a table is at the top, beside a list of what each line is for.
- New title, "How to Write a SQL Query, One Line at a Time". The address is the same.
- The eight sections are in the order you'd write a query: look at a few rows, keep the ones you need, empty values, name and sort, count and average, group, keep some groups, and errors.
- It uses the same 10 help desk tickets with a shorter column name. Every query was run in SQLite, PostgreSQL, MySQL and DuckDB, and each result on the page is the real output.

### Added
- A list of common error messages with what to do about each one.
- What happens when AND and OR are used together, when whole numbers are divided, and when empty values come first in a sorted list.
- Sources for how each database behaves, checked on January 1, 2027.
- A Listen button on every section, a wellness ad, a box that points readers to the SQL Kit, and three books.

### Kept
- Every old section address, including the ones the five retired guides, the SQL Kit lessons and SQL Drill use. The three checks for moving data, the copy buttons and the practice questions. Version 4.1 is in `99_Archive`.

## [4.91.0] - 2027-01-01

### Changed
- The SQL duplicates guide 5.0 is now a how-to page, in the same shape as the other guides redone this week. The query that lists what repeats is at the top, with a picture of the rows it finds.
- New title, "How to Find Duplicate Rows in SQL and Keep the Right One". The address is the same.
- Eight sections became seven tasks: find what repeats, see the whole rows, choose the columns, keep one, delete the rest, names spelled differently, and two copies of a table.
- The tables are smaller, 8 customers, 6 companies and 6 orders. Every query was run in SQLite, PostgreSQL, MySQL and DuckDB, and each result on the page is the real output.
- Comparing two tables starts with EXCEPT, which needs no list of columns.

### Added
- How to delete the extra rows in each database, and why the query needs a line about empty values.
- A unique index, so that the same rows can't come back.
- A short note on where misspelled names came up in the Music Hidden Gems project.
- Sources for how each database behaves, checked on January 1, 2027.
- A Listen button on every task, a wellness ad, a box that points readers to the SQL Kit, and three books.

### Fixed
- The old page said that rows minus different IDs is always the number of extra rows. That isn't so when some IDs are empty, and the new page says why.

### Kept
- Every old section address, including the ones the five retired guides and the SQL Kit lessons use. The eight checks before a report, the copy buttons and the practice questions. Version 4.1 is in `99_Archive`.

## [4.90.0] - 2027-01-01

### Changed
- The Tableau aliases guide 6.0 is now a how-to page, in the same shape as the other guides redone this week. Renaming values comes first, because that is what people look for, and the answer is in the opening.
- New title, "How to Rename Values in Tableau With Aliases". The address is the same.
- Eight sections became six tasks: rename the values, rename the field, a missing Aliases option, two spellings, a drill-down, and sorting.
- The kit box, the top bar and the footer point to the Tableau Kit.
- The Tableau dashboard guide 6.1 points to the Tableau Kit too, in its kit box, top bar, footer and lesson list.

### Added
- A practice file with 120 made-up orders, and a picture of each chart before and after.
- What to do with a column of 0 and 1, with the word Null, with a source that a coworker published, and with a long list of codes.
- A Listen button on every task, a wellness ad, and three products.

### Fixed
- Aliases and renaming a field are in the first part of the Tableau Desktop Foundations exam, which is 23% of it. Version 5.0 put them in the second part.
- A field from a published source can have aliases after all, if you duplicate it first.
- "Item 10 before Item 2" has a shorter fix. Tableau's help says data source order usually reads 10 as a whole number.
- Tableau's sort menu has five choices, and not four. Nested is the fifth.

### Kept
- Every old section address, including the ones the retired hierarchy and sorting guides forward to, and the one the Tableau Kit links to. Version 5.0 is in `99_Archive`.

## [4.89.0] - 2027-01-01

### Added
- The Tableau Kit is back as the third Skill by Skill kit, release 1.0.0, in the look and lesson flow of the Excel and SQL kits. It has 62 short lessons and 463 questions. All 30 lessons of the December kit are in it, and 32 are new.
- It starts where work starts: read a dashboard, build a first chart, pick the chart that answers the question, then put a dashboard together. Formulas come after that, and level of detail is optional.
- Three kinds of question made for a drag-and-drop tool: build the chart on a practice worksheet, find a part on Tableau's own screen, and set up a dashboard. Each one works by tap, by keyboard and by dragging.
- Formulas can be answered with Blocks, Fill or Type. The first miss shows half the formula and the second shows all of it. An answer after the full reveal doesn't count.
- A goal called Review the Year, a Check the Claim case and My data practice.
- A Tableau tile on the home page, in search, on the 404 page, in the sitemap, and under More in the Excel and SQL kits.

### Changed
- The home page says "Excel, SQL and Tableau for everyday business work".
- Progress in the Tableau Kit syncs when signed in, and it travels with the export code. It keeps its own saved-data name, so December progress carries over and the other kits are untouched.
- `tableau/plan/`, `tableau/viz-drill/` and `tableau-cert/` forward to the kit.

### Fixed
- The December kit counted a level of detail total once for every order. Tableau's help says a total like that is counted once per group, so the formula engine was corrected, and so were the four lessons that taught it.

## [4.88.0] - 2027-01-01

### Changed
- The Tableau dashboard guide 6.0 is now a how-to page, in the same shape as the other guides redone this week. It starts where people get stuck, which is that a dashboard comes after the charts, and the first click is in the first section.
- New title, "How to Build Your First Tableau Dashboard". The address is the same.
- Ten sections became eight tasks: open a file, one chart, two more, title and color, the dashboard, a filter, the size, and sharing. Joins, formulas, filter order and the exam are folded, one tap away.
- Three charts in place of four, the same three as in the dashboard Michael published, with a picture of what each one should look like.
- Checked again at Tableau's help pages on January 1, 2027. New dashboards have a fixed size, downloads from Tableau Public can be turned off, and saving over a published workbook sets its view count back to zero.

### Added
- A practice file with 7,043 made-up customers, so nobody has to add columns first. It is a changed copy of IBM's sample, and the license is beside it.
- How to let people filter by clicking a bar, with the numbers they should see.
- A Listen button on every task, a wellness ad, a box that points readers to the Excel Kit, and three products.

### Removed
- The fourth chart, with the circles. Version 5.0 is in `99_Archive`.

### Kept
- Every old section address, including the ones the eleven retired Tableau guides forward to. The exam numbers and six practice questions.

## [4.87.0] - 2027-01-01

### Changed
- SQL JOINs 5.0 is now a how-to page, in the same shape as the other guides redone this week. It names the problem, a join that repeats or loses rows, and gives one counting query that shows which of the two it is.
- New title, "How to Fix a SQL Join That Repeats or Loses Rows". The address is the same.
- One made-up set of orders and payments runs through the page, in place of games and reviews. Every query was run in SQLite, PostgreSQL, MySQL and DuckDB, and each result on the page is the real output.
- The wording is plain and spoken, in the calm look of the Excel kit. Extra detail is folded, one tap away.
- The stand-in for FULL JOIN in MySQL uses UNION ALL. The old text said UNION, which drops real rows that look the same.
- The retired self join guide now forwards to the note on joining a table to itself.

### Added
- Why a LEFT JOIN with a WHERE still loses rows, how to keep only the latest row, and how to join a third table without multiplying rows.
- A short note on where this came up in the Music Hidden Gems project.
- Sources for how each database joins, checked on January 1, 2027.
- A Listen button on every task, a wellness ad, a box that points readers to the SQL Kit, and two books at the end.

### Removed
- The example about true and false stored as words, which isn't about joins. Version 4.1 is in `99_Archive`.

### Kept
- "Watch it work", the step by step animation of a join, now on the orders and payments.
- Every old section address, including the ones the five retired guides forward to. The copy buttons, six practice questions and the SQL Drill link.

## [4.86.0] - 2027-01-01

### Changed
- pandas Essentials 6.0 is now a how-to page, in the same shape as the other guides redone this week. It names the problem, NaN in a table, and gives the two lines that fix it before anything else.
- New title, "How to Fill or Drop Missing Values (NaN) in pandas". The address is the same.
- Ten sections became eight tasks. Filling and dropping come first, and reading a CSV, joining and adding up by month come after, each with its steps, its result and a way to check it.
- Every example was run again on pandas 3.1.2, and each result on the page is the real output. They were also run on pandas 2.3.3, where only the anti join doesn't exist yet.
- The wording is plain and spoken, in the calm look of the Excel kit. Extra detail is folded, one tap away.
- The retired pivot table guide now forwards to a note on pivot tables.

### Added
- A section on why `fillna()` seems to do nothing: results that weren't saved, `inplace=True` on one column in pandas 3, and gaps that don't look empty to pandas.
- What changed in pandas 3.0 and 3.1, checked at the pandas documentation on January 1, 2027, and cited.
- `orders.csv`, the 16 orders with nothing missing, and `new_orders.csv`, a small file with the usual import problems. The examples load them by address, so there is nothing to save first.
- A Listen button on every task, a wellness ad, a box that points readers to the SQL Kit, and two products at the end.

### Kept
- Every old section address, including the ones the six retired pandas guides forward to. The practice file, the copy buttons and six practice questions. Version 5.0 is in `99_Archive`.

## [4.85.0] - 2027-01-01

### Changed
- Excel Dates 5.0 is now a how-to page, in the same shape as the other guides redone this week. It names the problem, dates saved as text, gives the answer, and goes straight into the five steps.
- New title, "How to Fix Excel Dates That Won't Sort or Change Format". The address is the same.
- Ten sections became eight tasks, each with its steps, its result and a way to check it. Extra detail is folded, one tap away.
- A swapped day and month has its own section, with steps that tell Excel which country a file came from.
- The wording is plain and spoken, in the calm look of the Excel kit.
- Every formula was run again on the example orders, and menu names were checked at Microsoft on January 1, 2027, and cited.

### Added
- `dates-practice.xlsx`, the 16 orders with their dates saved as text and as real dates, and `day-first.csv`, four dates written day first.
- A formula that puts the day and month back when the original file is gone.
- A Listen button on every task, a wellness ad, a box that points readers to the Excel Kit, and two products at the end.

### Kept
- Every old section address, including the ones the three retired guides on number formats, CSV imports and garbled letters forward to. The practice files, the copy buttons and six practice questions. Version 4.0 is in `99_Archive`.

## [4.84.1] - 2027-01-01

### Fixed
- Opening a note in the large datasets, SQL database and pivot table guides no longer pushes its title to the middle. The guides are now 4.2, 4.2 and 6.1, and `tools/page-pieces` has the same fix for later pages.

## [4.84.0] - 2027-01-01

### Changed
- SQL Comments 5.0 is now a how-to page, in the same shape as the large datasets, SQL database and pivot table guides. It names the problem, gives the answer, and shows a query with its comments in gray.
- New title, "How to Comment in SQL Without Breaking Your Query". The address is the same.
- Hiding several lines at once moved up to second place, because that is what people look for after the syntax.
- The wording is plain and spoken, in the calm look of the Excel kit. Extra detail is folded, one tap away.
- Every query ran again in SQLite, PostgreSQL 16, MySQL 8.0 and DuckDB where it applies. The SQL Server and Oracle commands follow the makers' own pages and were not run.
- The example queries put a space after the two dashes, so they also run in MySQL.
- The retired "syntax by database" guide now forwards to that table itself.

### Added
- Sources for the syntax, the shortcuts and the commands, checked on January 1, 2027.
- DuckDB in the table description commands, and a script that makes the example tables.
- A Listen button on every task, a wellness ad, a box that points readers to the SQL Kit, and the Excel book next to the SQL book at the end.

### Removed
- Snowflake from the syntax table, because its rules could not be confirmed in its documentation.

### Kept
- Every old section address, including the ones the four retired comment guides forward to. The pictures from three real projects, the copy buttons and six practice questions. Version 4.1 is in `99_Archive`.

## [4.83.0] - 2027-01-01

### Added
- How to Handle Large Datasets 4.1 and How to Set Up a SQL Practice Database 4.1 have a box that points readers to the SQL Kit, and a second mention of the Excel Kit.

## [4.82.0] - 2027-01-01

### Changed
- Excel Pivot Tables 6.0 is now a how-to page, in the same shape as the large datasets and SQL database guides. It names the problem, gives the answer, and goes straight into the five steps.
- New title, "How to Make a Pivot Table in Excel and Check the Totals". The address is the same.
- Ten sections became eight tasks, each with its steps, its result and a way to check it. Extra detail is folded, one tap away.
- The wording is plain and spoken, in the calm look of the Excel kit.
- Menu names and version facts checked at Microsoft on January 1, 2027, and cited. Corrected: an empty cell stopped causing Count instead of Sum in 2018.

### Added
- `orders.xlsx`, the 16 orders from the examples as an Excel table, to follow along with.
- Show items with no data, as the quick way to bring back a missing month.
- A Listen button on every task, a wellness ad after the first pivot table, and two products at the end.
- A box that points readers to the Excel Kit, and a second mention of the SQL Kit. `tools/page-pieces` has it in an Excel and a SQL version.

### Kept
- Every old section address, including the ones the retired slicer, percentage and growth guides forward to. The copy buttons and six practice questions, closed until opened. Version 5.0 is in `99_Archive`.

## [4.81.0] - 2027-01-01

### Changed
- How to Set Up a SQL Practice Database 4.0 is now a how-to page, in the same shape as the large datasets guide. It names the problem, gives the answer (one app and one file), and goes straight into the setup.
- New title, "How to Set Up a SQL Practice Database on Your Computer". The address is the same.
- The ready-made Chinook database comes first, so a reader runs a query before choosing between databases. Seven tasks, each with its steps and results. Extra detail is folded, one tap away.
- The wording is plain and spoken, in the calm look of the Excel kit.
- Facts checked at their sources on January 1, 2027, and cited. Every query was run again and matches the result printed under it.

### Added
- A Listen button on every task, a wellness ad after the setup, and the SQL, Excel and migration books on Leanpub.
- First queries on one table, and a note that SQLite Online can open the same database in a browser.

### Kept
- Every old section address, the practice files, the copy buttons, the forwarding to part 2, and six practice questions, closed until opened. Version 3.1 is in `99_Archive`.

## [4.80.0] - 2027-01-01

### Changed
- How to Handle Large Datasets 4.0 is now a how-to page. It names the problem, gives the answer, and goes straight into the first fix.
- New title, "How to Handle Large Datasets Too Big for Excel". The address is the same.
- Seven tasks, each with its steps and a way to check the result. Extra detail is folded, one tap away.
- The wording is plain and spoken. Steps, tables and buttons stay short.
- The calm look of the Excel kit: raised gray-edged boxes, softer titles, plain header icons.
- Facts checked at their sources on January 1, 2027, and cited. Corrected: recent Excel versions can show a notice before converting a CSV, connecting to a database from the Get Data menu is for Windows, and query folding after a typed SQL statement stops by default.

### Added
- `tools/page-pieces`: the opening, the wellness ad, the two product ads and the fold-outs, ready to copy into other pages.
- A Listen button on every task, with a voice picker. Nothing plays until it is pressed.
- A wellness ad in the page, after the first fix, with four small tiles. Taps are counted as `wellness_click`.
- Excel for Everyday Work, SQL and Excel Workbooks and Spreadsheet Cleaner, beside the SQL workbook that was already there.

### Kept
- Every old section address, the copy buttons, the quick fixes, the related guides, and six practice questions, closed until opened. Version 3.0 is in `99_Archive`.

## [4.79.0] - 2026-12-30

### Added
- Skill by Skill home page: the same small "Wellness at Your Desk" box as the kits, last on the page, with links to the wellness pages and the apps. Taps are counted as `wellness_click`.

## [4.78.1] - 2026-12-30

### Changed
- Excel kit 2.9.1 and SQL kit release 52: the "Wellness at Your Desk" box is smaller, with small icons beside the names, and it is always the last box on the page. On Lesson done it moves below the path.

## [4.78.0] - 2026-12-30

### Added
- Excel kit 2.9.0 and SQL kit release 51: a "Wellness at Your Desk" box with six pictures that open the wellness pages, and a link to the apps. It sits below the lessons on Home, and below Keep going when a lesson is done.
- Taps on it are counted as `wellness_click`, with the kit and the place.

### Kept
- The way into a lesson stays first. Lessons, questions, ids and saved progress are unchanged, and the box never shows inside a lesson.

## [4.77.0] - 2026-12-29

### Changed
- Excel kit 2.8.0 and SQL kit release 50: on the second miss, the answer fills itself in. It is tinted and tagged "Filled in for you", and the question ends as "Done, with help", which doesn't count as correct and comes back later, as before.
- It works in Blocks, Fill and Type, and in put-in-order and PivotTable questions the second time around.
- In Fill, a try that can't run is free once, then counts toward the second miss. In Blocks and Type, those tries stay free.

## [4.76.1] - 2026-12-29

### Fixed
- Excel kit 2.7.2 and SQL kit release 49: Fill questions no longer lock. A blank accepts the right answer when the `=`, a parenthesis or the words beside it are typed too, or when the whole formula or query is typed in.
- After the first half is shown, "Show me the whole formula" (or query) is always there, so errors can't leave anyone stuck.
- "Start with this half" stays in Fill when that half holds the blank.
- The gap grows as you type, so the start of a long answer stays in view.
- Excel kit: a SUMIF with text as its sum range left the Check button gray. It now gives a result.

### Kept
- Questions, answers, explanations, lesson ids, saved progress. Wrong answers still count as a miss.

## [4.76.0] - 2026-12-29

### Changed
- Skill by Skill home page: the calm white look of the kits. One start box holds the main button and search. Excel, SQL, SQL Drill, Sprint games and Keygarden are on one list beside it.
- "Say It Out Loud" is now "How every lesson works", and holds the three steps that had their own card.
- The bottom button bar on phones is gone. Its buttons are in the start box.

### Kept
- Every link, search, sign-in, saved progress and the progress code.

## [4.75.0] - 2026-12-29

### Changed
- SQL kit release 48: the same calm white look as Excel kit 2.7. Boxes have a raised gray edge, titles are softer, the main button is small and pale, and the palette is a plain icon in the header.
- SQL kit: each unit has a soft tint on the path, the idea above a question shows in full, and Lesson done shows its three numbers again.
- Excel kit 2.7.1: the Start and Resume marks on All lessons are pale, like the main button.

### Kept
- Questions, answers, explanations, lesson ids, saved progress.

## [4.74.0] - 2026-12-29

### Changed
- Excel kit 2.7.0: a calm white look with a little color. Boxes have a raised gray edge, titles are softer, and the main button is small and pale.
- Excel kit: the palette is a plain icon in the header, on Home and in lessons.
- Excel kit: each unit has a soft tint on the path, and one small object marks the current unit.
- Excel kit: the idea above a question shows in full, with the line back to the last idea. "Read more" is gone. An example stays one tap away.
- Excel kit: answers and the result box are white, with color on the right answer. Lesson done shows its three numbers again.

### Kept
- Questions, answers, explanations, lesson ids, saved progress. The SQL kit is unchanged.

## [4.73.3] - 2026-12-29

### Changed
- The 11 SQL guides link the SQL workbook on Leanpub, where readers can look through a sample. They linked to Gumroad before. Other pages keep their Gumroad links.

## [4.73.2] - 2026-12-29

### Fixed
- Excel kit 2.6.3 and SQL kit release 47: after skipping ahead, Continue on All lessons, Notes and the other list pages opens the same lesson as Home. It opened the first unfinished lesson before.

## [4.73.1] - 2026-12-29

### Fixed
- Excel kit 2.6.2 and SQL kit release 46: on a PC, the button at the foot of All lessons, Notes and the other list pages fits its words. Phones keep the wide bottom button.
- Excel kit: Close in the Menu fits its word, same as the SQL kit.

## [4.73.0] - 2026-12-29

### Changed
- SQL kit release 45: the lean Home and lesson pages, same as the Excel kit. A first visit opens on the first question. Coming back shows one button to the question where you stopped, beside the unit path.
- SQL kit: a Menu holds Notes, All lessons, Quick practice, Your progress, colors, sign in, More and About. SQL Drill stays on Home. The placement check is on a first visit and on All lessons.
- SQL kit: a pick-one question is answered with one tap. The result, Run and Next sit under the answers. On a PC, build and write questions show their tables beside them.

### Fixed
- SQL kit: the five optional units can be opened again, from All lessons.

### Removed
- SQL kit: Open Lab, the story card and the term of the day tile. The old Open Lab address opens Home. The manager's questions are on All lessons, and the terms are in Notes.

### Kept
- Questions, answers, explanations, lesson ids, saved progress. The Excel kit is unchanged.

## [4.72.1] - 2026-12-29

### Fixed
- Excel kit 2.6.1: on Lesson done at PC width, opening a unit on the path leaves no gap beside it.

## [4.72.0] - 2026-12-29

### Changed
- Excel kit 2.6.0: lesson pages match Home. A pick-one question is answered with one tap. The result, Check and Next sit under the answers, sized to their words.
- Excel kit: the idea above a question shows up to three lines, with "Read more, with an example" for the rest. Show the idea and Flag are links under the answers.
- Excel kit: on a PC, a wide sheet gets more of the page and keeps its scroll bar in view. Sheets can be scrolled with the keyboard.
- Excel kit: Lesson done shows what was finished, one Keep going button and the unit path.

### Kept
- Questions, answers, explanations, lesson ids, saved progress. The SQL kit is unchanged.

## [4.71.0] - 2026-12-29

### Changed
- Excel kit 2.5.1: the unit path is back on Home. Coming back shows one card with the lesson, how far along it is and a button, beside "Your path", where the units are joined by a line and open to their lessons. A first visit shows the path under the first question.
- Excel kit: the Home button is sized to its words. It replaces the large color panel. Quick practice and All lessons have their own rows.

### Kept
- Lesson ids, questions, saved progress. The SQL kit is unchanged.

## [4.70.0] - 2026-12-29

### Changed
- Excel kit 2.5.0: a lean Home. A first visit opens on one line about the kit and the first question, answered right there. Coming back shows one big button to the question where you stopped.
- Excel kit: a Menu holds Notes, All lessons, Quick practice, Your progress, colors, sign in, More and About. All lessons opens each unit with the manager's question. Your progress has the stats, flagged questions, goal, claims, achievements and My data on one page.

### Removed
- Excel kit: Open Lab. Its old address opens Home. The term of the day tile is gone too; its terms are in Notes.

### Kept
- Lesson ids, questions, saved progress. The SQL kit is unchanged.

## [4.69.0] - 2026-12-28

### Added
- SQL kit release 44: a "Try SQL Drill" tile on Home, below the More row and above Go further. It matches the card on SQL Sprint.

### Kept
- Lesson ids, question order, saved progress.

## [4.68.2] - 2026-12-28

### Fixed
- 24 guides retired in earlier trims now redirect to the closest current guide instead of the 404 page. Two Power BI guides with no close match go to the guides index.

### Kept
- The retired guides stay in 99_Archive/guides. No current page, link or sitemap entry changed.

## [4.68.1] - 2026-12-28

### Fixed
- Excel kit 2.4.6: the question about checking an AutoSum total names the cells to select and says where to read Sum. "Drag over" now reads "select" in all seven places it appeared.

### Kept
- Lesson ids, question order, saved progress.

## [4.68.0] - 2026-12-26

Each page's own job comes first: fixes from a second live look, and things a style rule had taken away are back.

### Added
- Hub search finds SQL Dry Run, NEXUS SQL Mystery and Tableau Archaeology again.
- A new 404 page in the site's look, with links home, to the kits and to the guides.
- Guides page: on a phone the topic buttons fade at the edge while more are waiting to the right.

### Changed
- Excel kit 2.4.5 and SQL kit release 43: on a phone, more of the answers show when a question opens. A formula or query that can't run says what is off and no longer costs the first try; the first half of the answer is one tap away. Check the Claim keeps its question in view. Lesson labels are darker.
- About, Privacy and Terms use the width of a computer screen. The wording is the same.
- Excel IF guide: the error section says which errors can come from the data.

### Fixed
- Guides: short pieces of code, times and form names stay on one line; section titles keep their full letters above the question bar; the contents list has no scroll bar when every row fits; long source links wrap; review links keep their spaces.

### Kept
- Lesson ids, question order, saved progress.

## [4.67.2] - 2026-12-25

### Fixed
- Excel kit 2.4.4: on a phone, long formulas in 12 questions wrap inside the screen. Before, they ran off the right edge.

## [4.67.1] - 2026-12-25

### Fixed
- SQL kit release 42 and Excel kit 2.4.3: on an iPhone the question stays at the top of the screen while you scroll, down to the end of the page, with the keyboard open or closed. It no longer slides down over the page. Inside an app, it stops below the app’s own top bar.
- SQL kit: tapping the typing box no longer zooms the page in and cuts off the right edge.

### Kept
- Lesson ids, question order, saved progress.

## [4.67.0] - 2026-12-25

Guide fixes from looking at the live pages in a browser, at PC and phone widths.

### Changed
- Answers that mix words and code read as one line of text and no longer break inside a word.
- Long code and formulas wrap or are laid out on more lines, so nothing runs off the edge.
- Small bar pictures are true to their value, and table picture labels line up with their values.
- Tables fit phones better, and dates and ids stay on one line.
- On a computer, the contents list shows every section, and the guides page opens a topic at full width.

## [4.66.0] - 2026-12-25

Fixes from looking at the live apps in a browser, at PC and phone widths.

### Changed
- SQL Drill 2.5.0: on a computer, Run and the result sit with the query box, and the footer is one row. The open track and a miss show 3D pictures.
- SQL kit release 41 and Excel kit 2.4.2: both claims cases have the same title spacing. On a phone, sample tables are tighter, and the gray smudge at their edge is gone.
- SQL kit: Home shows a tile for each claims case.

## [4.65.0] - 2026-12-25

A second check of all 277 polish findings against the live pages, plus a fresh sweep.

### Changed
- Excel kit 2.4.1: The Quarterly Update opens after main lesson 28. Before, it also waited for two optional lessons.
- SQL kit release 40: 22 questions had a right answer much longer than the others; the wrong options now match it in length. 12 guide links go to the right guide and section.
- Guides: 42 more small pictures and worked examples where a section was only text. Tableau aliases, the set-up guide and the Excel tables guide have corrected facts.
- Migration workbooks: US spelling, live guide names, and results saved in the files so phone previews show them.
- Page titles use a dot in place of a dash.
- Hub search: four entries for retired or archived games are gone.
- About and How this is made: plainer wording; the ads line matches the privacy page.

### Kept
- Lesson ids, question order, saved progress, section addresses.

## [4.64.0] - 2026-12-24

### Changed
- SQL kit shell v30 (release 39): the last 40 questions, in 34 lessons, that asked for a row count or a result nobody could see now show the query, its result and the rows behind it, and ask what it means (Michael, 2026-12-24).
- On a phone, the tables in those questions show only the columns that matter, so the answer never sits off the side.

### Kept
- Lesson ids, the order and number of questions, saved progress, points, badges and reviews.

## [4.63.3] - 2026-12-24

### Changed
- Privacy page: ads can show on any guide, the Sprint games are open, and it names the kinds of clicks that are counted.
- Terms page: some pages link to books and tools on Gumroad.

## [4.63.2] - 2026-12-24

### Fixed
- Hub: Say It Out Loud shows a speech balloon in place of a head, and kit names are bold.

## [4.63.1] - 2026-12-24

### Fixed
- Excel and SQL kits: the Colors button is back on Home on a computer, and Notes and Start sit on the right again.
- Small titles that stayed thin are bold on every page.
- Guides: the question that stays in view while you scroll has a clean edge.
- Excel kit: "Free Lab" is "Open Lab", as in the SQL kit.

## [4.63.0] - 2026-12-24

### Changed
- All 43 guides follow one form (Michael, 2026-12-24: global polish): no question at the top of the page, one short question per section, and one check at its end that answers it. About 60 second questions are gone; facts they taught are now in the text.
- About 50 simple pictures (bars, side by side, small sheets) use the numbers in the guides.
- Facts corrected, among them: text values in color rules, the wrong answer in cohort sizes, integer division in SQL, the 1099-NEC date for 2026 payments, the Python installer on Windows, and the extra columns the Tableau dashboard guide needs.

### Kept
- Addresses, section links and practice files.

## [4.62.0] - 2026-12-24

### Changed
- SQL Drill 2.4: the idea sits above every question, every number and label a task needs is on screen, and rows that tie on the sort pass in any order. Each track has a 3D picture. Guide links go straight to the right section.
- Hub: counts match the apps, retired apps are out of the search list, and the Sprint games have a card.
- The progress code now covers the Excel kit, SQL Drill and the Sprint games too.

### Removed
- The Final Exam page (Michael, 2026-12-24: "Roll out, retire Final Exam"). It repeated the two kits. Its address leads to the hub, its Quarterly Update case is in the Excel kit, and saved progress stays in the browser.

## [4.61.0] - 2026-12-24

### Changed
- One look on every page (Michael, 2026-12-24: global polish): bold headings, flat question bars, and three simple picture styles in `tools/soft-modern/`.
- SQL kit release 38: 61 questions that asked people to count or add in their head now show the query and its result, then ask what the number means. Notes, goal steps and older answers are in plainer words, and guide links go straight to the right section.
- Excel kit 2.4: two color-rule explanations corrected, Arrange questions accept any correct formula, and Fill questions keep the closing parenthesis on screen.
- Each unit in both kits has its own 3D picture. The flat drawings are gone.
- Excel is Part 1 of the story and SQL is Part 2, the same order as the hub.

### Added
- Excel kit: a second Check the Claim case, The Quarterly Update, moved in from the Final Exam.
- Excel kit: WORKDAY, NETWORKDAYS, DATEDIF, XMATCH, TEXTBEFORE and TEXTAFTER work in the practice sheet.
- Both kits look for a newer version on Home, so a tab left open does not keep showing old pages.

### Kept
- Lesson ids, question order, saved progress, points and badges.

## [4.60.0] - 2026-12-24

### Changed
- The people drawings are gone from the SQL kit, Excel kit, SQL Drill and Final Exam (Michael, 2026-12-24: too cartoonish). 3D objects take their place: a laptop on the story card, a check mark on a right answer, a light bulb on a miss and a trophy at the end. Rio and Kofi stay in the text.
- The art credit in About now names Fluent Emoji 3D by Microsoft, and its license is in `assets/art/LICENSE_fluent-emoji.txt`.

### Kept
- Lessons, questions and saved progress.

## [4.59.0] - 2026-12-24

### Changed
- Excel kit 2.3: no more adding up cells in your head (Michael, 2026-12-24). In "Quick Totals in the Status Bar", people select the cells on the sheet by dragging, tapping or with the keyboard, and watch Average, Count and Sum appear. Then one question asks about the numbers in view. Selecting the wrong cells never counts as a miss.
- 128 questions in 52 lessons are rewritten. Where a question asked what a formula comes to, it now shows the formula, colors the cells it reads, shows the result in its cell, and asks how Excel got there or what the number means.
- Pivot questions show the pivot table. The filter question shows a filtered sheet.

### Kept
- Lesson ids, the order and number of questions, saved progress (also partway through a lesson), points, badges and reviews.

## [4.58.0] - 2026-12-24

### Changed
- Excel kit 2.2 and SQL kit shell v27 (release 37): tapping a lesson opens its first question. The lesson map and the How it works page no longer stand in between (Michael, 2026-12-24).
- The parts of a lesson run one after another. A finished part is one line in the answer panel, not a screen, and one bar at the top shows the place in the whole lesson. A five-part lesson takes 9 fewer taps.
- A few lines above the first question of each part teach the idea. "Show an example" opens the worked example, the picture and More about this. On later questions, Show info brings the lines back.
- Keep going opens the next lesson, also between units. The New area screen is gone.

### Added
- The place is saved after every answer. Leaving, reloading or coming from a guide link returns to the same question, and Home says "Pick up at question 5 of 13".

### Kept
- Finished lessons, half-finished lessons, points, badges, reviews, flags and My data. Lesson ids and guide links (`#/path/c05`) are unchanged.
- Build it still steps its help down, and a miss still brings help back.

### Removed
- Picking a single practice card from the map. A finished lesson can be run again from All lessons.

## [4.57.1] - 2026-12-24

### Fixed
- SQL Foundations, section 6: on a PC the answer `COUNT(minutes_to_close)` ran past its box. The three answers now sit one per line. Phones already showed them that way. The other 42 guides with answer boxes were checked and none has an answer too long for its box.

## [4.57.0] - 2026-12-24

### Changed
- The 11 combined guides (10 pages, since the CTE guide now lives in Dates and Window Functions): one short question per section and no question at the top of the page (Michael: "all of these questions should serve to lower cognitive resistance, not increase by inducing more friction").
- 73 section questions rewritten in everyday words: 6 words on average, was 13. The longest is 8 words, was 21.

### Kept
- Every explanation, example, table and knowledge check. Each question still stays in view while its section is read.

## [4.56.0] - 2026-12-24

### Added
- SQL Drill 2.2: Keep going mode. Mixed questions with no end, no score and no count, so people practice choosing the right move. A small link beside the step bar opens it; the drill still opens straight on a query box. 39 kinds of question in 109 versions, over the Customer migration tables. The move is named only after the query is finished.
- SQL Drill 2.2: after a miss, the help asks "Could you say what went wrong in one sentence?" "Not yet" shows one way to see it. Skipping it is fine.

### Fixed
- SQL Drill: a query that ran but found no rows was told it had 0 columns. It now says no rows came back.

### Removed
- `proto/`, the unlinked SQL Chicken Hour test page from July. Its two ideas are now in SQL Drill.

### Kept
- Saved drill progress. Keep going mode saves nothing in `sqlDrill.v1`.

## [4.55.1] - 2026-12-24

### Fixed
- Excel kit 2.1: in narrow windows a question's sample table is a little shorter, so its bottom scroll bar clears the Check button under a two-line question.
- The picture in "Name, Add and Save Your Sheets" shows its tab colors, so they match the color key.

## [4.55.0] - 2026-12-24

### Changed
- Excel kit 2.1 (shell v19): the last fixes from Michael's December 13 to 16 comments.
- "Arrange a formula" questions build one formula line from the blocks, with Undo and Clear (47 questions). They used to stack the pieces as a list.
- A question's sample table ends above the Check button, so its bottom scroll bar shows without scrolling the page.
- 78 prompts put the job first ("Write a formula in F2 that finds the average cost") in place of naming the cell first.

### Added
- Pictures under How it works for 10 more Excel lessons (35 in all): fill down, number formats, headers in view, copy and paste, readable sheets, sheet names, COUNTIF, work across sheets, transpose and readable charts.

## [4.54.0] - 2026-12-24

### Changed
- SQL kit shell v26 (release 36): everyday job skills come first, the same check the Excel kit had. Counts and totals are lessons 4 and 5 (were 12), monthly reports are lesson 20 (were 28), and joins start at lesson 28.
- 11 main units (50 lessons) and 5 optional ones (28 lessons), named for the job: Your First Answers, Find the Rows You Need, Totals by Group, Reports Your Manager Asks For, and so on.
- Lesson 1 no longer asks for filters. Six other questions that needed later lessons are replaced.
- Build it steps its help down: full help, some help, figure it out, then the last card on your own. A miss brings one step of help back on the next query. The first miss still shows half the query and the second shows all of it.
- Block numbers are keyboard shortcuts, so they no longer show on touch screens.
- The goal and Check the Claim open after the lessons they use, not after a whole unit. My data challenges open with their lesson. The goal's window function step now comes with the ranking line written.

### Added
- 14 small SQL lessons (78 in all): peek at a table, COUNT, SUM and AVG, look up one record, two tests with AND, filtered totals, orders from one month, sorting, part-of-a-word search, CASE labels, a third table, and three practice lessons.
- One more query to write in 35 older lessons.

### Kept
- Finished lessons, points, badges and practice data. Lesson numbers in My data are now fixed by lesson id. The percent done can drop, because the path has more lessons.

## [4.53.0] - 2026-12-23

### Changed
- Excel kit 2.0: everyday job skills come first (Michael: "structure the content so it's applicable faster to what they're doing on the job"). The first total is lesson 2, tables are lessons 21 and 22, and $ locks move from lesson 2 to lesson 39, right where they are first needed.
- 11 main units (58 lessons) and 4 optional ones (20 lessons), named for the job: Your First Totals, Totals, Averages and Counts, Set Up a Clean List, Find What You Need, Answer Questions From a List, and so on.
- Build it steps its help down: full help, some help, figure it out, then the last card on your own. On a Figure it out question, How it works is tucked away and the hint stays closed, each one tap away (Michael: "It's the having to figure it out at that right time that makes it stick"). A miss brings one step of help back on the next formula.
- Short "Good to know" lines give context on the question where it matters.
- Eight lessons (sort, headers in view, find and replace, move and reshape, number formats, import and export, printing, sharing) now practice the real buttons in place of formulas taught later.
- Early lessons no longer ask for functions or $ signs that come later.
- Review the Shop and Check the Claim open after the lessons they use, not after a whole unit. My data challenges open with their lesson.

### Added
- 18 Excel lessons (78 in all). 14 small ones: AutoSum, status bar totals, fixing entries, a first formula, rows and columns, copy and paste, readable sheets, naming and saving sheets, filters, tables, true or false, COUNTIF, SUMIF, and tax, tips and discounts. Four practice lessons repeat earlier skills on a new task.
- A small Expenses sheet and Hours sheet for the first lessons.

### Kept
- Finished lessons, points, badges and practice data. Lesson numbers in My data are now fixed by lesson id. The percent done can drop, because the path has more lessons.

## [4.52.0] - 2026-12-22

### Changed
- SQL Drill 2.1: jump straight in again (Michael: "this was a jump in code"). Opening the drill, or a link like `drill/?ladder=grouping`, lands on the next drill with the cursor in the query box. The Home screen, track picker screen, answer-mode menu (Blocks, Fill, Type) and the Progress, Achievements, Break and My data screens are gone.
- Type is the answer. "Stuck? Build it with blocks" is one tap away, with "Type it instead" to go back.
- A miss keeps the drill open, as in the kits: the first miss shows the first half of the query ("Start with this half" puts it in the box), the second shows the whole query and the rows it should return. Finishing after that moves on but doesn't mark the drill done. SQLite errors now count as a miss too, so they get the same help.
- Your last right query carries into the next drill, so each drill is the one before plus one new thing.
- Track switch and Back/Next sit above the question. Desktop (1024px and wider): the question sits beside the query box.
- A "Try SQL Sprint" link sits above the footer. Progress still saves in `sqlDrill.v1` and syncs with sign-in.

## [4.51.0] - 2026-12-22

### Changed
- Excel kit 1.13 and SQL kit 35: nobody gets stuck on a write-it question. A wrong formula or query (or one with an error) keeps the question open. The first miss shows the first half of the answer, with "Start with this half" to put it in the box. The second miss shows the whole answer and the expected result. Finishing after that moves on but doesn't count as correct (no points, logged as assisted) and the question comes back once later. A right answer after the half counts as correct, as a retry.
- The help sits right above the answer box, so it stays in view with the phone keyboard open.
- Blank page and On your own: Type stays first, with "Stuck? Build it with blocks" one tap away. The Blank page intro says so. Three Excel Blank page items gained blocks.
- iPhone keyboard: the frozen question moves down to the top of the visible screen when the keyboard opens, and its text gets a little smaller.

### Fixed
- Excel kit: a stray ! said "This character does not belong in a formula". It now explains how to write a sheet reference, like Settings!B6.
- SQL kit: curly quotes from an iPhone keyboard (Smart Punctuation) made text values fail. They now count as straight quotes.

## [4.50.0] - 2026-12-21

### Changed
- Gumroad funnel (Michael: "it all is a funnel to gumroad"). Guides and kits now point only at products on the Gumroad storefront, never with a price.
  - 30 guides that linked retired or unlisted books (the complete SQL set, Tableau, Python, Power BI, Statistics, Charts, Forecasting, Thinking) now link a live product: the SQL workbook, Excel for Everyday Work, the Data Migration Playbook, the Claude Code data work system, Prove It, the SQL Comment System or a studio app.
  - 26 guides gain a "Go further" card after the section where the product fits (for example the Client Brief Studio after kickoff and scope, the Handoff Manual Builder after hypercare, Prove It after AI review). Guides with no close product match keep one end card only.
  - Podcast guest prep adds the Content Repurposing Matrix; the year-end tax checklist adds the Solo Biz Renewal Vault.
  - SQL and Excel kit Home: a "Go further" row of three products above About.
  - Skill by Skill home: a "Books and tools" card with eight products; the footer line for the retired SQL set is gone; site search lists the other studio apps and drops the retired books.
  - Guides page: a "Go further on Gumroad" line in eight sections.
  - One GA4 event for every new link: `gumroad_click` with `product`, `kit` and `placement` (guide-mid, guide-end, kit-home, guides-index). UTM source is `skill-by-skill`.
- Skill by Skill links (kits, SQL Drill) stay where they were; product cards sit after them.

## [4.49.1] - 2026-12-21

### Fixed
- Split guides: the "Next: part 2" and "Missed part 1?" panels described the page they sat on instead of the other part. Each now describes the part it links to.

## [4.49.0] - 2026-12-21

### Changed
- Split the five guides that still ran over 5,000 words into two shorter guides each (Michael picked "split each into two shorter guides, nothing lost"). Every section, knowledge check, example, table, cheat sheet row, FAQ entry and source moved to one of the two parts; part 1 keeps the old address, part 2 has a new one. Live guides: 29 before, 34 after.
  - Data migration: `data-migration-stages` is now "Data Migration: Kickoff to Clean Data" (stages 1 to 4); new `data-migration-go-live`, "Data Migration: Dry Run to Handoff" (stages 5 to 8 and the emails).
  - SQL setup: `set-up-a-sql-database` keeps "How to Set Up a SQL Practice Database" (browser, SQLite, CSV import, Chinook, first joins); new `duckdb-postgresql-and-practice-data`, "DuckDB, PostgreSQL and Data Worth Practicing On".
  - Finance: `gross-vs-operating-vs-net-margin` is now "Margins and Financial Ratios"; new `break-even-npv-and-budget-variance`, "Break-Even, NPV and Budget Variance".
  - SQL dates: `sql-dates` is now "SQL Dates, CTEs and Subqueries"; new `sql-window-functions-and-calendars`, "SQL Window Functions, Growth and Calendars".
  - Statistics: `mean-vs-median` is now "Everyday Statistics: Averages, Spread and Outliers"; new `correlation-intervals-and-forecasts`, "Everyday Statistics: Correlation, Intervals and Forecasts".
- Each part is labeled "Part 1 of 2" or "Part 2 of 2" above its title, links to the other part at the top, after the last section and in Related guides, and has its own title, description, canonical address, social tags, contents rail, quick answer rows, cheat sheet rows and "That was enough for today" panel. Part 2 numbers its sections from 1, and "section N" references in the text follow. On part 1 the dock button's last step and "Keep going" lead to part 2.
- Old links keep working: part 1 carries a small script that sends any link to a section that moved (for example `sql-dates/#running-total`) to the same section of part 2. 25 links in other guides and the hub now point straight at part 2, 21 redirect stubs now go straight to part 2, and 6 stubs whose old sections now sit in both parts send each section to the right part (a second `x={...}` map, checked by tools/check-guide-redirects.py).
- Guides page: a card per new guide, new reading times and search keywords (keywords of retired guides follow their sections to part 2), section counts and "34 plain-language guides". Reading times also refreshed on 8 other guides that were shortened in 4.48.1 (the index had not been rebuilt since). Site search index rebuilt (34 guides). Sitemap: 5 new addresses.
- Related guide links in 6 other guides name the new titles and list both parts.
- New social card for the two statistics guides (the only ones with an og:image).

## [4.48.2] - 2026-12-21

### Changed
- Removed the last "free" claims about Skill by Skill: the hub's tab title (now "SQL and Excel, One Skill at a Time"), hub description and welcome line, the Privacy and Terms pages, the Final Exam description, and three card labels in the guides. Facts about other companies' free tools stay.

## [4.48.1] - 2026-12-21

### Changed
- Trimmed repetition from the 13 longest merged guides (over 5,000 words each): about 19 percent fewer words overall, 9 to 27 percent per guide. Every section, heading, anchor, knowledge check, example and result table is kept; only repeated explanations, restated warnings, recap lines and wordy sentences were cut.

## [4.48.0] - 2026-12-20

### Changed
- Kits regroup (PR 94): the specialty units in the Excel and SQL kits moved to an "Optional extras" group after the main path (From Question to Metric, Financial Analysis or Finance Basics, and Statistics and Claims, which was "Advanced Analyst Toolkit"). Extras stay open to everyone and no longer count toward kit progress. Saved progress keys are unchanged. "Analyst" removed from the SQL kit and the SQL Drill intro.
- Guide merges (PRs 96 to 101): the remaining 21 merge groups were each combined into one straight-through guide with a content update for December 2026, US spelling and no "analyst" wording. Finance, data migration, statistics, charts, start here, thinking through data, Excel cleaning, pivots, charts, dates, tables, lookups, summing, tool installs, Power BI DAX, pandas, Tableau, SQL setup, large datasets and SQL dates, windows and CTEs.
- Merged guide redo (PR 95): the 8 guides merged earlier (IF family, SQL foundations, comments, joins, CASE, duplicates, cohorts and funnels, SQL with Python) were checked again, fixed and given back the ideas the first merges dropped.
- Live guides: 100 before, 29 after. Retired guides live in 99_Archive/guides/ and each old address keeps a redirect stub that lands on the matching section.
- Guides page: cards only for the 29 live guides, each card's title and description taken from its guide, new reading times and search keywords (keywords now include the titles of the guides merged into each one), "Good first reads" point at live guides, and no "analyst" in the title, description or headings.
- Every internal link to a retired guide (142 links in guides, the hub and the SQL Drill) now points straight at the merged guide and section. 32 redirect stubs fixed: 10 that pointed at another stub now point straight at the live section, 20 that fell back to the guides page now land on the matching section (for example sql-anti-join to sql-joins#rows-that-disappear), and 2 that chained to a retired Power BI guide go straight to the guides page.
- Sitemap: 71 retired guide addresses removed. Site search: guides rebuilt, the SQL and Excel kit lessons now follow the current units and open their unit, and the four retired kits are out of the index.
- "Analyst" removed from the remaining visible text (redirect stub titles, a practice prompt). Michael's job title, Implementation Analyst, stays.

### Added
- tools/check-guide-redirects.py: checks that no live page links to a redirect stub, that every stub points straight at a live guide, and that every #anchor it sends readers to exists.

## [4.47.0] - 2026-12-20

### Changed
- Soft modern look on all 112 live pages (hub, about, contact, legal, kits, drill, final exam, 101 guides): Figtree type, flat borders, plain background, soft gradient tiles, Aqua default color, color picker closed until tapped, "New here?" tip removed, small press sparkle. Tool: tools/soft-modern/.
- "Analyst" removed from visible text on the hub, about, privacy, terms and drill pages. The /analyst-prep-kit/ address is unchanged.

## [4.46.0] - 2026-12-17

### Added
- SQL Kit shell v23 (release 34): 8 everyday office lessons in two new units. Everyday SQL Basics (after Aggregation & Shaping): From Excel to SQL, Find Your Way Around a Database, Read a Query You Didn't Write, Query Safely. Everyday Reports (after Joins): Report Math, Monthly Totals and Top N, Overdue, Top Customers and No Orders, Take Results to Excel. 64 lessons; new lessons take lesson_id 57-64.

### Changed
- SQL Kit unit achievements now follow the unit id, not its place in the list.
- Home page SQL Kit count: 64 lessons.

## [4.45.0] — 2026-12-17 — Excel Kit 1.12: everyday office lessons

### Added
- Excel kit: 14 everyday office lessons in two new units after First Formulas. Everyday Office Basics covers fill, number formats, sort and filter, keeping headers in view, find and replace, moving and reshaping data, and shortcuts. Everyday Office Work covers percents and rounding, other sheets, due dates, readable charts, importing and exporting, printing, and sharing and protecting a workbook.
- Each new lesson has How it works, 13 questions on the practice cards (Read it, Pick it, Fix it, Build it, Blank page) and More about this. The kit now has 60 lessons; the new lessons take lesson_id 47-60, so saved progress keeps its numbers.

### Changed
- Excel kit: the unit achievements (Lookup pro, Pivot builder, Data cleaner) now follow their unit, not its place in the list.
- Home: Excel Kit shows 60 lessons.

---

## [4.44.0] — 2026-12-16 — Excel Kit 1.11 and SQL Kit v22: smaller first lessons, fewer screens

### Added
- Excel kit: Text, Numbers and Dates is now Numbers and Text plus Dates Are Numbers. Your First Functions is now Add It Up with SUM, Average, Smallest and Biggest, and Count What Is There. 46 lessons.
- SQL kit: A Query Returns a Table; NULL = Unknown is now NULL Means Unknown plus When a Filter Meets NULL. 56 lessons.
- Each new lesson has its own How it works, 13 questions, practice cards, More about this and a worked example.

### Changed
- Both kits: tapping a practice card opens How it works straight away, with one line on what the card has you do. The card detail and intro screens are gone, and See it worked folds into How it works as a closed section.
- New lessons take the next free lesson number, so saved logs and My data keep their numbers.
- Home page lesson counts: Excel 46, SQL 56.

## [4.43.0] — 2026-12-16 — Excel Kit 1.10 and SQL Kit v21: a slower start

### Added
- Excel kit, Units 1-2 (9 lessons): each practice card (Read it, Pick it, Fix it, Build it) now opens with a See it worked screen after How it works. It solves one task step by step on the practice workbook, then hands over with Your turn. 36 worked examples.
- SQL kit, first two units (10 lessons): the same See it worked screen on each practice card, solved on the practice tables. 40 worked examples.
- The step bar counts the new screen, Back returns to How it works, and later units keep the old flow.

## [4.42.0] — 2026-12-16 — Excel Kit 1.9 and SQL Kit v20: pictures in How it works

### Added
- Excel kit: 17 lessons that describe a layout or a movement (cell addresses, $ locks, lookups, pivots, text splits, IFS, INDEX/MATCH, SUMPRODUCT, named ranges, spills, duplicates, reconciliation, running totals, funnels, P&L, Pareto, correlation) get a labeled picture under How it works, built from the practice workbook.
- SQL kit: 11 lessons get the same kind of picture, built from the practice tables (SELECT, WHERE, GROUP BY, HAVING, keys, join fan-out, outer joins, set operators, window functions, LAG, running totals).
- Pictures show on the Read it and Build it cards and stay one tap away on each question. Labels sit next to the parts they describe, wide tables scroll inside the picture, and colors work in light and dark mode.

## [4.41.0] — 2026-12-16 — Excel Kit 1.8 and SQL Kit v19: More about this

### Added
- Both kits: a closed "More about this" section under How it works, on each card's first screen and on each question. It opens to where the skill shows up at work, the lesson's example read aloud piece by piece, and a pro tip. All 43 Excel and 55 SQL lessons.
- Both kits: the lesson-done screen now says what you can do after the lesson and names the next lesson.

## [4.40.0] — 2026-12-16 — Excel Kit 1.7 and SQL Kit v18: quick fixes from comments

### Changed
- Both kits: sample tables cap their height and show a visible scroll bar, edge shading where more columns or rows sit off screen, and a header row that stays put while scrolling.
- Both kits: picked blocks read as one formula or query in a single bar, with Undo and Clear. SQL starts each clause (FROM, WHERE, GROUP BY, ORDER BY and so on) on a new line.
- Both kits: the Blank page key row shows the same general keys on every question, so it no longer hints at the answer.
- Excel: 91 prompts now say what to work out before naming the cell ("Write a formula in H2 that shows..."); find-the-bug prompts open with "Find the bug." SQL: 9 table-first prompts now lead with the goal and name the table after.

## [4.39.0] — 2026-12-15 — SQL with Python, AI review and indexing guides merged into one

### Changed
- `guides/sql-and-python/` is now "SQL with Python, AI Review and Indexes" (v3.0): 11 steps in three parts (#python, #ai-review, #indexes), 14 knowledge checks, practice data in each part. Python and SQL ran in Python 3.13 with SQLite 3.45; index timings are the August 2026 measurements, with plans rechecked.
- SQL Kit lesson guide link, SQL JOINs and SQL CTEs now point to the merged guide. Guides index: one card replaces three; sitemap lastmod updated.

### Removed
- `guides/review-ai-generated-sql/` and `guides/sql-indexing-for-analysts/` are now redirects to `sql-and-python/#ai-review` and `#indexes`. The original pages are in `99_Archive/guides/sql-and-python_v2`, `99_Archive/guides/review-ai-generated-sql` and `99_Archive/guides/sql-indexing-for-analysts`.

## [4.38.0] — 2026-12-15 — Cohort retention and funnel guides merged into one

### Changed
- `guides/sql-cohort-retention/` is now "Cohort Retention and Funnel Conversion in SQL" (v2.0): 11 steps in two parts (#cohorts, #funnels), 14 knowledge checks, practice tables in the page, every query run in SQLite 3.45.
- Guides index: one card replaces two; sitemap lastmod updated.

### Removed
- `guides/sql-funnel-analysis/` is now a redirect to `sql-cohort-retention/#funnels`. The original pages are in `99_Archive/guides/sql-cohort-retention_v1` and `99_Archive/guides/sql-funnel-analysis`.

## [4.37.0] — 2026-12-15 — SQL kit: practice path on all 55 lessons

### Added
- `sql/` (shell v16.1, content release 28): every one of the 55 lessons now has the practice path, with Read it, Pick it, Fix it and Build it cards and a locked Blank page check. Before this, only SELECT & FROM and WHERE had it. Every new question was checked on the kit's own SQL engine and played through in Blocks, Fill and Type.

### Changed
- Home no longer shows the practice path tiles once every lesson has the path. The frozen question bar from v15.1 is kept. Saved progress keeps the same key, so nothing is lost.

## [4.36.0] — 2026-12-15 — Duplicates, reconciliation, entity resolution and data quality guides merged into one

### Changed
- `guides/sql-find-duplicates/` is now version 3.0, "Find Duplicates, Reconcile Tables and Match Messy Names in SQL". It holds "How to Reconcile Two Tables in SQL", "Entity Resolution for Beginners" (with the fuzzy matching section) and "Data Quality Checks". 11 open steps in 4 parts, 17 knowledge checks, each with a review link. Every query ran in SQLite 3.45 on practice tables readers can create: 16 orders, a damaged copy of them, 14 customers and 9 company names.
- `guides/sql-reconciliation/` redirects to `sql-find-duplicates/#reconcile`, `guides/entity-resolution/` to `#matching`, and `guides/data-quality-checks/` to `#quality-checks`. `guides/fuzzy-matching-names/` now redirects straight to `#fuzzy-matching-names`. All three removed from the sitemap and the guide list; links in other guides point at the new anchors.

### Archived
- The old pages are in `99_Archive/guides/sql-find-duplicates_v2/`, `99_Archive/guides/sql-reconciliation/`, `99_Archive/guides/entity-resolution/` and `99_Archive/guides/data-quality-checks/`.

## [4.35.0] — 2026-12-15 — SQL CTE, subquery and temp table guides merged into one

### Changed
- `guides/sql-ctes/` is now version 3.0 and holds "Temp Table vs View in SQL" along with the subquery guide it already held. 10 open steps in 3 parts, 13 knowledge checks, each with a review link. Every query ran in SQLite on the 16-order practice table plus a 3-row cancelled list. The view and temp table timings were measured again on a 400,000-row table.
- `guides/sql-temp-tables-vs-views/` redirects to `sql-ctes/#keep-a-result`. Removed from the sitemap and the guide list. The `#sql-subqueries` anchor still works.

### Archived
- The old pages are in `99_Archive/guides/sql-ctes_v2/` and `99_Archive/guides/sql-temp-tables-vs-views/`.

## [4.34.0] — 2026-12-15 — SQL window function guides merged into one

### Changed
- `guides/sql-window-functions/` is now version 3.0 and holds "Running Total in SQL". 9 open steps in 3 parts, 13 knowledge checks, each with a review link. Every query ran in SQLite on one 16-order practice table that readers can create.
- `guides/sql-running-total/` redirects to `sql-window-functions/#running-total`. Removed from the sitemap and the guide list.

### Archived
- The old pages are in `99_Archive/guides/sql-window-functions_v2/` and `99_Archive/guides/sql-running-total/`.

## [4.33.0] — 2026-12-15 — SQL dates guides merged into one

### Changed
- `guides/sql-dates/` is now version 3.0 and holds "Month-over-Month Growth in SQL". 10 open steps in 3 parts, 12 knowledge checks, each with a review link. Every query ran in SQLite on one 12-order practice table.
- `guides/sql-month-over-month/` redirects to `sql-dates/#growth-formula`. Removed from the sitemap and the guide list.
- The merged Excel IF, SQL Foundations, SQL JOINs and SQL CASE guides get their own page icons back. The merge had given them the SQL comments icon.

### Archived
- The old pages are in `99_Archive/guides/sql-dates_v2/` and `99_Archive/guides/sql-month-over-month/`.

## [4.32.0] — 2026-12-15 — SQL CASE guides merged into one

### Changed
- `guides/sql-case-expression/` is now version 3.0 and holds "Segment Customers with CASE". 9 open steps in 3 parts, 11 knowledge checks, each with a review link.
- New step 8, "Segment customers in four moves", uses a 12-customer purchases table. New step 9 compares fixed cut-offs with `NTILE(3)`. All numbers checked in SQLite.
- `guides/sql-segment-with-case/` redirects to `sql-case-expression/#segment-customers`. Removed from the sitemap and the guide list.
- Links on the CASE page that pointed at retired guides now go to their new sections.

### Archived
- The old pages are in `99_Archive/guides/sql-case-expression_v2/` and `99_Archive/guides/sql-segment-with-case/`.

## [4.31.0] — 2026-12-15 — SQL joins guides merged into one

- Folded "One Cell, Many Values" into "SQL JOINs" as a new step 8, "When one cell holds a list", with its own practice table (numbers checked in SQLite).
- Moved SQL JOINs onto the open-step layout: three parts, 8 open steps, 9 knowledge checks, review links, a wrap-up and a References card. Links to retired guides now point at their new homes.
- /guides/sql-multi-value-column/ redirects to /guides/sql-joins/#list-column. The retired page and the previous joins page are in 99_Archive/guides/. Guides list, sitemap and search index updated (110 guides).

## [4.30.0] — 2026-12-15 — SQL foundations guides merged into one

- Merged "SQL Aliases", "COUNT in SQL", "LIKE in SQL", "NULL in SQL" and "GROUP BY and HAVING" into "SQL Foundations" at /guides/sql-foundations/ (three parts, 10 open steps, 18 knowledge checks, one practice tickets table, every number checked in SQLite). Joins, CASE, CTEs, windows and indexes now point to their own guides.
- Old addresses redirect to the matching step: /guides/sql-aliasing/ to #aliases, /guides/sql-count-function/ to #three-counts, /guides/sql-like-pattern-matching/ to #where-and-like, /guides/sql-null/ to #null-is-unknown, /guides/sql-group-by-having/ to #group-by.
- Retired pages and the previous SQL Foundations page moved to 99_Archive/guides/. Guides list, sitemap and search index updated (111 guides).

## [4.29.0] — 2026-12-15 — Excel IF guides merged into one

- Merged "IFERROR in Excel" and "Nested IF vs IFS" into "Excel IF Functions: IF vs COUNTIF, Nested IF vs IFS, and IFERROR" at /guides/excel-if-family/ (three parts, 10 open steps, 14 knowledge checks, the guide layout from the SQL comments pilot).
- Old addresses redirect to the matching part: /guides/excel-ifs-vs-nested-if/ to #more-labels, /guides/excel-iferror/ to #errors.
- Retired pages moved to 99_Archive/guides/. Guides list, sitemap and search index updated (116 guides).

## [4.28.0] — 2026-12-15 — SQL comment guides merged into one

- Merged "SQL Teaching Comments" and "SQL COMMENT ON TABLE" into "SQL Comments: Hide Code, Explain Queries and Document Tables" (three parts, 10 steps, open by default so the guide reads straight through). The Next button walks each step, then its knowledge checks, then the next step, and follows the reader when they scroll. Each knowledge check has a "Not sure? Review" link back to the part it tests.
- Old addresses redirect to the matching part: /guides/sql-teaching-comments/ to #teach, /guides/sql-comment-on-table/ to #document-tables.
- Retired pages moved to 99_Archive/guides/. Guides list, sitemap and search index updated (118 guides).

---

## [4.27.0] — 2026-12-15 — SQL kit: question stays in view
- The SQL kit's question now sits in a bar at the top of the screen and
  stays there while you scroll, so the task is always in view while you
  read How it works, the sample tables and your answer. Same pattern as
  Excel kit 1.5.

---

## [4.26.0] — 2026-12-15 — Excel kit 1.5: question stays in view
- The Excel kit's question now sits in a bar at the top of the screen and
  stays there while you scroll, so the task is always in view while you
  read the sheet and answer.

---

## [4.25.0] — 2026-12-14 — Analyst Sprint retired
- Home: the Practice arcade drops the two Analyst Sprint tiles (Excel and SQL);
  it now holds SQL Drill.
- The Sprint pages now redirect to the kits (prep-companion-apps 2.0.0): Excel
  and SQL to the matching kit, the Sprint home and the Tableau Sprint to this
  home page. Their last builds are archived, not deleted.
- Privacy policy notes the Sprints are retired and archived.

---

## [4.24.0] — 2026-12-14 — SQL kit: practice path on SELECT and WHERE
- The SELECT & FROM and WHERE lessons are now a short practice path: Read it,
  Pick it, Fix it and Build it (three questions each), then a locked Blank
  page check typed from memory. 13 new questions, each checked on the kit's
  SQL engine. Home has two optional Practice path tiles; every other lesson
  works as before.
- Read it questions open a sample table to look at; worked examples run on
  sample data.
- The kit now loads sql.js 1.12.0. Saved progress is kept.

---

## [4.23.0] — 2026-12-14 — Excel kit 1.4: practice path on every lesson
- Every Excel kit lesson is now a short practice path: Read it, Pick it,
  Fix it and Build it (three questions each), then a locked Blank page check
  typed from memory. 231 new questions, each checked on the kit's formula
  engine.
- "How it works" replaces "Quick refresher"; explainers open with a line
  that links back to the lesson before.
- Answer boxes are easier to see on a phone; Fill blanks and the Type box
  have darker borders and a "Your formula" label.

---

## [4.22.0] — 2026-12-12 — 39 low-traffic guides retired
- Retired 39 guides that drew under 5 views in 90 days (Sep 13 to Dec 12,
  2026), plus Tableau, Power BI and Python guides under 20 views, to focus
  the site on Excel and SQL practice. Each one moved to
  `99_Archive/guides/` and its old address now redirects to the guides list.
- The guides list drops to 120 guides. The Files and folders section is
  gone, since all three of its guides were retired.
- Sitemap and the guide search index no longer list the retired guides.

## [4.21.1] — 2026-12-12 — Migration emails guide no longer leans on a retracted study
- The deadline points in "The Emails That Keep a Migration Moving" no longer
  cite Ariely and Wertenbroch (2002), which was retracted in September 2026.
  Both now rest on plain reasoning: a date the client already agreed to is one
  they can check for themselves. The source is gone from the guide's reference
  list and from References.

## [4.21.0] — 2026-12-12 — Check any guide's sources in one tap
- References now has a page for each guide's sources
  (michaelnocito.github.io/references/by-guide/). Every guide's footer
  References link opens its own sources there, and the Excel kit, SQL kit
  and SQL Drill open theirs.
- Each guide with a reference list gets a line under it, "Check these
  sources", that opens the same place with working links.
- The guide template carries the new footer link.

## [4.20.2] — 2026-12-12 — Fix a doubled author list
- The SQL indexing guide's Selinger et al. (1979) citation picked up a
  doubled author list in 4.20.1. It reads correctly again.

## [4.20.1] — 2026-12-12 — Guide citations match the published record
- Corrected reference details in 11 guides: Rohrer and Taylor's journal
  (Instructional Science), McKinney's pages (56–61), Cooper and Kaplan as
  the HBR reprint, Agarwal et al.'s full title, Bayer and McCreight
  ("indexes", E. M.), full journal names for Fisher and Neyman, and
  Panko's 1998 journal named as it was then.

## [4.20.0] — 2026-12-12 — References link in every footer
- Every kept page now has a References link in its footer. It opens the
  site-wide References page (michaelnocito.github.io/references/) at the
  section for that page: Excel kit and Excel guides, SQL kit and SQL
  guides, other guides, or Skill by Skill for the hub and legal pages.
- The guide template (`tools/candy-guide/guide.js`) carries the link too,
  so new guides get it.
- Not changed: `99_Archive/`, `crosspost-src/`, redirect stubs.

## [4.19.0] — 2026-12-11 — New name: Skill by Skill
- The site is now called Skill by Skill. Page titles, the home brand line,
  breadcrumbs, footers, structured data, the About, Contact, Privacy,
  Terms and 404 pages, all guides, and the Excel, SQL, drill and final
  kits use the new name.
- The home page no longer says "Grain" (an old design-phase name).
- Page builders (`tools/`, `build_migration_guides.py`,
  `build_migration_ebook.py`) write the new name, so rebuilt pages keep it.
- Not changed: the site address (`/analyst-prep-kit/`), saved progress,
  lesson content about the grain of a table, `99_Archive/` and
  `crosspost-src/`.

## [4.18.1] — 2026-12-11 — Bot guard for Google Analytics
- New `assets/ga-guard_v01.js`: switches GA off for visitors that look
  automated (webdriver flag, headless or bot user agent), and holds the
  page view until a person scrolls, clicks, taps, types or stays 3 seconds.
- Every page with the GA tag now sets `send_page_view: false` in its config
  line and loads the guard right after the tag. `404.html` uses an absolute
  path so the guard loads at any missing URL.
- `build_migration_guides.py` writes the same tag, so rebuilt guides keep it.
- Why: Nov 13 to Dec 10, 2026, GA counted about 400 one-second Direct visits
  from Singapore with no returning users. GA cannot clean past data.

## [4.18.0] — 2026-12-10 — "Watch it work" animations, starting with SQL joins
- New shared player, `assets/guide-steps.js`: a "Watch it work" button on a
  guide step plays a short step-by-step animation of the code, with Back,
  Pause, Next and Replay. Nothing moves until the button is pressed; with
  reduced motion on, steps wait for Next. The result table stays under it.
- Pilot on the SQL joins guide: an inner join pair by pair, the anti-join
  that lists unmatched games, and how a join multiplies a total.
- `tools/guide-steps/build.py` writes the frames by running the guide's own
  SQL in SQLite and checks the result against the table on the page.
  `tools/guide-steps/test.js` steps through every animation.

## [4.17.0] — 2026-12-02 — Quick checks on the last 7 older guides
- 3 quick checks each on report vs analysis, reviewing AI-written SQL,
  multi-value columns, stacked vs grouped bars, a blank Tableau view,
  technical tenacity and what data analysis is. All 139 older guides now
  carry quick checks.

## [4.16.0] — 2026-12-02 — Quick checks on 12 more guides
- 3 quick checks each, placed in the section they test, on importing a CSV
  into Power BI, installing Power BI Desktop, Python and Tableau Public,
  liquidity and leverage ratios, migration emails, migration file hygiene,
  NPV, operations analytics, pie chart alternatives, practicing SQL online
  and Python practice drills. Answers come from each guide's own text.

## [4.15.0] — 2026-12-02 — Quick checks on 12 more guides
- 3 quick checks each, placed in the section they test, on checking your
  work, circular findings, dashboard build order, label columns, sorting
  bars, exporting SQL results to Excel, the three folder setup guides, free
  practice datasets, Git for analysts, and gross, operating and net margin.
  Answers come from each guide's own text.

## [4.14.0] — 2026-12-02 — Quick checks on 12 more guides
- 3 quick checks each, placed in the section they test, on budget vs actual
  variance, building a risk index, choosing a chart, choosing an analyst
  role, connecting Excel, Python and Tableau to data, contribution margin
  and break-even, data quality checks, deduplicating customers, entity
  resolution and Excel chart design. Answers come from each guide's own
  text and tables.

## [4.13.0] — 2026-12-02 — Quick checks on 12 data migration guides
- 3 quick checks each, placed in the section they test, on what a data
  migration is, the eight stages, kickoff and scope, profiling, field
  mapping, cleaning, the dry run, UAT, cutover, hypercare, pitfalls and
  scope creep. Answers come from each guide's own text.

## [4.12.0] — 2026-12-02 — Quick checks on 12 statistics guides
- 3 quick checks each, placed in the step they test, on A/B testing,
  confidence intervals, correlation vs causation, mean vs median, p-values,
  percentiles and outliers, standard deviation, moving averages, forecast
  accuracy, data-driven thresholds, exploratory analysis and defining
  metrics. Numbers were rechecked against the 16 practice orders.
- Confidence intervals gains the orders table to answer from.

## [4.11.0] — 2026-12-02 — Quick checks on 12 Tableau guides
- 3 quick checks each, placed in the section they test, on aliases,
  calculated fields, core concepts, dashboard sizing, extensions, filter
  order, hierarchies, relationships, sets, sorts, table calculations, and
  building a dashboard.

## [4.10.0] — 2026-12-02 — Quick checks on 9 Power BI and 3 Excel guides
- 3 quick checks each, placed in the step they test, on CALCULATE, measures
  vs columns, refresh and alerts, row-level security, slicers and
  interactions, star schema, SUM vs SUMX, SWITCH TRUE and time intelligence,
  and on Excel Power Query, slicers and the KPI row.

## [4.9.0] — 2026-12-02 — Quick checks on 12 more Excel guides
- 3 quick checks each, placed in the step they test, on pivot tables, pivot
  percentages, month over month, Remove Duplicates, cleaning messy data,
  tables, Paste Special, the sum-of-ID trap, data validation, conditional
  formatting, custom number formats, and VLOOKUP vs XLOOKUP.
- Month over month, tables and conditional formatting gain the Orders table
  to answer from.

## [4.8.0] — 2026-12-02 — Quick checks on 7 SQL and 5 pandas guides
- 3 quick checks each, placed in the step they test, on SQL cohorts,
  foundations, funnels, indexing, month over month, reconciliation and temp
  tables vs views, and on pandas duplicates, groupby, merge,
  pct_change/cumsum and read_csv.
- pct_change/cumsum gains the Orders table to answer from.

## [4.7.0] — 2026-12-01 — Quick checks on 12 SQL guides
- 12 older SQL guides (aliasing, anti-joins, COUNT with CASE WHEN, COUNT,
  CTEs, dates, duplicates, GROUP BY and HAVING, LIKE, running totals, CASE
  segments, window functions) now have 3 quick checks each, placed in the
  step they test. Every answer was run in SQLite or read from the guide's
  own printed results.
- Four of them gain a practice table: customers and orders on anti-joins,
  orders on COUNT with CASE WHEN and on CASE segments, and sales on window
  functions.

## [4.6.0] — 2026-12-01 — Quick checks on 12 Excel guides
- 12 older Excel guides (SUMIFS, INDEX MATCH, the IF family, IFERROR, IFS,
  COUNT/COUNTA/COUNTBLANK, absolute references, band lookups, text
  functions, SUMPRODUCT, dynamic arrays, lookup #N/A) now have 3 quick checks
  each, with feedback, placed in the step they test.
- Four of them gain a practice table to answer from: the Orders table on
  SUMPRODUCT and dynamic arrays, a six-game sample on the IF family, and four
  mismatched keys on lookup #N/A.
- Code inside a picked quick check answer is now readable in dark mode on
  all 32 guides with quick checks.

## [4.5.1] — 2026-12-01 — 44px guide buttons
- Every guide's Colors, Got it and Copy buttons, and the guide index filter
  chips, are now at least 44px tall (they were 36px).

## [4.5.0] — 2026-12-01 — Project Studio rebuilt, Job Simulator and Path archived
- Project Studio rebuilt in the Candy design (v2.0.0): one task per screen
  for Scope, Plan, Build and Present, Part 9 of Rio's story, and the same
  save key, so projects started on the old page open as they were.
- Two practice briefs ported from the Job Simulator: a dashboard spec and a
  data quality report on a small fictional client export. Each has hints, a
  self-check, a model answer and optional Claude feedback with your own key.
- The optional Claude plan draft now uses the current Claude Opus model.
- Job Simulator archived to 99_Archive/simulator/; /simulator/ redirects to
  Project Studio. Removed from the hub, sitemap, README and SEO script.
- SQL Path trial archived to 99_Archive/path/; /path/ redirects to the SQL
  Drill.

## [4.4.0] — 2026-12-01 — SQL kit: The Revenue Drop case
- New Check the Claim case in the SQL kit, ported from the Job Simulator's
  revenue-drop fire drill: five claims from a team chat checked against real
  orders, graded instead of made-up numbers. Unlocks after Unit 4 (Joins).
- Claim cards now name their own source (Station Herald, Team chat).

## [4.3.0] — 2026-12-01 — Final Exam rebuilt
- Final Exam rebuilt in the Candy design as a 12-lesson review, two per
  tool: Excel, SQL, Python, Tableau, Stats and Power BI.
- Excel and Stats answers are formulas graded on the result, on the
  practice data and a hidden variant. SQL, Python, Tableau and DAX are
  build-the-code-in-order, pick and find-the-bug items.
- Adds a goal project (The Final Review, 12 steps), Check the Claim (5
  claims), Free Lab, My data and Part 8 of Rio's story. Old #exam-<subject>
  and #study links open that tool's section.
- The hub's Exam badge on each kit now shows that tool's review lessons.
  Old Final Exam answers do not carry over. The old page is in
  99_Archive/final/.

## [4.2.0] — 2026-12-01 — Interview kit rebuilt
- Interview kit rebuilt in the Candy design: 30 lessons in 8 units covering
  how rounds work, STAR stories, behavioral themes, funnels and metrics,
  estimation, the take-home, hard moments and what to do afterward.
- Number work (story results, funnel rates, estimates, take-home checks) is
  written as Excel formulas and graded on the result on the practice sheets
  and a hidden variant. Stories are put-in-order items.
- Adds a goal project (Ace the Take-home, 12 steps), Check the Claim (5
  claims from a peer's take-home deck), Free Lab, My data and Part 7 of
  Rio's story.
- Progress in the old Interview kit does not carry over (new save key). The
  old page is in 99_Archive/interview/.

## [4.1.0] — 2026-12-01 — Stats kit rebuilt
- Stats kit rebuilt in the Candy design: 30 lessons in 8 units, from kinds
  of data and the mean to p-values and A/B tests. Learners write real Excel
  stats formulas (AVERAGE, MEDIAN, STDEV.S, NORM.DIST, CORREL, T.TEST and
  more), graded on the result on the practice sheets and a hidden variant.
- Every lesson has an analogy, a Say it out loud prompt, write items in
  Blocks, Fill and Type, and a Find the bug item. Adds a goal project
  (Review the Test, 12 steps), Check the Claim (5 claims), Free Lab, My
  data and Part 6 of Rio's story.
- Progress in the old Stats kit does not carry over (new save key). The old
  page is in 99_Archive/stats/.
- Footer legal links are at least 24px tall on every page, and the first
  screen of each kit fits short phones.

## [4.0.0] — 2026-12-01 — Python, Power BI and Tableau kits rebuilt
- Python, Power BI and Tableau kits rebuilt in the Candy design, matching
  the Excel and SQL kits: 32, 30 and 30 lessons. Every lesson has an
  analogy, a Say it out loud prompt, write items in Blocks, Fill and Type,
  and a Find the bug item. Answers are graded on the result, on the
  practice data and a hidden variant, so a typed value cannot pass.
- Python code runs in the page (Pyodide). Power BI measures run on a
  built-in DAX engine; Tableau calculated fields on a built-in engine with
  LOD expressions and table calculations.
- Each kit adds a goal project (12 steps), Check the Claim (5 claims),
  a Free Lab and My data, and continues Rio's story (Parts 3 to 5).
- Progress in the old Python, Power BI and Tableau kits does not carry
  over (new save keys). Old pages are in 99_Archive/.
- Viz Drill restyled in Candy as the Tableau Kit's free practice area:
  palette, one column, Back and Next step in the dock, 44px targets,
  breadcrumb, footer and Privacy choices. Tip wording removed.
- Hub: kit cards and progress read the new save keys and counts.

## [3.29.0] — 2026-11-30 — Site navigation and privacy choices
- New site standard (skip link, breadcrumb, site footer, Privacy choices)
  on the SQL kit, Excel kit, SQL Drill, the hub, the guides index and the
  20 Candy-design guides. Older non-Candy pages are left for their redesign.
- Breadcrumb back up on each page ("Analyst Prep Kit / SQL kit",
  "Guides / <guide>", hub: "Michael Nocito / Analyst Prep Kit").
- Site footer: All kits, Guides, About, Contact, Privacy, Terms and a
  Privacy choices panel with a "Count my visits" switch (`gaOptOut`).
- Google Consent Mode defaults: ads storage off everywhere, analytics
  storage off for EEA, UK and Swiss visitors. Also on 404.html.
- Kit and hub brand is now the Home h1; scrolling code boxes can take
  keyboard focus; focused controls scroll clear of the dock.
- Hub footer: removed the "tip the author" line (no money wording).
- Top-row pills, color dots, dark-mode and hint buttons and the sign-in
  button are now 44px tall; the color row stays on one line at 390px.
- 404 page: skip link, breadcrumb, site footer with Privacy choices.
- Hub: Excel kit shows 43 lessons (was 51).
- Includes PR #15 (All kits tile, 404 page, sitemap entries).
- Kit shells are built outside the repo: the next SQL and Excel kit builds
  must carry these changes in their shell source.

---

## [3.28.0] — 2026-11-30 — Clause flow, ported from Row Factory
- SQL kit, lesson "The Order SQL Runs Your Query": new "Watch the rows flow"
  card. Step or play the example query in run order and watch rows drop out at
  WHERE, fold at GROUP BY, drop at HAVING, sort at ORDER BY and get cut at LIMIT.
  Ported from Row Factory, which is now archived.

## [3.27.1] — 2026-11-30 — Price guard
- Added `tools/check-no-prices.js` and a CI check that fails on any price,
  "$0 minimum", "paid version" or Buy Me a Coffee wording on pages.
- Reworded four code comments that still said "$0 minimum" or "paid book".
- Added CLAUDE.md with the no-prices rule.

## [3.27.0] — 2026-11-30 — Ports from SQL Dry Run
- SQL Drill: new Healthcare migration ladder (6 drills on dirty EHR patient data: reconcile, duplicates, COALESCE, CASE crosswalk, orphan visits, visits per patient). Open with `?ladder=healthcare`.
- SQL kit: Placement check, 6 typed questions (one per skill) with no feedback until the end. Right rows without the named technique count as not yet. Passing a skill offers to mark its lessons done.

## [3.26.0] — 2026-11-29 — Sync covers streaks, recall stats, SQL Drill, Project Studio
- Both pages without a sign-in now offer "Sign in to save progress".

## [3.25.0] — 2026-11-29 — Progress sync and sign-in on the SQL kit
- Signed-in progress now saves to the account and restores on other devices.
- Pages without a sign-in button show "Sign in to save progress" on their home screen.

## [3.24.0] — 2026-11-29 — Sign-in window: standard account options
- Show/Hide on every password field; Enter submits; password managers supported.
- Forgot password (emailed reset link) and Change password when signed in.
- "New here? Create an account", close button, clearer sign-in error.
- Fixed: broken "OR" divider; sign-in client could be created more than once.

## [3.23.0] — 2026-11-28 — Guides page redesign

`guides/index.html` rebuilt in the Candy design: search first, collapsed topic
sections with implementation work listed first, color picker and dark mode.
Adds the three folder setup guides that were not listed (159 guides). Removes
the app links and the first-person picks list.

---

## [3.22.0] — 2026-11-28 — Color picker open by default

On the home page and the 18 guides in the Candy design, the color strip (9
flavors + light/dark) now starts open instead of hiding behind the palette
button. First-time visitors see a one-time "New here?" tip under it; it goes
away after Got it or the first color or mode pick, and stays away across the
site (shared key `candy.hint.v1`).

---

## [3.21.0] — 2026-08-22 — Eight new certification prep kits

A sweep for certifications worth preparing for, then a kit for each one that
survived it. The suite goes from five cert kits to thirteen.

New kits, each the docusign-clm-cert shell with its own content, storage key
and practice exam:

| Kit | Exam | Real exam facts | Study points | Practice Qs |
|---|---|---|---|---|
| `docusign-clm-workflow-cert/` | Docusign CLM Workflow Pro | 40 items, 80%, untimed, free | 70 | 44 |
| `docusign-clm-implementation-cert/` | Docusign CLM Implementation Pro | 50 items, 80%, untimed, free | 86 | 50 |
| `docusign-org-cert/` | Docusign Organization Management Pro | 20 items, 80%, untimed, free | 84 | 40 |
| `azure-data-cert/` | Microsoft DP-900 Azure Data Fundamentals | 45 min, 700 of 1000, $99 | 72 | 48 |
| `alteryx-cert/` | Alteryx Foundation Micro-Credential | 40 items, 1 hour, open book, free | 71 | 40 |
| `ga4-cert/` | Google Analytics (GA4) certification | reported 50 items, 75 min, 80% | 73 | 50 |
| `databricks-cert/` | Databricks Lakehouse Platform Fundamentals | 25 items, untimed, $20 public | 71 | 40 |
| `excel-expert-cert/` | Microsoft MO-211 Excel Expert | 23 to 27 tasks, 50 min, 700, $100 | 73 | 45 |

**Every exam fact was read off the vendor's own page**, because the tableau-cert
audit taught us that blog facts are wrong. Where a vendor publishes weights
(DP-900, MO-211) the kit shows the official ranges and says they are official.
Where a vendor publishes none (all three Docusign badges, Alteryx's split,
GA4, Databricks) the kit says out loud that the areas are our study budget.

**GA4 is the honest exception.** Skillshop needs a Google sign-in, so its exam
facts could not be read off the official page. Every number on that kit is
labelled "as reported" and a callout says Skillshop is right if it differs.

Ruled out and why, so nobody re-researches them: LinkedIn Skill Assessments and
Indeed Assessments are both discontinued. Tableau Data Analyst, Databricks Data
Analyst Associate, SnowPro, Qlik, Smartsheet and monday.com are $175 to $399
exams. HubSpot, Amplitude and Pendo are course-completion certificates with no
published exam outline.

Also here: hub grid and progress registry carry all eight, sitemap has the eight
URLs, `tools/build-kit-seo.py` gained an entry per kit, and MO-211's domain
weights were normalised onto the DP-900 pattern (numeric `weight` for the bar,
`range` string for the label) so no kit ships a dash.

## [3.20.0] — 2026-08-21 — Plan-mode focus: one direction, forward

Mike, on the drill screenshot: "too many move forward, backward or submit
buttons … we are guiding them then letting them loose." In plan mode
(?from=plan) the wander surfaces now hide for the sitting. Drill: track
switcher (#ladders + blurb), break timer, Back, start-over, and the site
crumb all hidden; the per-drill guide link, Run, Next drill, Results/Database
and the plan pill remain. Kit: the site nav (#nav) and every "← Lessons"
button hidden via injected CSS; in-lesson stage flow, guide links and the
pill remain. Guides keep their full chrome by design (Mike: guides and ads
stay clickable). Kit-native and drill-native visitors see no change — every
hide is gated on the query string. Parse gates green.

## [3.19.0] — 2026-08-21 — Real Test run 010: all twelve findings fixed

Full fix pass on the playtest of the plan walk (findings rt010a–rt010l; the
run's §5h scores were lesson 1, drill 9, guide 12 of a possible 15-worst).
(1) rt010b: new `assets/plan-return.js` — guides have no completion event, so
the pill IS the stop and the box-check ("✓ Done here? Back to your plan, box
checked", carries ckd + sitting seconds); injected into the 12 plan-linked
guides + interview/ + projects/, and the plan's guide/interview/projects step
links now carry ?from=plan (SQL Dry Run stays new-tab). (2) rt010a: drill
`?fresh=1` clears the ladder's saved position before the async loader reads
it — "the first three drills" now starts at drill one; plan passes fresh on
its four "first…" steps. (3) rt010c/d: drill start-index locks only after
holding still two ticks (kills the restore race that counted scope from the
wrong floor), and the boundary check also runs synchronously on the Next
press so the stop arrives WITH the boundary, not 700ms behind it. (4) rt010e:
kit quiz verdicts scroll the Continue/Try-again button into view; drill
scrolls "Next drill" into view on a matching Run. (5) rt010f/l: building the
plan scrolls to the plan; a returning learner lands on their checklist.
(6) rt010g: one vocabulary — "rungs"/"ladder" purged from all plan copy and
both stop overlays ("drills", "the set"); kit nav tooltip updated. (7) rt010h:
both stop overlays are real dialogs — role/aria-modal, focus moved in, Tab
trapped, Escape closes, kit main+nav inert. (8) rt010i: checkboxes announce
"Mark done: <step text>". (9) rt010j: kit nav flex-wrap:wrap + fixed 56px
height (the exact v1.99.2 known-bad pattern) → nowrap + overflow-x:auto, so
Sign in stops stealing clicks at 788px. (10) rt010k: the next step actually
lights up — accent NEXT tag + inset bar on the first unchecked step.
Real Test canon §5h gains the run's cross-check (return-passing over
scope-failing is the most dangerous cell). Parse gates green on all four
scripts.

## [3.18.0] — 2026-08-21 — Sittings are timed, saved, and raced against yourself

Mike on the stop screen: "this screen is a nice reward … give me more data, how
fast did they do it, let them race themselves, accuracy, save it all." Design
constraint honored: the drill bible bans visible timers, so NOTHING counts down
anywhere — the clock runs silently and only speaks at the stop, after the work
(post-hoc informational reward, the safe zone of the rewards literature).
Kit plan-mode: sitting clock from arrival + per-lesson miss baseline; the stop
overlay now says "Done in 12 minutes, nothing missed. A clean run." (or "N
retries along the way") and the return URL carries `s=<secs>&miss=<n>`. Drill
plan-mode: sitting clock; hard-stop overlay adds "3 rungs in 8 minutes"; return
carries `s=&n=`; final-rung green pill computes time at tap. Plan page: sitting
records saved to `S.stats[combo][step]` and bests to `S.best[combo:step]` —
both SURVIVE "Start this plan over" (the reset copy now says so), which is what
makes re-running a plan a race against your last run. Completed tool steps show
a green chip ("yours: 12m · clean · best 9m"), the plan header adds a pace line
("Timed steps so far: 20m against the plan's 25 min estimate"), beating a best
toasts "Personal best, Xs faster than your last run", and plan_autocheck now
carries s/miss/rungs/pb so GA4 accumulates population timing data. Verified
in-browser: chips, pace line, day counters, parse gates 3/3+5/5+3/3.

## [3.17.0] — 2026-08-21 — The plan loop closes: do the step, get stopped, box checks itself

Mike's second flow finding: separation wasn't enough — lessons chain so easily
that nobody says "Stop! You've completed the first item on your checklist",
the drill just resumes wherever it left off with no sitting boundary, and the
plan screen doesn't reflect what's actually complete. The loop is now: click a
step → do exactly that step's scope → the TOOL raises a hard stop → one tap
back → the plan checks its own box and lights the next step. (1) SQL kit: in
plan mode, `markDone('doneLessons', id)` is wrapped (fires on replays too,
since the call happens even when the array already has the id) — on the target
lesson's completion, a stop overlay ("Stop here. That was your plan step.")
offers "Back to the plan, box checked" (→ `../plan/?ckd=<step>`) or "Stay in
the kit anyway"; the pill turns green. (2) Drill: plan links now carry a
sitting scope `?rungs=` — integer = N rungs past wherever the ladder resumes,
`half` = through the first half, default = to the final rung. Boundary hit →
same hard stop ("Those were your rungs for today", with "One more rung
anyway"); final-rung mode arms the pill green instead (last-rung completion
isn't detectable without hooking run()). (3) Plan page: step links carry
`&ret=<stepId>` out; `?ckd=` back auto-checks that exact box (validated
against the current combo), fires the badge/comeback logic, toasts "Checked
off: …", strips the param, and scrolls to the next unchecked step. Day tags
now show "Day N · x of y" so the screen states what's done and what's left;
planhead describes the loop. Manual checkboxes remain for read/write steps
with no tool to confirm them. Parse gates 3/3 + 5/5 + 3/3.

## [3.16.0] — 2026-08-21 — Plan sittings separated from kit progress

Mike's flow finding: plan lesson links used plain `#lesson-<id>` deep links,
which resume wherever the kit left off — a plan visitor with old partial
progress landed mid-lesson or at the end, and once inside the kit there was
no road back to the plan's next step. Fix reuses the kit's own mechanisms
instead of duplicating lesson content (the `path/` header comment records why
rebuilds are wrong: a second copy to keep in sync). (1) New kit deep-link
mode `#lesson-<id>-plan`: opens the lesson at stage 1 every time by clearing
that lesson's saved stage + parsons attempt, but NEVER touches `doneLessons`
— unlike `-restart`, a plan link can't erase a completion earned in the kit.
(2) The kit's `?from=path` return pill now also handles `?from=plan` ("← Back
to your plan" → `../plan/`). (3) `drill/index.html` gets the same opt-in
pill (drill links keep resume on purpose — "next three rungs" means it).
(4) Plan page: `lesson()`/`ladder()` emit the new URL forms, and the plan
header states the behavior ("lesson links here always open at the top…").
Parse gates 3/3 + 5/5 + 3/3; hash-regex matrix verified (plan/restart/plain/
no-match).

## [3.15.0] — 2026-08-21 — Plan certificate page

New `plan/certificate/`: a completion certificate rendered entirely from the
URL (`?level=&role=&days=&name=&d=`), so every certificate IS a shareable
permanent link back to the site (the freeCodeCamp mechanic; engagement
rationale per Goli, Chintagunta & Sriram 2022). Name is typed on the page,
saved to `localStorage['apk-plan-name']`, and written into the link live via
replaceState. Card lists the skills the plan actually contained (SKILLS map,
cumulative by 3/5/7 — kept in step with the day content in plan/index.html),
the plan name, date, and an honest self-reported-completion verify line
linking back to the builder. Actions, all user-initiated: copy link, print /
save as PDF (@media print strips everything but the card), and LinkedIn's
standard add-to-profile URL prefilled with certUrl pointing at the
certificate (each saved cert = a standing backlink). Empty state (no/invalid
params) explains the page and routes to the builder. Plan page wiring:
completion popup gains a primary "Get your certificate" button; completed
plans keep a permanent certificate link in the win card (certHref uses the
celebration date, so revisits keep the original completion date). GA:
cert_view (empty/full), cert_name_set, cert_copy_link, cert_linkedin,
cert_print. Sitemap +certificate/. Parse gates green; empty state verified
in-browser, full render verified live post-push.

## [3.14.0] — 2026-08-20 — Plan Builder v2: 3/5/7 days, wins, research-grounded

`plan/` rebuilt on the research pass (canon audit + primary-literature review;
the citations now live in a visible "Why the planner works the way it does"
section on the page). New: **plan length question** (3-day sprint / 5-day work
week / 7-day full run — 5 and 7 include ONE emergency skip per Sharif & Shu
2017, framed as costly-but-fine, never as failure); **time-of-day anchor
question** written into every day header (Gollwitzer & Sheeran 2006, Milkman
et al. 2011); **new level** "coming back from a break" (typing-first rust
removal) and **new role** BI/reporting (month-over-month + export-to-Excel
twists); **7 authored days per level** (3/5-day runs slice them; day 3 is
always a milestone, longer runs show a milestone strip with the 3-day win);
**warm-up retrieval step** ("retype yesterday's last query from memory")
opening every day after day 1; **endowed progress** (the two setup picks count
as steps, reason stated, per Nunes & Drèze 2006) with a visible progress bar;
**wins/badges** — competence-worded, revealed after the fact, surfaced on an
in-flow shelf + toast (Deci/Koestner/Ryan 1999 safe zone; no leaderboards per
Hanus & Fox 2015, no daily streaks per Silverman & Barasch 2023); **completion
popup** with quiet confetti (reduced-motion aware) + user-initiated
copy-your-win snippet (no pushed share prompts); **plan permalinks**
(?level=&role=&days= prefill + kept current via replaceState) as the traffic
mechanic. Canon fixes from the audit: next-bar text now 17px/700 (directive
dominance), per-combo reset naming exactly what it clears (verb test V13),
fork lines on both build-toward-a-finding steps, one unmarked prequestion per
day folded into why-lines, final win generated by the learner before reveal,
`<main data-listen-root>` in place for the Listen un-block. localStorage
migrates v1 combo keys (level:role → level:role:3). New GA events:
plan_badge, plan_skip, plan_share_copy, plan_reset. Verified in-browser:
5-day build, skip, full completion, badges, popup, zero console errors.

## [3.13.0] — 2026-08-20 — Three-Day SQL Plan builder

New section `plan/`: answer two questions (where your SQL is now, what kind of
analyst work you want it for) and get a hand-authored three-day plan. Four
starting points by five role flavors, each day inside an hour. Every step links
to an existing surface (SQL kit lesson deep links, drill ladders, guides; the
interview plan's day three points at real job posts) and carries a visible
"why" line; each day ends with a "The thinking" box that explains the plan's
reasoning. "Deal a random plan" re-rolls the pair and never repeats the current
one. Per-step checkboxes save per level:role combo in `localStorage`
(`apk-plan-v1`), so switching answers never wipes a plan in motion; a pinned
bottom bar always shows the next unchecked step. Hub gets a "Start with a plan"
group at the top of the Other-ways card; `plan/` added to the sitemap. GA
events: `plan_built`, `plan_step`, `plan_complete`.

## [3.12.0] — 2026-08-12 — Stats gets the content pass, and the train is complete

Sixth and last kit in the content train. **Every kit has now had this pass.**

**Stats arrived worst of all six on the metric that matters most.** 27 of its 32
pick-one items — 84% of the kit — gave the answer away by length, and both
surfaces were 88% longest-is-right. For comparison: Excel 25 of 102, Python 39 of
84, Power BI 31 of 78, Tableau 44 of 64. The worst single item was L11's quiz, a
100-character correct answer against a 33-character longest distractor: three
times the length, and a learner who had read nothing could pick it blind. All 27
were rewritten so the correct option sits at distractor weight, with the
reasoning moved into each item's `explain`, where it is read after answering
rather than before. **Over the band 27 → 0, longest-is-right 28 (88%) → 8 (25%)**
— the lowest finishing figure of any kit in the train.

Six of them could not be fixed by shortening the answer alone, because the
correct option was the only one that named two things. On L102 all three
distractors were "X for both" while the answer was "Mean/median for Revenue;
count/proportion for Region" — the shape gave it away before the words did. All
four options were rebuilt into the same two-part form, so the item now requires
reading both halves rather than spotting the only long one. L4, L5, L6, L7 and L9
were rebalanced the same way, which made every one of them a better item and not
merely a shorter one.

**"What this is" now opens all 16 lessons.** Three rows: what the thing is, where
it shows up in a real job, and one ordinary-life comparison. Opening stage only,
above the directive, because support that helps a novice starts costing that same
person once they know the material (Kalyuga, Ayres, Chandler & Sweller 2003,
*Educational Psychologist* 38(1):23-31). No guide row inside the block — the kit
already puts `guideLinkHTML` under every stage and every practice step, so a row
there would be the same offer twice in one viewport.

The comparison row carries no domain vocabulary at all: a 90-word banned list
(mean, median, spread, sample, population, null, p-value, skew, test, random…)
enforced as a regex in the applier and again in the walker. Stats needed the
constraint more than any other kit, because a dozen lessons already open with an
analogy of their own — a soup pot, a courtroom, a race, a weather forecast — and
the easy failure was to restate one of those. Every one of the 16 comparisons is
new to the kit and to the other five: a school register, a shelf of books by
thickness, two ovens set to the same temperature, shells picked off a beach, a
smoke alarm, a coin deciding which garden beds get the fertilizer. The 16
`compare` fields were harvested into these rows and deleted in the same splice.

The result panel stays **on** for all 16, the same call as Power BI and Tableau,
with the gate inverted to `show:false` as the way out. Here the panel *is* the
artifact being taught — the curve, the scatter, the interval bar, the shape of
the thing the lesson is about. No lesson needs the way out.

Two shapes on this kit differ from the other five and would each have passed a
copied check for the wrong reason. Its `unit` is a **number**, not a string, so
the other appliers' `unit:"` key matches nothing here. And it already calls its
quiz explanation field `explain`, so the lesson-level `explain:{is,use,like}`
this pass adds makes any count of the bare string `explain:` read 76 → 92 and
prove nothing. Both are asserted on `explain:{is:` instead, which is 0 before and
16 after, with the quiz-level count confirmed unmoved at 76.

`9d43ede` split as on the four kits before it — topic half N/A (0 drill items
carry a topic), glyph half missing and applied. `d236a84` scanned clean as a
regression check: 28 ordering surfaces, 72 pieces, none opening with an ordinal.
`a62bb18` was already present. Vocabulary was already at parity — 1 stray against
SQL's 2, and it is the same flashcard `← Prev / Next →` pager SQL carries.

Measured, before → after:

| measure | before | after |
| --- | --- | --- |
| longest-is-right | 28 of 32 (88%) | 8 (25%) |
| over the 20% band | 27 | 0 |
| vocabulary strays | 1 | 1 (already parity) |
| "What this is" blocks | 0 | 16 of 16 |
| dead `compare` fields | 16 | 0 |
| ordering answer leaks | 0 of 72 | 0 of 72 |
| CSS orphans | 19 | 19 |
| route to a guide | 10 of 16 | 10 of 16 (already present) |

`headless-test` 24/24 across all kits, `de-test stats` 23/1 (the known
`../guides/${g[0]}` template limitation), `syntax-gate` 5/5 blocks.

`walk-stats.mjs` extended with the four content assertions: **323 renders, 1,031
forward controls pressed, 0 errors** (up from 211 renders on the same 1,031
presses — the block is prose and adds no control to press). All seven new
assertions were negative-tested by breaking the kit on a copy, and a
`negtest-stats.mjs` now keeps them honest: remove the splice, leave the block on
every stage, move it below the directive, slip a banned word into a comparison,
restore a harvested `compare`, lengthen a correct answer, delete the result
glyph — 7 of 7 caught, and the walker stays green on none of them.

Browser-verified at 1280x900 with `clientWidth` asserted non-zero: the three rows
render at stage 0 and nowhere else across three lessons, the block sits above the
directive by both DOM order and geometry, the guide link stands on all six stages
of the lessons that have one, the result panel appears on the worked example
only, both the ✓ and ✕ glyphs render as real pseudo-elements, and horizontal
overflow is 0 measured by attempting the scroll. Both themes resolve: the key
text stays brighter than the row text in each.

Left alone: `.v2-compare-grid`, `.v2-compare-col-head` and `.v2-compare-code` are
pre-existing orphans from a Compare stage never built, as on the four kits before
this one.

---

## [3.11.0] — 2026-08-12 — Tableau gets the content pass

Fourth kit in the content train, and the one that arrived worst on the metric
that matters most.

**44 of 64 pick-one items — 69% of the kit — gave the answer away by length.**
Quiz was 88% longest-is-right, build 75%. For comparison: Excel 25 of 102, Python
39 of 84, Power BI 31 of 78. A learner who had read nothing scored near the top
of this kit on answer length alone. All 44 were rewritten so the correct option
sits at distractor weight, with the reasoning moved into each item's `exp`, where
it is read after answering rather than before. **Over the band 44 → 0,
longest-is-right 52 (81%) → 31 (48%)** — the biggest swing of any kit so far.

One of them could not be fixed by shortening: on L1 the correct answer is
"Columns shelf", which is the actual name of the thing and cannot be trimmed. The
distractor was lengthened instead, so the longest option is now a wrong one.

**"What this is" now opens all 32 lessons.** Three rows: what the thing is, where
it shows up in a real job, and one ordinary-life comparison. Opening stage only,
above the directive, because support that helps a novice starts costing that same
person once they know the material (Kalyuga, Ayres, Chandler & Sweller 2003,
*Educational Psychologist* 38(1):23-31). No guide row inside the block — this kit
already puts `guideLinkHTML` under every stage and every practice step.

The comparison row carries **no domain vocabulary at all** — an 82-word banned
list (shelf, pill, mark, measure, dimension, sheet, set, line, size, sort…),
enforced as a regex in the applier and again in the walker. It refused a row that
said "shelves", which was then rewritten. The 32 `compare` fields were harvested
into these rows and deleted in the same splice.

**The result panel stays ON, the same call as Power BI.** 21 of the 32 panels
mock the Tableau screen itself, 5 are the raw table a chart is built from, and 6
draw the actual chart. That is the artifact being taught. `show:false` is the way
out; no lesson needs it.

`9d43ede` split as on the three kits before it: topic half N/A (0 drill items
carry a topic), glyph half missing and applied. `d236a84` scanned clean — 49
ordering surfaces, 194 pieces, no piece opening with an ordinal. Vocabulary was
already at parity at 2 strays, as Python's was.

### Measured, before → after

| measure | before | after |
|---|---|---|
| longest-is-right | 52 of 64 (81%) | 31 (48%) |
| over the 20% band | 44 | 0 |
| vocabulary strays | 2 | 2 (already parity) |
| "What this is" blocks | 0 | 32 of 32 |
| dead `compare` fields | 32 | 0 |
| ordering answer leaks | 0 of 194 | 0 of 194 |
| CSS orphans | 49 | 49 |
| route to a guide | 18 of 32 | 18 of 32 (already present) |

`headless-test` 24/24 across all kits, `de-test tableau` 23/1 (the known
`../guides/${g[0]}/` template limitation), `syntax-gate` 6/6 blocks clean.

New `walk-tableau.mjs`: **265 renders, 2,161 forward controls pressed, 0 errors**
(Power BI 299/2,512 across 39 lessons; this kit has 32).

**The walker found its own bug before it found anything else, which is the
point.** Tableau does not render everything into one node: the lesson stages
write to `#view-lessons` but `renderGuidedStep()` writes to `#view-practice`. The
first port read only `#view-lessons`, so every practice-step assertion was
inspecting stale lesson HTML and reporting a clean run — it claimed 0 of 41
practice steps carried the guide link, which looked like a product defect and was
not. With the per-surface reader wired, it is 16, and the leak assertion now
fires 41 times when deliberately broken instead of 0. Same failure family as the
`renderLesson()` note below.

Two other shape traps, both caught by crashing rather than by passing: the drill
`PARSONS` store `{pieces, ans:[strings]}` while the lesson `parsons` store
`{lines, answer:[indices]}` — so each surface is checked against the comparator
the running kit actually uses, and `pieces` is verified separately as data the
drill never reads. And `renderLesson()` takes no argument; it reads
`lessonState.id`, so a walker that calls `renderLesson(id)` re-renders the
previous lesson every time and reports success.

Unlike Power BI, the "explain above the directive" check is **live at runtime
here** — Tableau's stage 0 does render a directive, so the two appear together.
The template-level assertion was added anyway and both were negative-tested.

Left alone, deliberately: `.v2-compare-grid`, `.v2-compare-col-head` and
`.v2-compare-code` are pre-existing orphans from a Compare stage never built.

---

## [3.10.0] — 2026-08-12 — Power BI gets the content pass

Third kit in the content train, and the first one where all six steps found real
work. Excel and Python each arrived already holding two or three of them; Power
BI arrived holding one.

**The answer-length cue was the worst of any kit.** 31 of 78 pick-one items had a
correct answer more than 20% longer than its longest distractor, and on the worst
of them the giveaway was 3.4x. A learner who has read nothing can score well above
chance on a set like that. Every one of the 31 was rewritten so the correct option
sits at distractor weight, with the reasoning moved into the item's `exp`, where
it is read after answering instead of before. Over the band 31 → 0, and
longest-is-right 49 of 78 (63%) → 36 (46%) — past Python's 49%.

Replacement was per OPTION STRING, asserted to match exactly once each, never per
options array — the trap Excel exposed, where the correct answer is stored twice
and rewriting one copy silently breaks the other.

**"What this is" now opens all 39 lessons.** Three rows: what the thing is, where
it shows up in a real job, and one ordinary-life comparison. Opening stage only,
above the directive, because support that helps a novice starts costing that same
person once they know the material (Kalyuga, Ayres, Chandler & Sweller 2003,
*Educational Psychologist* 38(1):23-31). No guide row inside the block: this kit
already puts `guideLinkHTML` under every stage and every practice step, so a
fourth link in one viewport would be the same offer made twice.

The comparison row carries **no domain vocabulary at all** — an 84-word banned
list (measure, model, filter, table, row, total, count, type…) enforced as a
regex assertion in the applier and again in the walker. Two rows failed that gate
on the first run and were rewritten. Without the constraint the row degrades into
a third restatement of the first two.

The 39 `compare` fields were **harvested into those rows and deleted in the same
splice**. Good prose, but never in a fixed shape, which is exactly why it should
feed the three fixed rows rather than become a fourth.

**The result panel stays ON here — the opposite of SQL.** SQL turned it off
because it restated what the query obviously returned. On this kit 34 of the 39
panels are a mock of the Power BI screen itself (the canvas, the Fields pane,
Applied Steps) and the other 5 are the visual the measure produces. That is the
artifact being taught, and no amount of reading the DAX tells a learner what the
report looks like. `show:false` is the per-lesson way out; no lesson needs it.

**One real answer leak, found by measurement.** Lesson 103's ordering exercise
numbered its own four lines "1." to "4." — the same defect `d236a84` fixed on SQL
lesson 100, which is why that step is a verify and not a port. The numbers are
gone and the order is still recoverable by reasoning: you cannot keep rows before
you have rows, and you cannot add up survivors before filtering. All 51 ordering
surfaces and 199 pieces now scan clean.

`9d43ede` split the same way it did on Excel and Python: the topic half is N/A
(0 of 36 drill items carry a topic field), the glyph half was missing and applied
— `.quiz-opt.correct/wrong::after` so a result does not depend on telling green
from red.

Vocabulary: 4 strays → 2, exact parity with SQL. The fill and ordering pagers said
a bare "Next →"; they now name their destination through `fwdLabel(STEP_ASK…)`.
The two that remain are the flashcard pager and Reset, which SQL also carries.

### Measured, before → after

| measure | before | after |
|---|---|---|
| longest-is-right | 49 of 78 (63%) | 36 (46%) |
| over the 20% band | 31 | 0 |
| vocabulary strays | 4 | 2 |
| "What this is" blocks | 0 | 39 of 39 |
| dead `compare` fields | 39 | 0 |
| ordering answer leaks | 4 pieces (L103) | 0 of 199 |
| CSS orphans | 29 | 29 |
| route to a guide | 31 of 39 | 31 of 39 (already present) |

`headless-test` 24/24 across all kits, `de-test powerbi` 25/1 (the known
`../guides/${g[0]}/` template limitation), `syntax-gate` 4/4 blocks clean.

New `walk-powerbi.mjs`: **299 renders, 2,512 forward controls pressed, 0 errors** —
fewer renders than Python's 323 because the kit is 39 lessons rather than 42, and
more presses. It confirms the block at stage 0 and no other stage, the guide link
across 217 stage renders and 24 practice steps, both ordering surfaces winnable
(39/39 and 12/12), 36 drill screens and 9 views clean. "Explain above the
directive" is asserted against the TEMPLATE, not the output, because stage 0 has
a null directive and the two never render together — the runtime check would pass
vacuously. That assertion was negative-tested.

Left alone, deliberately: `.v2-compare-grid` and `.v2-compare-col-head` are
pre-existing orphans from a Compare stage never built, so deleting them would be
sweeping someone else's diff. And `guidedSeqFor` maps only `fills` and `parsons`,
dropping 12 linked bug drills from the guided path — identical in SQL, Python and
Excel, so it is the kit-family design, not a Power BI regression. Bug drills
remain reachable from the Practice tab.

---

## [3.9.0] — 2026-08-12 — Python gets the content pass

Second kit in the content train. Same six steps as Excel, and this time the
audit tooling already existed, so the whole pass fit in one chat again.

Python arrived in better shape than Excel on two of the six steps and much worse
on a third. It already had the route from a lesson to its guide — `guideLinkHTML`
under every stage and every practice step — so `a62bb18` needed nothing. Its
vocabulary was already at parity: 2 strays, both pagers, exactly the kind SQL
deliberately left. But its multiple choice was the worst of any kit measured so
far by count: **39 of 84 items over the 20% band**, against Excel's 25 of 102.

### Added
- **"What this is", written for all 42 lessons.** Three rows under the title:
  what the thing is, how you use it and where it shows up in a job, and one
  ordinary-life comparison. The comparison row carries no Python vocabulary at
  all — no `column`, `row`, `library`, `merge`, `type`, `code` — and that is
  asserted by the walker against a 44-word list rather than trusted. Opening
  stage only: support that helps a novice starts costing that same person once
  they know the material (Kalyuga, Ayres, Chandler & Sweller 2003, Educational
  Psychologist 38(1):23-31). 42/42 present at stage 0, 0 leaks past it.
- **No guide row inside the block, unlike SQL's version.** SQL puts the guide
  link inside `explain`; this kit already stands `kit-guide` under every stage
  and every practice step, so a row in the block would be the same offer made
  twice in one viewport. 27 of 42 lessons are mapped, 189 stage renders carry
  the link.
- **A structure walker for Python** (`walk-python.mjs`, ported from the Excel
  one) in apk-headless. Four things changed in the port: the stage setter
  (`setPyStage`/`getPyStage`), the guide marker (`class="kit-guide"`, no id, and
  under *every* stage here rather than the middle ones), the ordering field
  names, and the result panel's eyebrow. **323 renders, 2,073 forward controls
  pressed, 0 ReferenceErrors, 0 `undefined` leaks.** Excel's run was 406 / 2,550,
  Stats's 211 / 1,031; Python is a smaller kit with a deliberately shorter
  guided path.

### Changed
- **The longest answer stopped being the right answer.** 39 items were more than
  20% longer than their longest distractor — the worst count of any kit so far.
  The reasoning was not deleted, it moved to `exp`, which nearly always already
  said the thing the option was over-explaining; where trimming alone was not
  enough the short distractors came up to the same grammatical frame instead.
  **Over the 20% band 39 → 0. Longest-is-right 57 (68%) → 41 (49%)**, which
  lands on SQL's own post-fix 48%. The 5 items whose answer is *shorter* than the
  longest distractor are a different thing and were left alone, unchanged at 5.
- **The result panel is opt-in, and 40 of 42 opted back in.** `efed124` turned
  SQL's off everywhere because it restated what the query plainly said. Python is
  the opposite case: the panel shows what the code *prints*, which someone still
  learning to read Python cannot derive from the code — `print(type(x))` giving
  `<class 'str'>` is the whole of lesson 102. It stays off only on 601 and 606,
  whose panel is a bare grid with no caption saying what it shows.
- **The dead `compare` field is gone from all 42 lessons.** Nothing rendered it.
  Rather than delete a paragraph of real content per lesson, each one was used as
  source material for that lesson's three rows and then removed, in the same
  splice.
- **A wrong answer carries a mark, not only a colour.** `9d43ede`'s glyph on
  `.quiz-opt.correct` / `.wrong`, which this kit had as hue only, so the result
  no longer depends on telling green from red.

### Verified
- `headless-test.mjs` 24/24 across all kits; `de-test.mjs python` 25/1, the one
  failure being the known `../guides/${g[0]}/` template-expression limitation,
  unchanged from before this pass.
- **`9d43ede`'s topic-label half does not apply here**, measured the same way as
  Excel: 0 of 70 drill items carry a topic field, and `_drillHead()` returns `''`
  inside the guided path, so nothing named a topic above a problem. Only its
  glyph half applied.
- **`d236a84` verified, not ported.** `Ord.html` renders bare chips; asserted
  with `/>\s*1[.)]/` against real output rather than read. Both ordering surfaces
  are winnable — lesson Try 42/42, standalone drill 14/14 — each checked against
  its own comparator, since the lesson stores indices and the drill stores piece
  strings resolved through `_parsAnswerOrder`.
- CSS orphans 25 before, 25 after. The three new `.lx` selectors are all
  referenced; the pre-existing 25 (including `.v2-compare-grid` and
  `.v2-compare-col-head`, from a Compare stage never built) were deliberately not
  swept, since this pass did not orphan them.
- Browser walk on the real DOM at 1265px and 375px: explain at stage 0 only,
  guide link on all six stages with `../guides/pandas-read-csv/` resolving, the
  output panel on the worked example only, 0 horizontal overflow measured by
  attempting the scroll, and the block legible in both themes (light row
  `rgb(82,82,91)` on `rgb(255,255,255)`, dark `rgb(195,199,206)` on
  `rgb(24,24,27)`, accent rule sky-400).

### Not changed, deliberately
- **The guided path still drops three of its five drill types.** `guidedSeqFor`
  keeps only `fills` and `parsons` — 29 steps, not the ~70 `LESSON_DRILLS` maps —
  and the walker's low step count surfaced it. It is deliberate and documented in
  the source with its citation (Monsell 2003): a card, a prose diagnosis and a
  fix-the-fault item each switch the machinery without switching the topic. Left
  alone.

---

## [3.8.0] — 2026-08-12 — Excel gets the content pass, and the content train starts

First kit in the content train, after the structure train finished on all five.
Groups B and D of the seventeen SQL-only commits: the "What this is" block, the
longest-answer audit, the one vocabulary, the topic-label and ordering-chip
checks, and the route from a lesson to its guide.

Two things about Excel were not in the plan and set the size of this pass. The
longest-answer audit had been **counting half of Excel**: the generic script
reads `{opts, ans:<index>}`, and an Excel `build` item is `{choices, ans:"<the
string>"}`, so 51 of the kit's 102 multiple-choice items were invisible to it.
The real baseline was 102 items, 44 (43%) longest-is-right, 25 over the band —
not the 51 / 26 / 13 the plan carried. The other four kits' item counts equal
lessons × 2, so only Excel was undercounted. And Excel was the one kit that
`6f45261` skipped: it had **no route from a lesson to a guide at all**, so 34
Excel guides sat on the same domain with nothing pointing at them.

### Added
- **"What this is", written for all 51 lessons.** Three rows under the title:
  what the thing is, how you use it and where it shows up in a job, and one
  ordinary-life comparison. The comparison row carries no Excel vocabulary at
  all — that constraint is what stops it becoming a third restatement, and it is
  asserted by the walker rather than trusted. Opening stage only: support that
  helps a novice starts costing that same person once they know the material
  (Kalyuga, Ayres, Chandler & Sweller 2003, Educational Psychologist 38(1):23-31).
  Verified in the browser as 51/51 present at stage 0 and 0 leaks past it.
- **A route from a lesson to its guide, which this kit never had.** Its own
  lesson-to-guide map, 42 of 51 lessons across 30 distinct guides, with the link
  standing under every middle stage and every practice step, inside the "What
  this is" block on the opening stage, and on the Done card. The nine lessons
  with no honest match carry nothing, verified in the browser: a link that does
  not answer the question the learner arrived with is worse than no link. All 30
  guide URLs were fetched and returned 200.
- **A structure walker for Excel** (`walk-excel.mjs`, ported from the Stats one)
  and a **vocabulary counter** (`vocab-count.mjs`), both in apk-headless. The
  walker asserts the three things this pass changed — explain at stage 0 and no
  other stage, the guide link under the middle stages, a grid only where
  `viz.show` opted it back in. **406 renders, 2,550 forward controls pressed, 0
  ReferenceErrors, 0 `undefined` leaks.** Stats's run was 211 / 1,031.

### Changed
- **The longest answer stopped being the right answer.** 25 items were more than
  20% longer than their longest distractor, so "pick the longest" scored without
  reading the question. The reasoning was not deleted, it moved to `exp`, which
  in nearly every case already said the thing the option was over-explaining;
  where trimming alone was not enough the short distractors came up to the same
  grammatical frame instead. **Over the 20% band 25 → 0. Longest-is-right 44
  (43%) → 32 (31%)**, which is below SQL's post-fix 48%. The 15 items whose
  answer is *shorter* than the longest distractor are a different thing and were
  left alone.
- **L16's Build had two right answers.** Fixing its length surfaced it: the stem
  asked "which formula?" and offered `=SUMIF(D2:D10,"West",B2:B10)`, which
  computes exactly the same total as the SUMPRODUCT it was a distractor for. The
  stem now asks for the SUMPRODUCT form and all three options are SUMPRODUCT,
  differing only in which array is compared. Two defensible answers is worse than
  the cue it was fixed for.
- **One word per concept.** Measured on control labels rather than on prose, so
  the count means "controls carrying the wrong word": the flashcard pager was a
  bare `→` where every other kit says `Next →`, and the Pivot Lab said "Clear
  All" where this kit's own ordering drill says "Clear". **3 → 2**, and both
  remaining are same-kind pagers, which is exactly what SQL left after `8bda2b6`.
- **The lesson grid is opt-in, and 43 of 51 opted back in.** `efed124` turned
  SQL's result panel off for every lesson because it restated what the query
  plainly said. Excel's panel is not the same thing — it shows the sheet the
  formula lives in, with an address, a formula bar and the result filled down
  neighbouring rows. It stays off on the 8 lessons whose grid is a data display
  whose caption is only a title (602, 603, 604, 605, 702, 706, 803, 804).
- **The dead `compare` field is gone from all 51 lessons.** Nothing read it and
  nothing had for a long time — the `.v2-compare` CSS belongs to the separate
  attempt-versus-answer surface. Rather than delete a paragraph of real content
  per lesson, each one was used as source material for that lesson's three rows
  and then removed, in the same splice.
- **A wrong answer carries a mark, not only a colour.** `9d43ede`'s glyph on
  `.quiz-opt.correct` / `.wrong`, which the structure pass had not brought over,
  so the result no longer depends on seeing hue.

### Fixed
- **Four ordering exercises could never be completed.** Found by the new walker,
  not on any list. L802's Try stage had `"> 1"` in its pieces and `" > 1"` — with
  a leading space — in its answer, so the comparison could never pass. PARSONS
  13, 15 and 17 each had a piece pool smaller than the answer they were checked
  against: two missing commas, a missing second `C2:C10`, and a missing closing
  bracket. All four now supply exactly what the answer needs. **Ordering winnable:
  Try 50/51 → 51/51, drill 19/22 → 22/22.**

### Verified
- `headless-test.mjs` 24/24 across all kits, `render-smoke.mjs` clean.
- CSS orphans 29 before, 29 after, identical — this pass introduced none, and the
  29 pre-existing ones were deliberately not swept.
- Browser walk on the real DOM: explain at stage 0 only, guide link on stages
  1-4 and every practice step, Done card carries the "Go deeper" variant, grid on
  the worked example only, 0 horizontal overflow, 0 console errors, and the block
  legible in both themes.
- `de-test.mjs` has no `excel` config and never had: this kit keeps `reinforces`
  inline on each lesson where the other five use a side map, so the harness's
  coverage check does not apply. Noted rather than worked around.

---

## [3.7.0] — 2026-08-12 — Stats gets the SQL prototype's flow, and the structure train finishes

Fifth and last kit in the parity train, after Excel, Python, Power BI and
Tableau. Groups A, C and E of the seventeen SQL-only commits, plus the skill
plumbing. Every kit has now had its structure pass; the content passes — groups
B and D — are still owed on all five.

Stats is the smallest kit and structurally the closest to Tableau: eight static
`.view` divs swapped by `activateView()`, the same flat `S.done` object keyed by
string, and a per-lesson stage object that was already right. Three things were
its own. Its `unit` is a **number**, where the other four use a string, which is
the sort of difference that returns `undefined`, renders an empty strip on every
screen and throws nothing at all. It had no `guidedSeqFor()` at all — the
sequence was built inline inside `startGuided`, so nothing else could see it. And
it had no unit boundary of any kind, so the mixed review had to be built rather
than ported.

### Changed
- **Fix the Code, What's Wrong and Describe → Stats come out of the lesson path.** All three are still whole features on the Practice tab; nothing was deleted. They came out because of what they did to the step *after* them. Every step the path keeps now has one shape: you produce a line, you press one button, the check tells you if it is right. "What's Wrong?" is a prose multiple-choice with no configuration in it, Fix the Code asks you to find a fault rather than produce a line, and Describe → Stats is a single tap on a phrase, so each one moved four of six machinery slots on the way in and four on the way out. Switching the machinery is a cost that buys no retention (Monsell 2003, Trends in Cognitive Sciences 7(3):134-140); switching the topic is what buys it, and the path still does that on every step. Measured across the whole path: **steps 60 → 24, machinery switches 35 → 8, distinct machineries 5 → 2.** For scale, SQL sits at 32 / 14 / 3, Excel at 49 / 18 / 3, Python at 29 / 11 / 3, Power BI at 26 / 4 / 3 and Tableau at 41 / 14 / 3. Two rather than three because this kit has no hands-on hand-off node — its Distribution Lab is a nav tab and was never in the path — so the two machineries are the fill drill and the ordering drill and nothing else. The same eleven lessons carry a path as before; none drops out.
- **The sequence is a real function.** It was built inline inside `startGuided`, which meant the stage bar could not draw the practice dots, the Quick Check could not name the first practice step, and the unit review had nothing to share its rule with. `guidedSeqFor()` is the one place the path is decided now, and all four callers read it.
- **A lesson and its practice are one screen.** They were two differently-shaped pages in two different views — the lesson rendered into `#view-lessons`, the practice into `#view-practice`. Crossing the seam the title vanished, the six-dot stage bar was replaced by a second pager in a different style, and the header controls changed: the content changed *and* the machinery changed in the same moment. Disjointed material imposes extraneous load for no benefit (Paas, Renkl & Sweller 2003, Educational Psychologist 38(1):1-4), and the fast, low-friction transition is what earns the near-transfer gain (Renkl, Atkinson, Maier & Staley 2002, Instructional Science 30:105-119). The title, skill strip, back control and stage bar now hold their exact position from the first stage of a lesson to the last drill of its practice, and the bar is one unbroken run of dots: six lesson stages then one per practice step, with practice drawn as rings so you can still see where the reading stops and the doing starts. The drill's own ask moves into the lesson's directive bar, said once in the slot the learner has been reading from since stage one. Guided mode only — opened standalone from the Practice tab, a drill is unchanged.
- **One ordering exercise.** The lesson Try stage and the Practice "Parsons Puzzle" drill were two builds of the same interaction: different chip classes, different pool and answer id schemes, two tap handlers, two nudge handlers, two drag implementations and two checkers, roughly ninety lines of duplication. Both now run on one component. What genuinely differs stays at the call site: the drill's pieces come from `item.solution`, whose array order *is* the answer, and finishing it marks a drill done rather than advancing a lesson stage.
- **The Quick Check goes straight into practice** when the lesson has any, and the Close card is reached on the way *out* of it. A completion signal shown before retrieval practice reads as false closure; the lesson-complete moment now fires after the practice round, and the wrap-up, the unlocked insight and the miss panel are what you land on at the end.
- **Progress is read through one helper.** All progress lives in the single flat `S.done` object keyed by string — `S.done['lesson12']`, `S.done['fills3']`, `S.done['card7']` — where a mistyped key reads `undefined` and quietly reports zero rather than throwing. Every read now goes through `stepIsDone()` or `lessonIsDone()`, so the key is built in exactly one place.
- The Practice tab's drill list opens each type at your first unfinished exercise rather than always at number one, and says which one that is.

### Added
- **A unit-boundary mixed review, which this kit did not have at all.** Four items pulled from earlier lessons, round-robined by type so no two in a row share a format, fired once per unit and fully skippable. Interleaved retrieval beats blocked practice (Rohrer & Taylor 2007, Applied Cognitive Psychology 21(9):1209-1224), and with four lessons to a unit there are only three boundaries — this is the one place in the kit where practice crosses lessons. The unit-0 boundary produces nothing, correctly: those four lessons carry no drills to pull from, and the boundary falls through to the skill card.
- **Four named skills, one per unit,** each written as something you could say out loud in an interview rather than as a topic label. The kit counted lessons and never said what finishing them buys you, so there was progress with nothing on the end of the sentence. A specific named goal beats "do your best" by a wide margin (Locke & Latham 2002, American Psychologist 57(9):705-717), and a big goal works when it splits into named sub-goals that say what a group of steps *achieves* (Catrambone 1998, J Experimental Psychology: General 127(4):355-376). Home leads with the target — defend a number in a meeting: what it means, how sure you are, and what you would do next — Your Path heads each unit with its skill, and every lesson stage and practice step carries a strip saying which skill it feeds and how far it has come. Nothing new is stored; it reads the progress keys that already existed. **The map is keyed on `String(unit)` and read the same way at both ends**, because this kit's `unit` is a number and the path map hands the lookup a string: keyed one way and read the other, `skillState()` returns null, the strip renders as an empty string on every screen, and nothing anywhere throws.
- **A unit boundary names the skill that just went ready** instead of pushing straight into the next lesson, and it fires on the boundary itself rather than on the review, so it still lands for someone who has already spent that unit's review.
- **One help ladder across the kit.** There were two: the drills had a two-rung Show Hint → Show Answer that pasted the whole answer into a panel and hid the button, so the one control you press when stuck ended the exercise; the lesson's Try stage had a coach button that asked for an API key. One ladder now, on the fill drills, both ordering surfaces and the Build question. It releases the answer in graded steps — the hint, half of it, three quarters, all of it — and never completes the action for you: even on the last rung the choices stay live and you still have to find and press the right one, because the pick is the rep. The UI says so, so the rung reads as deliberate rather than broken. A wrong answer climbs one rung on its own, so help arrives when it is needed. SQL prefills a typing box at the top rung; this kit's drills are tap-a-choice and ordering, with nothing to type, so the honest port is graded release rather than graded prefill.
- **"Stuck? Get a hint" gives a real hint from the lesson's own content,** with no key and no network. It used to answer "Add your Anthropic API key in Settings" at the exact moment someone had just failed. For an ordering puzzle it names the rule that decides the order — each step needs what the step before it produced — says how many steps there are, and from the second rung places the first half of them, locked. The AI coach is an optional second step for people who have a key, not the only step.
- **No branch out of a hint ends in a blocker.** Every rung leaves at least one live control and the last one is always the worked example, and the coach's no-key branch now names what is still on screen before it mentions what is not.
- **Hints render as text a person can read.** The model answers in Markdown and the reply went through `textContent`, so the one control you press when stuck answered with a literal `**Hint:**`. It is escaped first and only then given back bold, italic and inline code, in that order, so the fix cannot become an injection.
- **Build and Quick Check say whether you were right,** and so does every drill. The explanation was byte-identical either way, so the only way to learn your own result was to notice which buttons appeared. All of them now lead with the same two words, and each verdict carries a glyph as well as a colour.
- **Keyboard reach.** Path nodes, home tiles, ordering chips, skill rows, the drill-list rows, the Next-up rows and the flashcard were divs with onclick and no role or tabindex. They get `role=button`, `tabindex=0`, Enter/Space and a focus ring from one MutationObserver — hung on the eight `.view` containers rather than the prototype's single `#main`, since that is where this kit renders — not from fifteen render sites. Real `<button>` elements are deliberately outside the selector: they already handle Enter, and a second handler would fire the click twice.
- **A stage advance starts at the top of the new stage.** The reset goes in the stage setter and deliberately not in the lesson renderer: the miss panel re-renders the lesson in place to clear one item, and yanking the page to the top for that would lose your spot for no reason.
- `autocomplete=off` on the glossary search field. It is the kit's only free-typing surface — every drill here is tap-a-choice or ordering, so **`65d80a5`, the Say It Out Loud commit, is entirely not applicable to this kit**: all 16 lessons carry zero `ral` blocks, and nothing of it was ported. Its `ral-sql` / `ral-code` / `ral-note` rules would have been orphan CSS on day one.

### Fixed
- **`--border`, `--dim` and `--success` were used but never defined.** Eighteen bare uses across the lesson visuals and the drill feedback — seven, six and five — and not one of them was declared in this kit or in Grain, so those borders never drew and every "correct" line in the fill, bug and describe drills printed in body text while its "not quite" printed in red. The four names the other kits use are now defined as aliases of this kit's own, which also lets the ported block carry the same class and variable names everywhere so a later fix lands in every kit at once.
- **The stage bar printed "undefined"** as its position label for any stage index past the last one, the one line whose job is to say where you are. The label is clamped now, which clears the one `de-test.mjs` failure this kit had of its own: `de-test.mjs stats` was 22 of 24 before this pass and is 23 of 24 after. Same defect and same fix as Power BI and Tableau; that is now all three of the kits that carried it.
- **The flashcards were inside out.** The Cards tab opened each card on its *definition* and flipped to reveal the *term* — the answer first and the prompt second, which is the one arrangement that makes retrieval practice impossible. Four kits out of five had this. Only one face is in the DOM at a time, so no `aria-hidden` is needed.
- **Reset put you back where you were.** It deleted the storage key and reloaded, which took the theme with it — a preference is not progress, and a reset that flips someone back to light mode reads as a bug — and it left the in-memory position standing. It now rebuilds from a `DEFAULT_STATE` object with preferences listed in `RESET_KEEPS`, so a new progress key is covered the moment it is added rather than when someone remembers to name it, and it clears the guided path, the open lesson, the last-lesson pointer and the ordering attempts explicitly rather than relying on the reload.
- **The unfilled track of every progress bar was invisible in light mode,** drawn in `--surf2`, which resolves to `#F5F7F8` there — the same value as `--bg`. The rail and the unit ring had already been moved to `--border`; the home readiness bars, the Practice tab's per-type bars and the flashcard strip are now too. Confirmed in a browser: the two variables still resolve to the same colour, and all seven tracks now paint `--border` against it.
- **Two sticky elements pinned to the same offset.** `.drill-instruction` goes `position:sticky;top:56px` on mobile, and so does the new directive bar, so on a practice step both wanted the same 56px and overlapped. Where a directive is present it *is* the instruction, so the directive wins and the drill's own line goes back in flow; a drill opened standalone, with no directive above it, keeps its sticky line.
- **Tapping a nav tab mid-path did not leave the path.** `show()` rendered the destination but left `guided` standing, so the next forward press resumed a position the learner could no longer see. Any move to a nav tab now clears it, with no exception needed — this kit has no hand-off step to protect.
- Removed the pre-v2 lesson flow. All 16 lessons carry `parsons`, so the whole body below the renderer's early return was unreachable, and with it went `toggleRead`, `checkQuiz`, `retryQuiz` and `finishLesson`, which nothing else called. Dropped the dead `flagged` state key. Swept the 5 CSS rule groups the conversion orphaned and left the 19 pre-existing ones — a dead Sprint Bar block, the `.v2-compare-*` family from a Compare stage that was never built, `.nav-sep` and `.retrieval-note` — alone rather than bloating the diff. Two of those 5 were only visible after removing class names from the comments that named them: a name written with its leading dot inside a `<style>` comment reads as a selector nothing uses, and a removed name written outside `<style>` makes a dead rule look live.

### Evidence
Harness: `headless-test.mjs` 24 of 24 across all six kits; `de-test.mjs stats` 23 of 24, up from 22 of 24, the remaining failure pre-existing and shared with Python, Power BI and Tableau (it reads a literal template expression out of the source and tries to resolve it as a path). Walked headlessly: 211 renders asserted — 112 lesson-stage renders (16 lessons × 7 stages, deliberately one past the last, which is the index that used to leak "undefined"), 24 guided-path steps, 60 standalone drill screens, all 7 views, 75 unit-review draws — each carrying the frame header, the skill strip, the stage bar and its directive, with no `undefined` in any output and no prose allowance needed. Every `onclick` the kit renders on a lesson stage or a practice step was pressed, 1,031 of them, with zero `ReferenceError`s, and 48 stage-to-stage advances confirmed to actually move. Both ordering surfaces verified winnable: all 16 lesson Try stages and all 12 Put-in-Order drills. `skillState()` proved non-null and the strip non-empty for all four units, queried both as a number and as a string, before any render was trusted. Unit review: 75 draws from a pool holding more than one type, 0 same-type adjacent pairs; the 38 empty draws are the unit-0 boundary, whose prior lessons carry no drills. In a browser at localhost:4231, recorded every frame slot at each of the 10 steps of lesson 6, Orient through practice 4 of 4: back control top 80px, title top 116px, skill strip top 172px, stage bar top 228px, directive top 269px, identical on all 10, dot count 10 throughout and never resetting. Drove the full lesson by hand — Try missed three times until the ladder locked 3 of its 4 pieces in place then solved, Build missed with all four options staying live and the ladder partial shown then solved, Quick Check missed, retried and solved, then all four practice steps each missed and solved — with zero console errors, landing on the Close card at stage 5 with the miss panel present and its clear button re-rendering in place. The unit boundary drew a four-item mixed review, named skill 2 on Skip, counted 2 of 4, and did not repeat on a second crossing. Keyboard upgrade reached 16 path nodes, 10 home tiles and rows, 5 ordering chips, 5 drill-list rows and the flashcard, with nothing missing a role or tabindex. Ladder on an 11-character answer masked 5 characters, then 2, then 0, with the choices still live at the last rung and the hint control retiring rather than dying; a miss climbs it as well as the button. No horizontal page scroll at 375px on any of 374 screens across both themes, measured by attempting the scroll rather than by `scrollWidth`, which overstates it by the width of the scrollbar. Console clean throughout.

---

## [3.6.0] — 2026-08-12 — Tableau gets the SQL prototype's flow

Fourth of five kits in the parity train. Groups A, C and E of the seventeen
SQL-only commits, plus the skill plumbing. The content passes come later.

Tableau is structurally an Excel/Python kit — eight static `.view` divs swapped
by `activateView()`, not the prototype's single `#main` — but it arrived with the
per-lesson stage object already right, which was Python's biggest job. It also
carried the worst untrimmed path of the four kits after Excel, and a third way of
storing progress: everything in one flat `S.done` object keyed by string, where
SQL and Python keep arrays of index and Power BI keeps arrays of the item's own
id.

### Changed
- **Cards, Fix the Code, What's Wrong and Describe → Tableau come out of the lesson path.** All four are still whole features on the Practice tab, and Cards keeps its own tab as well; nothing was deleted. They came out because of what they did to the step *after* them. Every step the path keeps now has one shape: you produce a line, you press one button, the check tells you if it is right. A card has no answer box and no check, "What's Wrong?" is a prose multiple-choice with no configuration in it, Fix the Code asks you to find a fault rather than produce a line, and Describe → Tableau is a single tap on a phrase, so each one moved four of six machinery slots on the way in and four on the way out. Switching the machinery is a cost that buys no retention (Monsell 2003, Trends in Cognitive Sciences 7(3):134-140); switching the topic is what buys it, and the path still does that on every step. Measured across the whole path: **steps 130 → 41, machinery switches 79 → 14, distinct machineries 7 → 3.** For scale, SQL sits at 32 / 14 / 3, Excel at 49 / 18 / 3, Python at 29 / 11 / 3 and Power BI at 26 / 4 / 3. Lessons 22, 23, 25 and 26 leave the path, their only steps having been cards; `gotoNextLesson` already handled a lesson with no drills.
- **The unit-boundary review gets the same rule.** It was three cards then three drills, which put the largest format change in the run at a unit boundary, where the point is to mix topics and not formats. It is now four drills round-robined by type. 100 draws: 0 same-type adjacent pairs, in every pool, including all 100 that held more than one type.
- **A lesson and its practice are one screen.** They were two differently-shaped pages in two different views — the lesson rendered into `#view-lessons`, the practice into `#view-practice`. Crossing the seam the title vanished, the six-dot stage bar was replaced by a second pager in a different style, and the header controls changed: the content changed *and* the machinery changed in the same moment. Disjointed material imposes extraneous load for no benefit (Paas, Renkl & Sweller 2003, Educational Psychologist 38(1):1-4), and the fast, low-friction transition is what earns the near-transfer gain (Renkl, Atkinson, Maier & Staley 2002, Instructional Science 30:105-119). The title, skill strip, back control and stage bar now hold their exact position from the first stage of a lesson to the last drill of its practice, and the bar is one unbroken run of dots: six lesson stages then one per practice step, with practice drawn as rings so you can still see where the reading stops and the doing starts. The drill's own ask moves into the lesson's directive bar, said once in the slot the learner has been reading from since stage one. Guided mode only — opened standalone from the Practice tab, a drill is unchanged.
- **One ordering exercise.** The lesson Try stage and the Practice "Parsons Puzzle" drill were two builds of the same interaction: different chip classes, different pool and answer id schemes, two tap handlers, two nudge handlers, two drag implementations and two checkers, roughly ninety lines of duplication. Both now run on one component. What genuinely differs stays at the call site: the drill's pieces come from `item.ans`, whose array order *is* the answer, and finishing it marks a drill done rather than advancing a lesson stage.
- **The Quick Check goes straight into practice** when the lesson has any, and the Close card is reached on the way *out* of it. A completion signal shown before retrieval practice reads as false closure; the lesson-complete moment now fires after the practice round, and the wrap-up, the unlocked insight and the miss panel are what you land on at the end.
- **One shared Say It Out Loud renderer.** There were two copies of the markup, the pre-v2 lesson body and the Worked Example stage, and they had begun to drift. Note for the train: Python and Power BI place each piece's meaning under the *line of code* it explains, because their blocks carry a `formula` or `code` field. Tableau's do not — all 50 blocks are `{shelf, lines}` where a line is a term and its meaning, not a fragment of an expression — so there is no code line to sit anything under, and the existing `.ral-line` row already puts the meaning beside the piece it explains, which is what that commit exists to achieve. The layout is kept and the duplication is what went. Their `ral-sql` / `ral-code` / `ral-note` rules are deliberately not ported: they would have been orphan CSS on day one.
- **Progress is read through one helper.** All progress lives in the single flat `S.done` object keyed by string — `S.done['lesson12']`, `S.done['fills3']`, `S.done['card7']` — where a mistyped key reads `undefined` and quietly reports zero rather than throwing. Every lookup now goes through `stepIsDone()` or `lessonIsDone()`, so the key is built in exactly one place; 26 hand-built key sites became 10, and all ten that remain are writes.

### Added
- **Six named skills, one per unit,** each written as something you could say out loud in an interview rather than as a topic label. The kit counted lessons and never said what finishing them buys you, so there was progress with nothing on the end of the sentence. A specific named goal beats "do your best" by a wide margin (Locke & Latham 2002, American Psychologist 57(9):705-717), and a big goal works when it splits into named sub-goals that say what a group of steps *achieves* (Catrambone 1998, J Experimental Psychology: General 127(4):355-376). Home leads with the target — walk an interviewer through a dashboard you built and defend every choice in it — Your Path heads each unit with its skill, and every lesson stage and practice step carries a strip saying which skill it feeds and how far it has come. Nothing new is stored; it reads the progress keys that already existed. Practice reps show as evidence and never as a gate: Unit 0 carries no drills at all, so gating a skill on practice would strand it forever.
- **A unit boundary names the skill that just went ready** instead of only saying the unit is complete, and it fires on the boundary itself rather than on the review, so it still lands for someone who has already spent that unit's review.
- **One help ladder across the kit.** There were two: the drills had a two-rung Show Hint → Show Answer that pasted the whole answer into a panel and hid the button, so the one control you press when stuck ended the exercise; the lesson's Try stage had a coach button that asked for an API key. One ladder now, on the fill drills, both ordering surfaces and the Build question. It releases the answer in graded steps — the hint, half of it, three quarters, all of it — and never completes the action for you: even on the last rung the choices stay live and you still have to find and press the right one, because the pick is the rep. The UI says so, so the rung reads as deliberate rather than broken. A wrong answer climbs one rung on its own, so help arrives when it is needed. SQL prefills a typing box at the top rung; Tableau's drills are tap-a-choice and ordering, with nothing to type, so the honest port is graded release rather than graded prefill.
- **"Stuck? Get a hint" gives a real hint from the lesson's own content,** with no key and no network. It used to answer "Add your Anthropic API key in Settings" at the exact moment someone had just failed. For an ordering puzzle it names the rule that decides the order — each step needs what the step before it produced — says how many steps there are, and from the second rung places the first half of them, locked. The AI coach is an optional second step for people who have a key, not the only step.
- **No branch out of a hint ends in a blocker.** Every rung leaves at least one live control and the last one is always the worked example, and the coach's no-key branch now names what is still on screen before it mentions what is not.
- **The hand-off is a proper path step.** This kit has exactly one — the Know Your Workspace tour on lesson 1. It now records where you were, shows a breadcrumb on the surface it sent you to, survives re-entering that surface, is dropped the moment you go anywhere else, and picks the run back up at the position you left.
- **Build and Quick Check say whether you were right.** The explanation was byte-identical either way, so the only way to learn your own result was to notice which buttons appeared. Both now lead with the same two words, and each verdict carries a glyph as well as a colour.
- **Keyboard reach.** Path nodes, home tiles, ordering chips, skill rows, workspace hotspots, the Viz Builder field chips and the resume card were divs with onclick and no role or tabindex. They get `role=button`, `tabindex=0`, Enter/Space and a focus ring from one MutationObserver — hung on the eight `.view` containers rather than the prototype's single `#main`, since that is where this kit renders — not from fifteen render sites. Real `<button>` elements are deliberately outside the selector: they already handle Enter, and a second handler would fire the click twice.
- **A stage advance starts at the top of the new stage.** The reset goes in the stage setter and deliberately not in the lesson renderer: the miss panel re-renders the lesson in place to clear one item, and yanking the page to the top for that would lose your spot for no reason.
- `autocomplete=off` on the two glossary search fields and the Viz Builder's calculated-field inputs, the kit's free-text surfaces.

### Fixed
- **The flashcards were inside out.** The Cards tab opened each card on its *definition* and flipped to reveal the *term* — the answer first and the prompt second, which is the one arrangement that makes retrieval practice impossible. The guided path's card step had it the right way round all along. Same defect as Excel and Python.
- **Reset put you back where you were.** It deleted the storage key and reloaded, which took the theme with it — a preference is not progress, and a reset that flips someone back to light mode reads as a bug — and it left the in-memory position standing. It now rebuilds from a `DEFAULT_STATE` object with preferences listed in `RESET_KEEPS`, so a new progress key is covered the moment it is added rather than when someone remembers to name it, and it clears the guided path, the open lesson and the ordering attempts explicitly rather than relying on the reload.
- **`--meas-green` resolved to nothing in light mode.** It was defined as `var(--leaf-600)`, and the Grain scale has no leaf-600 — 50, 400, 500 and 700 only — so the measure-green pill fell back to inherited body text in the one place the kit's whole blue/green distinction is taught. It is `--leaf-700` now, the shade that clears contrast as text on a light tint.
- **The unfilled track of every progress bar was invisible in light mode,** drawn in `--surf2`, which resolves to `#F5F7F8` there — the same value as `--bg`. The rail and the unit ring had already been moved to `--border`; the home progress bars, the readiness bars, the Practice tab's per-type bars, the card strip and the workspace pager are now too. Confirmed in a browser: the two variables still resolve to the same colour, and every track now paints `--border` against it.
- **Two sticky elements pinned to the same offset.** `.drill-instruction` goes `position:sticky;top:56px` on mobile, and so does the new directive bar, so on a practice step both wanted the same 56px and overlapped. Where a directive is present it *is* the instruction, so the directive wins and the drill's own line goes back in flow.
- **Tapping a nav tab mid-path did not leave the path.** `show()` rendered the destination but left `guided` standing, so the Workspace went on offering "back to my path" for a path the learner had walked out of, and the next forward press resumed a position they could no longer see. Any deliberate move to a nav tab now clears it; the hand-off is the one exception, and the return context it parks first is what tells the two apart.
- **The stage bar printed "undefined"** as its position label for any stage index past the last one, the one line whose job is to say where you are. The label is clamped now, which also clears the one `de-test.mjs` failure this kit had of its own: `de-test.mjs tableau` was 22 of 24 before this pass and is 23 of 24 after. Same defect and same fix as Power BI; Stats still has it.
- Removed the pre-v2 lesson flow. All 32 lessons carry `parsons`, so the whole body below the renderer's early return was unreachable — it was also where the second, drifted copy of the Say It Out Loud markup lived — and with it went `toggleRead`, `checkQuiz`, `finishLesson` and `renderLessonComplete`, which nothing else called. Dropped the dead `flagged` state key. Swept 12 CSS rule groups the conversion orphaned and left the 49 pre-existing ones — a dead Sprint Bar block, the `.v2-compare-*` family from a Compare stage that was never built, and the unused `.fc-*` flip-card faces — alone rather than bloating the diff.

### Evidence
Harness: `headless-test.mjs` 24 of 24 across all six kits; `de-test.mjs tableau` 23 of 24, up from 22 of 24, the remaining failure pre-existing and shared with Python, Power BI and Stats (it reads a literal template expression out of the source and tries to resolve it as a path). Walked headlessly: 333 renders asserted — 192 lesson-stage renders (32 lessons × 6 stages), 41 guided-path steps, 99 standalone drill screens, all 8 views, 100 unit-review draws — each carrying the frame header, the skill strip, the stage bar and its directive, with no `undefined` in any output. Every `onclick` the kit renders on a lesson stage or a practice step was pressed, 1,896 of them, with zero `ReferenceError`s, and 96 stage-to-stage advances confirmed to actually move. Both ordering surfaces verified winnable: all 32 lesson Try stages and all 17 Put-in-Order drills. In a browser at localhost:4231, recorded every frame slot at each of the 9 steps of lesson 3, Orient through practice 3 of 3: back control top 84px, title top 120px, skill strip top 165px, stage bar top 288px, directive top 329px, identical on all 9, dot count 9 throughout and never resetting. Drove the full lesson by hand — Try missed then solved, Build missed with the options staying live then solved, Quick Check, then all three practice steps — with zero console errors, landing on the Close card at stage 5 with the miss panel present. The hand-off round-tripped: crumb shown, surviving re-entry, dropped on leaving, resuming at the right position. The unit boundary named skill 1 and counted 1 of 6, and did not repeat on a second crossing. Keyboard upgrade reached 32 path nodes, 6 skill rows, 3 home tiles, 4 ordering chips, 6 workspace hotspots, 7 Viz Builder field chips and the strip. Ladder on a 23-character answer masked 11 characters, then 5, then 0, with the choices still live at the last rung and the hint control retiring rather than dying. No horizontal page scroll at 375px on any of 680 screens across both themes, measured by attempting the scroll rather than by `scrollWidth`, which overstates it by the width of the scrollbar. Console clean.

---

## [3.5.0] — 2026-08-12 — Power BI gets the SQL prototype's flow

Third of five kits in the parity train. Groups A, C and E of the seventeen
SQL-only commits, plus the skill plumbing. The content passes come later.

Power BI was the closest structural match to the prototype of the five: it
already rendered every view into `#main` through one router, `navigate()`
already left the guided path on any normal navigation, and `state.lessonStage`
was already a real per-lesson stage index rather than a shared string. The work
here was the path trim, the shared frame, and the help.

### Changed
- **Cards and Bug Hunt come out of the lesson path.** Both are still whole features on the Practice tab, and Cards keeps its own tab as well; nothing was deleted. They came out because of what they did to the step *after* them. Every step the path keeps now has one shape: you produce a line of DAX, you press one button, the check tells you if it is right. A card has no answer box and no check, and Bug Hunt asks you to find a fault rather than produce a line, so each one moved four of six machinery slots on the way in and four on the way out. Switching the machinery is a cost that buys no retention (Monsell 2003, Trends in Cognitive Sciences 7(3):134-140); switching the topic is what buys it, and the path still does that on every step. Measured across the whole path: **steps 66 → 26, machinery switches 17 → 4, distinct machineries 5 → 3.** For scale, SQL sits at 32 / 14 / 3, Excel at 49 / 18 / 3 and Python at 29 / 11 / 3. Lessons 3, 4, 11 and 12 leave the path — 3, 11 and 12 had only cards, and 4 had only a Bug Hunt item; `gotoNextLesson` already handled a lesson with no drills.
- **The unit-boundary review gets the same rule.** It was three cards then three drills, which put the largest format change in the run at a unit boundary, where the point is to mix topics and not formats. It is now four drills round-robined by type. 113 draws: 0 same-type adjacent pairs, in every pool, including the 94 that held more than one type.
- **A lesson and its practice are one screen.** The title, skill strip, back control and stage bar now hold their exact position from the first stage of a lesson to the last drill of its practice, and the bar is one unbroken run of dots: six lesson stages then one per practice step, with practice drawn as rings so you can still see where the reading stops and the doing starts. The drill's own ask moves into the lesson's directive bar, said once in the slot the learner has been reading from since stage one. The practice run used to arrive with a different header, a different pager in a different style and no title at all. Guided mode only — opened standalone from the Practice tab, a drill is unchanged.
- **One ordering exercise.** The lesson Try stage and the Practice "Put in Order" drill were two builds of the same interaction: different chip classes, different bookkeeping, different pool labels, ↑ ↓ nudge controls on one and not the other, and two different checkers. The drill was also drag-and-drop only, with no tap path, so on a phone it could not be completed at all. Both now run on one component. What genuinely differs stays at the call site: a drill scaffolds after two misses and a lesson does not.
- **Each piece's meaning sits on the line of code it explains.** Say It Out Loud kept the DAX in the dark block and its explanations in a list underneath, so reading one meant holding the other in your head. Splitting things you have to use together across two places measurably costs learning (Chandler & Sweller 1992, British Journal of Educational Psychology 62(2):233-246), and the cost is worst where the parts interact, which is every argument of a CALCULATE (Sweller & Chandler 1994, Cognition and Instruction 12(3):185-233). One shared renderer replaces three drifted copies — the home demo, the pre-v2 lesson body and the Worked Example stage — so the home demo can no longer advertise a shape the kit does not have.
- **Build and Quick Check say whether you were right.** The explanation was byte-identical either way, so the only way to learn your own result was to notice which buttons appeared. Both now lead with the same two words, and each verdict carries a glyph as well as a colour.
- **The Quick Check goes straight into practice** when the lesson has any, instead of showing a Done card first. A completion signal shown *before* retrieval practice reads as false closure; the lesson-complete moment now fires after the practice round.

### Added
- **Eight named skills, one per unit,** each written as something you could say out loud in an interview rather than as a topic label. The kit counted lessons and never said what finishing them buys you, so there was progress with nothing on the end of the sentence. A specific named goal beats "do your best" by a wide margin (Locke & Latham 2002, American Psychologist 57(9):705-717), and a big goal works when it splits into named sub-goals that say what a group of steps *achieves* (Catrambone 1998, J Experimental Psychology: General 127(4):355-376). Home leads with the target, Your Path heads each unit with its skill, and every lesson and practice step carries a strip saying which skill it feeds and how far it has come. Nothing new is stored; it reads the progress keys that already existed. This replaces "Skill Readiness", which reported four made-up groupings as bare percentages and never said what the percentage was of.
- **A unit boundary names the skill that just went ready** instead of only saying the unit is complete.
- **One help ladder across the kit.** The hint control had two rungs: the drill's hint, then the whole answer. Nothing, then everything. It now releases the answer in graded steps — the hint, half of it, three quarters, all of it — and never completes the action for you: even on the last rung the choices stay live and you still have to find and press the right one, because the pick is the rep. A wrong answer climbs one rung on its own, so help arrives when it is needed. Runs Fill in the Blank, Bug Hunt and the Put in Order drill.
- **"Stuck? Show me a hint" gives a real hint from the lesson's own content,** with no key and no network. It used to answer "Add your Anthropic API key in Settings" at the exact moment someone had just failed. For an ordering puzzle it names the rule that decides the order — nothing can use a name that has not been defined above it — and shows the worked example with each line's body blanked, which says how many steps there are without saying which piece is which. The AI coach is an optional second step for people who have a key, not the only step.
- **No branch out of a hint ends in a blocker.** The coach's no-key branch now names what is still on screen before it mentions what is not.
- **Both hand-offs are proper path steps.** This kit has two — the Workspace and the DAX Lab — where the other four have one. Each now records where you were, shows a breadcrumb on the surface it sent you to, survives re-entering that surface, is dropped the moment you go anywhere else, and picks the run back up at the position you left.
- **Keyboard reach.** Path nodes, home tiles, ordering chips, skill rows, DAX Lab rows, workspace hotspots and the flashcard were divs with onclick and no role or tabindex. They get `role=button`, `tabindex=0`, Enter/Space and a focus ring from one MutationObserver on `#main`, not from fifteen render sites. Real `<button>` elements are deliberately outside the selector: they already handle Enter, and a second handler would fire the click twice.
- **A stage advance starts at the top of the new stage.** The reset goes in the stage setter and deliberately not in the lesson renderer: the miss panel re-renders the lesson in place to clear one item, and yanking the page to the top for that would lose your spot for no reason.
- `autocomplete=off` on the glossary and DAX Lab search fields, the kit's two free-text inputs.

### Fixed
- **"I have this now — clear it" did nothing visible.** The miss panel's own control called `renderLesson(id)` with a bare identifier instead of the lesson's number, so at click time it was `undefined`, the lookup found nothing and the renderer returned early. The miss was cleared in storage and the panel stayed on screen exactly as it was.
- **Reset left you in the middle of a lesson.** Both resets — the kit-wide one and the per-lesson one — cleared a hand-written list of keys that had drifted. Neither cleared the per-lesson stage, so "Reset" put your progress back to zero and left you on the Close card of a lesson that no longer counted as done; the kit-wide one also left `misses`, `cardsReviewed` and `unitReviewsDone` behind. Both now rebuild from a `DEFAULT_STATE` object with preferences listed in `RESET_KEEPS`, so a new progress key is covered the moment it is added rather than when someone remembers to name it. Two per-lesson resets became one.
- **A long DAX line pushed the whole page sideways on a phone.** The Fill drill's partial-formula block is `white-space:pre` with nothing to catch the overflow, so twelve of the drill screens scrolled the page horizontally at 375px. It scrolls inside itself now and wraps at narrow widths, the same treatment the Say It Out Loud block gets.
- **Most of the Say It Out Loud pieces were not on their line.** The block matches each piece against the code text to place it, and Power BI's worked examples align their equals signs — `Order Count   = COUNTROWS(Sales)` — while the piece is written with single spaces, so 38 of 177 pieces missed and dropped to the foot of the block, which is the one thing the layout exists to prevent. The match falls back to whitespace-insensitive: 81 pieces sat on their line before, 119 do now. The 58 still at the foot are Unit 0's, whose lines are definitions rather than parts of an expression, which is what that row is for.
- **The unfilled track of the home progress bars was invisible in light mode,** drawn in `--surf2`, which resolves to `#F5F7F8` there — the same value as the page background. The rail and the unit ring had already been moved to `--border`; the progress bars are now too.
- **`--dim` was used thirty times and defined nowhere,** so every one of those colours fell back to inherited body text instead of the muted grey they were asking for. It is aliased to `--muted` in both palettes.
- **Hints render as text a person can read.** The coach's reply is Markdown and it was going through `textContent`, so the one control you press because you are already stuck answered with a literal `**Hint:**`. It is escaped first and then given back bold, italic and inline code, in that order, so the fix cannot become an injection hole on a public page.
- **The stage bar printed "undefined"** as its position label for any stage index past the last one. The label is clamped now, which also clears the one `de-test.mjs` failure this kit had of its own.
- **The flashcard read both faces to a screen reader.** Both are in the DOM at all times and only a transform hides one, so the hidden face now carries `aria-hidden` and the flip moves it.
- Removed the pre-v2 lesson flow. All 39 lessons carry `parsons`, so the whole body below the renderer's early return was unreachable, and with it went `answerQuiz`, `retryQuiz` and `finishLesson`, which nothing else called. Dropped the dead `flagged` state key. Swept 10 CSS rules the conversion orphaned, and left the pre-existing ones — a dead Sprint Bar block and the old `.lesson-row` family — alone rather than bloating the diff.

### Evidence
Harness: `headless-test.mjs` 24 of 24 across all six kits; `de-test.mjs powerbi` 25 of 26, up from 24 of 26, the remaining failure a pre-existing harness limitation shared with Python, Stats and Tableau (it reads the literal `../guides/${g[0]}/` template out of the source and tries to resolve it as a path). Walked headlessly: 373 renders asserted — 234 lesson-stage renders (39 lessons × 6 stages), 26 guided-path steps, 36 standalone drill screens, all 9 views, 113 unit-review draws — each carrying the frame header, the skill strip, the stage bar and its directive, with no `undefined` in any output. Every `onclick` the kit renders on a lesson stage or a practice step was pressed, 1,952 of them, with zero `ReferenceError`s, and 117 stage-to-stage advances confirmed to actually move. All 12 Put-in-Order drills verified winnable. In a browser at localhost:4231, recorded every frame slot at each of the 17 steps of lesson 6, Orient through DAX Lab 11 of 11: back control top 84px, title top 156px, skill strip top 213px, stage bar top 268px, identical on all 17, dot count 17 throughout and never resetting. Both hand-offs round-tripped: crumb shown, surviving re-entry, dropped on leaving, resuming at the right position. Contrast on the dark Say It Out Loud block, transitions disabled before measuring: 18.51:1 for the code, 11.93:1 for the piece and 11.73:1 for its meaning, against a 4.5:1 requirement, identical in both themes. Ladder on an 18-character answer: 9 characters masked, then 4, then 0, with all four choices still live at the last rung. Keyboard upgrade reached 39 path nodes, 8 skill rows, 3 home tiles, 3 next-up rows, 20 DAX Lab rows, 4 ordering chips and the strip, and Enter on a chip moves it exactly once. No horizontal page scroll at 375px on any of 539 screens across both themes. Console clean.

---

## [3.4.0] — 2026-08-12 — Python gets the SQL prototype's flow

Second of five kits in the parity train. Groups A, C and E of the seventeen
SQL-only commits, plus the skill plumbing. The content passes come later.

Python arrived with half of this already built: it had a real per-lesson stage
index and rendered one stage at a time, which was Excel's single biggest job. The
work here was the path trim, the shared frame, and the help.

### Changed
- **Cards, Fix the Code, What's Wrong and Describe → Python come out of the lesson path.** All four are still whole features on the Practice tab, and Cards keeps its own tab as well; nothing was deleted. They came out because of what they did to the step *after* them. Every step the path keeps now has one shape: you produce a line of Python, you press one button, the check tells you if it is right. A card has no answer box and no check, "What's Wrong?" is a prose multiple-choice with no code in it, and Fix the Code asks you to find a fault rather than produce a line, so each one moved four of six machinery slots on the way in and four on the way out. Switching the machinery is a cost that buys no retention (Monsell 2003, Trends in Cognitive Sciences 7(3):134-140); switching the topic is what buys it, and the path still does that on every step. Measured across the whole path: **steps 104 → 29, machinery switches 60 → 11, distinct machineries 7 → 3.** For scale, SQL sits at 32 / 14 / 3 and Excel at 49 / 18 / 3. Lessons 102 and 103 leave the path, their only steps having been cards; `gotoNextLesson` already handled a lesson with no drills.
- **The unit-boundary review gets the same rule.** It was three cards then three drills, which put the largest format change in the run at a unit boundary, where the point is to mix topics and not formats. It is now four drills round-robined by type. 113 draws: 0 same-type adjacent pairs in every pool that held more than one type. The 38 that remain are all from early units whose surviving steps are `fills` and nothing else, where there is no second type to alternate with.
- **A lesson and its practice are one screen.** They were two differently-shaped pages in two different views — the lesson rendered into `#lessonContent`, the practice into `#drillContent`. Crossing the seam the title vanished, the unit tag vanished, the six-dot stage bar was replaced by a second pager in a different style, and the header controls changed. The title, skill strip, back control and stage bar now hold their exact position from the first stage of a lesson to the last drill of its practice, and the bar is one unbroken run of dots: six lesson stages then one per practice step, with practice drawn as rings so you can still see where the reading stops and the doing starts. The drill's own ask moves into the lesson's directive bar, said once in the slot the learner has been reading from since stage one. Guided mode only — opened standalone from the Practice tab, a drill is unchanged.
- **One stage key instead of two.** `S.v2Stage` held the real per-lesson index and `S.lessonStage` held a single `'intro'`/`'done'` string shared by every lesson, left over from the pre-v2 flow. The setter wrote both and only one was ever read. The string is gone, and it is dropped from any save that still carries it.
- **One ordering exercise.** The lesson Try stage and the Practice Parsons drill were two builds of the same interaction: different chip classes, different bookkeeping — the lesson moved DOM nodes, the drill rebuilt its pool from an index array — different pool labels, ↑ ↓ nudge controls on one and not the other, and two different checkers. Both now run on one component. What genuinely differs stays at the call site: a drill scaffolds after two misses and a lesson does not.
- **Each piece's meaning sits on the line of code it explains.** Say It Out Loud kept the code in the dark block and its explanations in a list underneath, so reading one meant holding the other in your head. Splitting things you have to use together across two places measurably costs learning (Chandler & Sweller 1992, British Journal of Educational Psychology 62(2):233-246), and the cost is worst where the parts interact, which is every link in a pandas chain (Sweller & Chandler 1994, Cognition and Instruction 12(3):185-233). One shared renderer replaces three drifted copies — the pre-v2 lesson body, the Worked Example stage and the home demo — and the home demo can no longer advertise a shape the kit does not have.
- **Build and Quick Check say whether you were right.** The explanation was byte-identical either way, so the only way to learn your own result was to notice which buttons appeared. Both now lead with the same two words, and each verdict carries a glyph as well as a colour.

### Added
- **Eight named skills, one per unit,** each written as something you could say out loud in an interview rather than as a topic label. The kit counted lessons and never said what finishing them buys you, so there was progress with nothing on the end of the sentence. A specific named goal beats "do your best" by a wide margin (Locke & Latham 2002, American Psychologist 57(9):705-717), and a big goal works when it splits into named sub-goals that say what a group of steps *achieves* (Catrambone 1998, J Experimental Psychology: General 127(4):355-376). Home leads with the target, Your Path heads each unit with its skill, and every lesson and practice step carries a strip saying which skill it feeds and how far it has come. Nothing new is stored; it reads the progress keys that already existed. This replaces "Skill Readiness", which reported four made-up groupings as bare percentages and never said what the percentage was of.
- **A unit boundary names the skill that just went ready** instead of only saying the unit is complete.
- **One help ladder across the kit.** The hint control had two rungs: the drill's hint, then the whole answer. Nothing, then everything. It now releases the answer in graded steps — the hint, half of it, three quarters, all of it — and never completes the action for you: even on the last rung the choices stay live and you still have to find and press the right one, because the pick is the rep. A wrong answer climbs one rung on its own, so help arrives when it is needed. Runs Fill in the Blank, Fix the Code, Describe → Python and the Parsons drill.
- **"Stuck? Show me a hint" gives a real hint from the lesson's own content,** with no key and no network. It used to answer "Add your Anthropic API key in Settings" at the exact moment someone had just failed. For an ordering puzzle it names the rule that decides the order — a line can only use names the lines above it have already created — and shows the worked example with each line's body blanked, which says how many steps there are without saying which piece is which. The AI coach is an optional second step for people who have a key, not the only step.
- **No branch out of a hint ends in a blocker.** The coach's no-key branch now names what is still on screen before it mentions what is not.
- **The Terminal is a proper path step.** It was a pointer that dropped you into the Terminal with no way back into the run you left. It now records where you were and carries a breadcrumb offering to continue the path, the same shape SQL's lab node has.
- **Keyboard reach.** Path nodes, ordering chips, skill rows, review rows and the resume card were divs with onclick and no role or tabindex. They get `role=button`, `tabindex=0`, Enter/Space and a focus ring from one MutationObserver watching the eight view containers, not from fifteen render sites. Real `<button>` elements are deliberately outside the selector: they already handle Enter, and a second handler would fire the click twice.
- **A stage advance starts at the top of the new stage.** The reset goes in the stage setter and deliberately not in the lesson renderer: the miss panel re-renders the lesson in place to clear one item, and yanking the page to the top for that would lose your spot for no reason.
- `autocomplete=off` on the glossary search and the Terminal editor, the kit's two free-text fields.

### Fixed
- **The Quick Check's forward button threw.** `v2QuizDone` ended in `setPyStage(lid5)` — an identifier that does not exist — so pressing Continue after answering the check raised a `ReferenceError`. The state work above it had already run, so the lesson was marked complete and the screen simply did not move. It now goes straight into practice when the lesson has any, and to the Close card when it does not.
- **Two Parsons drills could not be completed.** The checker concatenated the placed pieces and compared the result to the item's `formula` string. For Parsons 2 the pieces are missing a space and for Parsons 14 a newline, so no arrangement could ever match and neither drill could be finished. Both items carry an `ans` array — the pieces in the right order — which is correct for all fourteen, so the check is now on the order, which is also what the lesson's own ordering check compares.
- **Home threw on 24 of the 42 lessons.** The resume card read `intro` off the current lesson without checking, and only 18 lessons carry one; the other 24 carry `sub`. Opening the kit on any Unit 4-and-later lesson stopped the render mid-page.
- **The flashcard opened on the answer.** The Cards view put the definition on the front face and the term on the back, against its own styling. It opens on the term now, and the hidden face carries `aria-hidden`, so a screen reader no longer reads the answer with the prompt.
- **A long line of code pushed the whole page sideways on a phone.** The dark Say It Out Loud block was set to wrap at narrow widths, but the element actually carrying `white-space:pre` is the code row inside it, which kept overflowing. Both wrap now, and the block keeps `overflow-x:auto` so anything that still cannot wrap scrolls inside itself rather than moving the page.
- **The lesson progress bar's unfilled track was invisible in light mode,** drawn in `--surf2`, which resolves to `#F5F7F8` there — the same value as the page background. The rail and the unit ring had already been moved to `--border`; the progress bar and the drill dot rows are now too.
- **Hints render as text a person can read.** The coach's reply is Markdown and it was going through `textContent`, so the one control you press because you are already stuck answered with a literal `**Hint:**`. It is escaped first and then given back bold, italic and inline code, in that order, so the fix cannot become an injection hole on a public page.
- **Reset keeps your theme.** It deleted the whole storage key, which took the theme setting with it — a preference is not progress. Reset now rebuilds from a `DEFAULT_STATE` object with preferences listed in `RESET_KEEPS`, so a new progress key is covered the moment it is added rather than when someone remembers to name it.
- **The miss panel's "I have this now" re-rendered the wrong lesson** on the Close stage, where the current-lesson pointer has already moved on to the next one.
- **The stage bar printed "undefined"** as its position label for any stage index past the last one. The label is clamped now.
- Removed the pre-v2 lesson flow. All 42 lessons carry `parsons`, so the whole body below the renderer's early return was unreachable, and it read the lesson position as the `lessonStage` string that no longer exists. Two per-lesson resets became one. Swept 12 CSS rules the conversion orphaned.

### Evidence
Harness: `headless-test.mjs` 24 of 24 across all six kits; `de-test.mjs python` 25 of 26, the one failure a pre-existing harness limitation shared with Power BI, Stats and Tableau (it reads the literal `../guides/${g[0]}/` template out of the source and tries to resolve it as a path). Walked headlessly: 394 renders asserted — 252 lesson-stage renders (42 lessons × 6 stages), 29 guided-path steps, 70 standalone drill screens, all 6 views, 113 unit-review draws — each carrying the frame header, the skill strip, the stage bar and its directive, with no `undefined` in any output. In a browser at localhost:4231, recorded every frame slot at each of the ten steps of lesson 12, Orient through Order 10 of 10: back control top 84px, title top 150px, skill strip top 210px, stage bar top 265px, identical on all ten, dot count never resets. Contrast on the dark Say It Out Loud block, transitions disabled before measuring: 18.51:1 for the code, 11.93:1 for the piece and 11.73:1 for its meaning, against a 4.5:1 requirement, identical in both themes. Ladder on a 42-character answer: 20 characters masked, then 10, then 0, and all four choices still live at the last rung. Keyboard upgrade reached 42 path nodes, 8 skill rows, 4 ordering chips, the strip and the resume card, and Enter on a chip moves it exactly once. No horizontal page scroll at 375px on any view, any stage or any practice step, including the kit's widest 77-character code line. Console clean.

---

## [3.3.0] — 2026-08-11 — Excel gets the SQL prototype's flow

The SQL kit was the prototype. Its flow was worked out over seventeen commits and
this is the first of five kits to receive the structural half of that work.

### Changed
- **Cards, Fix the Formula, What's Wrong and Describe → Excel come out of the lesson path.** All four are still whole features on the Practice tab, and Cards keeps its own tab as well; nothing was deleted. They came out because of what they did to the step *after* them. Every step the path keeps now has one shape: you produce a formula, you press one button, the build tells you if it is right. A card has no answer box and no check, "What's Wrong?" is a prose multiple-choice with no formula in it, and Fix the Formula asks you to find a fault rather than produce a line, so each one moved four of six machinery slots on the way in and four on the way out. Switching the machinery is a cost that buys no retention (Monsell 2003, Trends in Cognitive Sciences 7(3):134-140); switching the topic is what buys it, and the path still does that on every step. Measured across the whole path: **steps 157 → 49, machinery switches 98 → 18, distinct machineries 7 → 3.** For scale, SQL before its own trim was 86 / 44 / 5.
- **The unit-boundary review gets the same rule.** It was three cards then three drills, which put the largest format change in the run at a unit boundary, where the point is to mix topics and not formats. It is now four drills round-robined by type. The old picker only guaranteed the first few items were distinct, which was fine with five types in the pool and gave runs like Order, Order, Order with two. 163 draws, no two same-type items in a row.
- **A lesson and its practice are one screen.** Crossing from a lesson into its practice, the title vanished, the unit tag vanished, the progress bar was replaced by a second pager in a different style and the header controls changed — the content changed and the machinery changed in the same moment. The title, skill strip, back control and stage bar now hold their exact position from the first stage of a lesson to the last drill of its practice, and the bar is one unbroken run of dots: six lesson stages then one per practice step, with practice drawn as rings so you can still see where the reading stops and the doing starts. The drill's own ask moves into the lesson's directive bar, said once in the slot the learner has been reading from since stage one. Guided mode only — opened standalone from the Practice tab, a drill is unchanged.
- **The six stages render one at a time.** They used to be emitted all at once and revealed by clearing `display:none`, which is why there was no stage bar to keep: a bar cannot say where you are when every stage is already on the page. Position is now a per-lesson index, so Resume returns you to the stage you left rather than the top of the lesson.
- **One ordering exercise.** The lesson Try stage and the Practice Parsons drill were two builds of the same interaction: different chip ids, different placement bookkeeping, one rebuilding its DOM on every tap and the other moving nodes, and no ↑ ↓ nudge on either. Both now run on one component, measured at 7 of 7 machinery slots identical. What genuinely differs stays at the call site: a drill scaffolds after two misses and a lesson does not. A wrong ordering no longer wipes itself after 900ms — the attempt you were about to look at is the one thing a wrong ordering is good for.
- **Each piece's meaning sits on the line of the formula it explains.** Say It Out Loud kept the formula in the dark block and its explanations in a list underneath, so reading one meant holding the other in your head. Splitting things you have to use together across two places measurably costs learning (Chandler & Sweller 1992, British Journal of Educational Psychology 62(2):233-246), and the cost is worst where the parts interact, which is every argument of a formula (Sweller & Chandler 1994, Cognition and Instruction 12(3):185-233). One shared renderer replaces the two drifted copies, and the home demo can no longer advertise a shape the kit does not have.
- **Build and Quick Check say whether you were right.** The explanation was byte-identical either way, so the only way to learn your own result was to notice which buttons appeared. Both now lead with the same two words, and each verdict carries a glyph as well as a colour.

### Added
- **Eleven named skills, one per unit,** each written as something you could say out loud in an interview rather than as a topic label. The kit counted lessons and never said what finishing them buys you, so there was progress with nothing on the end of the sentence. A specific named goal beats "do your best" by a wide margin (Locke & Latham 2002, American Psychologist 57(9):705-717), and a big goal works when it splits into named sub-goals that say what a group of steps *achieves* (Catrambone 1998, J Experimental Psychology: General 127(4):355-376). Home leads with the target, Your Path heads each unit with its skill, and every lesson and practice step carries a strip saying which skill it feeds and how far it has come. Nothing new is stored; it reads the progress keys that already existed. This replaces "Skill Readiness", which reported six made-up groupings as bare percentages and never said what the percentage was of.
- **A unit boundary names the skill that just went ready** instead of only saying the unit is complete.
- **One help ladder across the kit.** The hint control had two rungs: the lesson's hint, then the whole answer. Nothing, then everything. It now releases the answer in graded steps — the hint, half of it, three quarters, all of it — and never completes the action for you: even on the last rung the choices stay live and you still have to find and press the right one, because the pick is the rep. A wrong answer climbs one rung on its own, so help arrives when it is needed. Runs Fill in the Blank, Fix the Formula, Describe → Excel and the Parsons drill.
- **"Stuck? Show me a hint" gives a real hint from the lesson's own content,** with no key and no network. It used to answer "Connect your Anthropic account for personalized hints" at the exact moment someone had just failed. For an ordering puzzle it shows the shape of the finished formula with its arguments blanked, which says where the pieces go without saying which piece is which. The AI coach is an optional second step for people who have a key, not the only step.
- **No branch out of a hint ends in a blocker.** The coach's no-key branch now names what is still on screen before it mentions what is not.
- **Keyboard reach.** Home tiles, path nodes, ordering chips, skill rows, glossary entries, badge tiles, pivot field chips and workspace hotspots were divs with onclick and no role or tabindex. They get `role=button`, `tabindex=0`, Enter/Space and a focus ring from one MutationObserver watching the ten view containers, not from fifteen render sites. 121 controls at the widest screen, 0 missing.
- **A stage advance starts at the top of the new stage.** Answer something near the bottom of a long lesson, press Continue, and the next card arrived already scrolled past its own heading and its own directive. The reset goes in the stage setter and deliberately not in the lesson renderer: the miss panel re-renders the lesson in place to clear one item, and yanking the page to the top for that would lose your spot for no reason.

### Fixed
- **The progress ring's unfilled track was invisible in light mode.** It was drawn in `--surf2`, which resolves to `#F5F7F8` there — the same value as the page background. It is `--border` now: `#E4E7EA` on `#F5F7F8` in light, `#27272A` on `#09090B` in dark. Python has the same collision and is next in the train.
- **The flashcard opened on the answer.** The Cards view put the definition on the front face and the term on the back, against its own styling — the front is set in mono accent type for a term and the back in small white body copy for a definition. It opens on the term now, and the hidden face carries `aria-hidden`, so a screen reader no longer reads the answer with the prompt.
- **Home threw on any lesson from Unit 7 onward.** The resume card read `intro` off the current lesson without checking, and 23 of the 51 lessons carry none, so opening the kit on one of them stopped the render mid-page.
- **Hints render as text a person can read.** The coach's reply is Markdown and it was going through a bare escape, so the one control you press because you are already stuck answered with a literal `**Hint:**`. It is escaped first and then given back bold, italic and inline code, in that order, so the fix cannot become an injection hole on a public page. Three replacements deliberately, not a Markdown parser: three cannot smuggle a tag through, a parser might.
- **Reset keeps your theme.** It deleted the whole storage key, which took the theme setting with it — a preference is not progress. Reset now rebuilds from a `DEFAULT_STATE` object with preferences listed in `RESET_KEEPS`, so a new progress key is covered the moment it is added rather than when someone remembers to name it.
- **The miss panel's "I have this now" re-rendered the wrong lesson** on the Close stage, where the current-lesson pointer has already moved on to the next one.
- Removed the pre-v2 lesson flow. All 51 lessons have been `flow:'v2'` for months, so five functions and a branch of the renderer were unreachable, and they read the lesson position in a format that no longer exists.

### Evidence
Harness: `headless-test.mjs` 24 of 24 across all six kits. Walked headlessly: 306 lesson-stage renders (51 lessons × 6 stages), 49 guided-path steps, 118 standalone drill screens, all 10 views, 163 unit-review draws with 0 same-type adjacent pairs, no errors. In a browser at localhost:4231, recorded every frame slot at each of the twelve steps of lesson 5, Orient through Order 12 of 12: title top 150px, skill strip top 210px, stage bar top 265px, identical on all twelve, count never resets. The lesson Try stage and the Practice ordering drill match on all 7 machinery slots. Contrast on the dark Say It Out Loud block, transitions disabled before measuring: 18.51:1 for the code, 11.93:1 for the piece and 11.73:1 for its meaning, against a 4.5:1 requirement, identical in both themes. Ladder on a 42-character answer: 21 characters masked, then 10, then 0, and all three choices still live at the last rung. Scroll 900 → 0 across a stage advance and 400 → 365 across the in-place miss render. Console clean.

---

## [3.2.0] — 2026-08-11 — Python, Power BI, Tableau and Stats reach their guides too

### Added
- **The standing guide link now runs in four more kits.** SQL got it in 3.1.0. The other kits had no route from a lesson to the long-form guide behind it at all: the guides existed, but they were named only in the footer list at the bottom of the home page, which a learner mid-lesson never sees. Each kit now carries its own lesson-to-guide map and shows the link under every stage of a lesson and under every step of that lesson's practice.
- **Coverage, by kit.** Python 27 of 42 lessons, Power BI 31 of 39, Tableau 18 of 32, Stats 10 of 16. Every mapped lesson resolves to a guide that already exists on the site.
- **Unmapped lessons show nothing, deliberately.** A link that does not answer the question the learner arrived with is worse than no link, so a lesson with no honest match carries no row rather than being pointed at something adjacent. That is why Tableau's build-this-chart lessons are blank: the chart-choice guide answers which chart to pick, not how to build the one you already picked.
- **Labels match what each kit already calls the guide.** Where a kit's own footer names a guide, the lesson link uses that name word for word (clearest in Stats, whose footer already lists all seven of its guides). Shared guides across kits, the financial and profiling ones, carry the same label everywhere.

### Evidence
Verified in a browser against every kit: 210 lesson-stage renders in Python, 195 in Power BI, 160 in Tableau, 80 in Stats, 645 in total. Every mapped lesson shows exactly one guide link on all five stages, every unmapped lesson shows none, and every guide slug resolves to a real folder under `guides/`. Practice paths walked in all four: Python lesson 8 through nine steps, Power BI lesson 7 through eight, Tableau lesson 15 through three, Stats lesson 3 through five, each carrying its lesson's link. Mixed review shows no link, since it spans several lessons and has no single guide. Parse gate clean on all four files.

### Not included
Excel. Another session was editing `excel/index.html` while this shipped, and two sets of hands in one file is how work gets lost. Its map is the largest of the seven, 36 Excel guides against 50 lessons, and its lesson flow is the one that stacks every stage on a single scrolling page, so it needs its own placement call rather than a copy of this one. Chart Literacy and Forecasting have no staged lesson flow to hang the link on.

---

## [3.1.0] — 2026-08-11 — The full guide is reachable from every step

### Changed
- **The lesson's guide link now stands under every step of the lesson.** It used to sit in two places only: inside the "What this is" block on the opening stage, and on the Done card at the end. Standing on Try, Build or Check, the only route to the long version was to walk backwards through the stages to find it. The same link, in the same words, now sits under the card on Try, Build and Check, and under both practice steps as well. Counting the way the kit counts, that is all seven.
- **One link to one page, once.** A wrong answer already prints its own copy of the link right where the learner is reading, so the standing one steps aside rather than repeating the same destination two lines below it. Every step of a lesson shows exactly one route to the guide, never two.
- **It stays a link and never grows into a block.** The three-row "What this is" explainer is still the opening stage only. Support that carries a novice starts costing that same person once they know it (Kalyuga, Ayres, Chandler & Sweller 2003), and an offer taken on demand charges nothing to the learner who walks past it.
- **The label is the guide's own name, word for word,** matching the opening stage and the guide's own heading. A first-run test on 2026-08-11 landed on a page whose kit label, footer label and heading were three different names, and stopped to check it was the right page.

### Evidence
Verified on localhost:4201 by rendering all 48 lessons through all 5 stages, 240 renders: every stage shows exactly one guide link, every link resolves to that lesson's own guide, and all 48 lessons have a guide mapped. Walked lesson 8 (CASE & COALESCE) through both practice steps, `Fill · 6 of 7` and `Order · 7 of 7`, both carrying the link. Answered wrong on Try, on Build and on Quick Check: in all three the standing link gives way to the contextual one and the count stays at one. Console clean.

---

## [3.0.0] — 2026-08-11 — A lesson and its practice are one screen now

### Changed
- **Practice renders inside the lesson's own frame.** This is the half of the 2026-07-23 research pass that was parked at the time, and the last structural item from the 2026-08-03 sweep. Crossing from a lesson into its practice, the title used to vanish, the skill strip vanished, the five-dot stage bar was replaced by a second pager in a different style, and the header controls changed. The content changed and the machinery changed in the same moment, which is the switch cost the sweep measured right across the kit. The lesson title, the skill strip, the back control and the stage bar now hold their exact position from the first stage of a lesson through to the last drill of its practice.
- **One unbroken progress bar.** The five lesson stages and the practice steps are a single run of dots: `Example · 1 of 7` through `Order · 7 of 7`, with the practice dots drawn as rings so you can still see where the reading stops and the doing starts. Practice dots fill in green once that drill is done, read from the progress keys, so returning to a lesson shows what you have already worked. The lesson dots stay clickable from inside practice, which is a way back into the lesson that did not exist before.
- **The drill's ask moved into the lesson's directive bar.** In guided mode a drill used to print its own heading ("Put in Order") and its own prompt above a card, while the lesson said its ask in a pinned directive. Same job, two different slots. The directive bar now carries the step's ask and the drill drops its heading and prompt — said once, in the slot the learner has been reading from since the first stage. Opened standalone from the Practice tab, the drills are unchanged: there the heading is the only thing naming the exercise.
- **Mixed review keeps the same components.** It spans several lessons so it has no single title, and it says so — but in the same slots, with the same dot style and the same directive bar, rather than in a differently-shaped header.

### Fixed
- **Clicking a lesson dot from inside practice left the path live underneath.** Now that the bar runs unbroken through both, that click is reachable for the first time; `setSqlStage` clears the guided path the way `navigate` always has, so the next forward press does not jump back into it.

### Evidence
Disjointed material imposes extraneous cognitive load for no benefit (Paas, Renkl & Sweller 2003, *Educational Psychologist* 38(1):1-4), and the near-transfer gain from a worked example comes from a fast, low-friction move into practice rather than from more gating (Renkl, Atkinson, Maier & Staley 2002, *Instructional Science* 30:105-119; Reisslein et al. 2005/2007 on the expertise-reversal boundary).

Verified on localhost:4201 by walking lesson 1 from its first stage to its last drill and recording every frame slot at each step: title, skill strip, stage bar, dot count, back control and directive are identical across all seven, and the label counts 1 of 7 to 7 of 7 without resetting. The Close-stage button walks into practice in the same frame, the forward labels still name what is coming, the guided lab round trip still lands in the lab and returns to the exact path position, and the standalone drills still carry their own heading and prompt. 240 lesson renders, all 15 views, all 46 drill screens, every guided-path step, all 38 flashcards, console clean.

---

## [2.8.0] — 2026-08-11 — The longest answer is no longer the right one

### Fixed
- **The correct option was the giveaway.** Across the kit's 96 multiple-choice items, the correct answer was the single longest option in 56 of them, because the correct answer carried the reasoning ("the join fanned out — each order now appears once per promotion it matched, so revenue totals will be inflated") while the three distractors were bare assertions. A learner who always picked the longest option and never read the question scored 58%, against a 25% chance baseline, which inflated lesson completion and every skill count that reads off it. 29 items were outside the ~20% band the finding specified; all 29 are now inside it, and the count outside is **0**. Always-picking-longest now scores 48%, and what remains is items longer by a character or two rather than by double.

### How
The reasoning was not deleted, it was moved to where it already lived. Every one of these items has an `exp` field that is shown the instant the answer is committed, and in nearly every case the explanation already said the thing the option was over-explaining. So the option now states the claim and the explanation explains it — which is what each field was for. Where trimming alone was not enough, the short distractors were brought up to the same grammatical frame instead ("INNER JOIN" → "A plain INNER JOIN", "A chart" → "A chart of the results"). Two code items were fixed by giving a distractor plausible extra clauses rather than by shortening a query that has to be that long to be right.

One distractor written during this pass was replaced before it shipped: `CAST(COALESCE(amount, 0) AS DECIMAL(10,2))` is arguably defensible depending on whether "blank" means NULL or an empty string, and an item with two defensible answers is a worse problem than the length cue it was fixing. It became `COALESCE(CAST(amount AS INTEGER), 0)` — same shape as the correct answer, unambiguously wrong type.

Verified: 96 items, every one still has exactly four options, a valid answer index and no duplicate options; all 48 quiz stages and all 48 build stages driven to their correct answer in the browser and every one returns the verdict. 240 lesson renders, all views, all drills, every guided step, console clean.

---

## [2.7.0] — 2026-08-11 — The kit tells you your result, and a keyboard can reach it

### Fixed
- **Build and Check never said whether you were right.** The explanation sentence was byte-identical either way, so the only way to learn your own result was to notice which buttons had appeared underneath it. Both stages now lead with the same two words the Try stage uses: `✓ Correct` or `Not quite`. The `.correct` / `.wrong` option styling, which rendered nothing when the sweep measured it, now resolves — the Zinc & Sky tokens fixed that in the meantime — and each option also carries a ✓ or ✕ glyph, so the result never depends on seeing colour.
- **Keyboard and screen reader could not reach the kit's primary controls.** The home tiles, the Practice tiles, the ordering chips, the lab cards and all 52 path nodes were divs with `onclick` and `cursor:pointer`, `role=null`, `tabindex=null`. They now get `role="button"`, `tabindex="0"` and Enter/Space, plus a visible focus ring. Done with one MutationObserver on `#main` rather than at the fifteen render sites, so a clickable div added later cannot quietly reintroduce the gap. Verified: 68 controls across six types, 0 missing, focus lands, Enter and Space both fire.
- **A screen reader read the flashcard answer along with the prompt.** The back face was only rotated out of view, so "the clause that specifies which columns to return. SELECT." came in one breath and the retrieval practice was gone. The hidden face now carries `aria-hidden`, flipped in step with the card.
- **Two contradictory explanations of the review list, one screen apart.** Home said these were lessons you rated below "Have it"; the lesson said they were recorded automatically from what you missed. There is no rating control anywhere in the kit, so home was describing a feature that does not exist. Home now reads "Things you fumbled the first time", and the missed card states the first-attempt rule out loud and says that fixing it on the second go is how learning looks — the clean-run card already stated the rule from the other side. No rating language survives anywhere.

### Changed
- **Practice items no longer name their own topic above the problem.** Bug Hunt carried WHERE / SELECT / ORDER BY-LIMIT / COUNT / JOIN / GROUP BY as a heading, and Put in Order carried "Build a basic SELECT" and friends: 10 of 11 measured items did the hardest step for the learner before they had done anything. Working out which approach a problem needs is the whole reason interleaved practice beats blocked practice (Rohrer, Dedrick & Stershic 2015, *Journal of Educational Psychology* 107(3):900-908), so the badge was cancelling the benefit while the switch cost stayed. The topic is now the label of what was just practised: `✓ Correct · that was WHERE`. Verified 0 of 30 items name their topic up front.

### Checked, not changed
- **The auth forms are not in the accessibility tree.** The sweep reported 11 controls sitting ahead of `main` on every screen. Measured directly: the overlay is `display:none`, every control has a null `offsetParent`, and 0 of the 11 can take focus. `display:none` removes a subtree from the tab order and the accessibility tree both; the finding came from enumerating DOM nodes rather than focusable ones. No change made, and `assets/auth_modal.html` is shared by every kit so it would not have been a SQL-only edit anyway.
- **Reset does clear the review list.** An inbox note said it did not. Driven directly: after `resetProgress()`, `misses` and `flagged` are empty and both recall keys are gone. Already fixed by the DEFAULT_STATE rebuild.

Verified on localhost:4201: 240 lesson renders, all 15 views, all 46 drill screens, every guided-path step and all 38 flashcards render clean, console empty.

---

## [2.6.0] — 2026-08-11 — One ordering exercise, a hint that is actually a hint, and the next button back on screen

### Changed
- **The lesson Try stage and Practice "Put in Order" are now one component.** They were two builds of the same interaction: different chip classes, different id schemes, different data attributes, one with drag and one without, and the arrow-nudge controls written out twice. The 2026-08-03 sweep measured them as the kit's worst transition — the same problem, the same two chips, the same answer, built twice with 4 of 6 machinery slots different, all cost and no new content. Everything the learner touches now comes from `Ord`. What genuinely differs stays at the call site, because it is content and not machinery: a lesson does not scaffold and does not auto-advance, a drill does both. Net effect is roughly 90 lines of duplicated interaction code gone, and both surfaces gained what only one of them had — the lesson stage now has drag and named drop zones, the drill now shares the lesson's chip styling and its locked-chip treatment is a class rather than five inline styles.

### Fixed
- **"Stuck? Get a hint" answered "Add your Anthropic API key in Settings".** It appears exactly when a learner has just failed, so the one affordance offered at the moment of maximum frustration was a dead end. It now always gives a real hint built from the lesson's own content, with no key and no network: for an ordering puzzle it draws the clause-order strip, which says where the pieces go without saying which piece is which; for a multiple-choice miss it gives the lesson's "how you use it" line. Both then offer the worked example and the guide, which is the actual way out of being stuck. If a key IS set, the AI coach becomes an optional second step instead of the only one, and a failed call no longer dead-ends either.
- **The advance control was below the fold after every correct answer.** Measured at 7 of 7 Bug Hunt items: button top 748-750px against a 721px viewport, scrollY 0, no auto-scroll. A correct answer opens the explanation and the corrected query, which is the point, so the fix is not a shorter panel — it is bringing the next control into view once it exists. Now 7 of 7 visible, and the same fix covers all 16 Fill drills. It only scrolls when it has to, so a learner already looking at the button never gets the page moved under them, and in guided mode it targets the shell's bottom nav rather than a button the drill does not render.
- **The forward label was still inconsistent in three places** the last pass missed: "Next Bug", "All Done", and the drill "Next". All now use the one `Next: <what is coming>` shape.

### Note on the scroll
It uses an instant scroll, not a smooth one. Smooth scrolling needs animation frames and silently does nothing wherever they are throttled — verified directly: the instant call moved the page, the smooth call left `scrollY` at 0. A jump the learner asked for by pressing a button beats a glide that sometimes never happens. The first attempt at this fix used `requestAnimationFrame` and failed for the same reason.

Verified on localhost:4201 at 1280×721: 240 lesson renders, all 15 views, all 46 drill screens and every guided-path step clean, console empty. All 48 Try stages build a working ordering exercise with the right chip count. Both surfaces driven to a correct answer through the shared component, plus the two-stage scaffold on a miss (half locked, then full), locked chips confirmed to ignore taps and carry no arrows. Bug Hunt measured 0/7 before and 7/7 after by the same method the original finding used.

---

## [2.5.0] — 2026-08-11 — The Free Lab tells you what is in the database, and the kit stops renaming its own buttons

### Fixed
- **The Free Lab listed three table names and not one column name.** The 2026-08-03 real-test run named this the abandon point for an Excel-competent, code-nervous learner: the pre-filled query was the only one you could run, and "Practice anything" meant guessing a column and getting `Error: no such column` in red with no reassurance and no way back. There is now a schema panel read out of the database itself — every table, its row count, and every column with its type — and clicking a column types it into the query at the cursor, the way a desktop client does. It also turned out the lab was under-reporting itself: five tables are seeded and three were listed, so `products` and `sales` (180 rows) existed and nobody was told.
- **Every database error now says what to do next.** No such column names the real columns of the tables your query mentioned. No such table lists the tables that exist. No such function explains that this is SQLite in your browser and gives the SQLite spelling where there is one. A syntax error names the token it stopped at. All of them end the same way: nothing is broken, edit the query and run it again. The results region is `aria-live="polite"`, so a screen reader hears the outcome.
- **Clear left the old results on screen.** You got an empty editor above a full table belonging to a query that no longer existed.

### Changed
- **One vocabulary.** The kit had five labels for "go forward" and eight wordings for "correct" inside one product. Forward is now always `Next: <what is coming>`, success is always `✓ Correct`, emptying the box is always Clear (was Clear / Reset / Reset), revealing is always "Show answer" (was Show Answer / Show answer), and retrying is always "Try again".
- **The forward label says what it leads to.** "Next: put it in order", "Next: find the bug", "Next: recall it from memory". Nothing on any screen used to say what KIND of exercise was coming, so every advance was a small surprise. The 08-03 sweep called this the cheapest fix in it (Monsell 2003, *Trends in Cognitive Sciences* 7(3):134-140: preparation reduces switch cost, though it never removes it).
- **The two ordering exercises now use the same words.** The sweep's worst measured transition was the lesson Try stage and Practice "Put in Order": the same problem, the same two chips, the same answer, built twice with 4 of 6 machinery slots different. Three of the four were wording (pool label, answer label, check-button casing) and are now identical in both places. The fourth, one shared component, is a bigger job and is still open.

### Note
`finishLesson()` and the legacy body of `renderLesson()` still carry the old wording. Both are dead code — all 48 lessons have `parsons` and therefore route through `v2SqlBody` — and were deliberately left alone, per the 2026-07-23 finding.

Verified on localhost:4201: 240 lesson renders, all 15 views, all 46 drill screens and every guided-path step render clean. Five Free Lab error paths driven by hand and each returns real recovery advice; a column click inserts at the cursor; Clear empties both panes.

---

## [2.4.0] — 2026-08-11 — Ten named skills, and the labs become choices instead of a tab bar

### Added
- **The kit now says what you are making progress toward.** It counted lessons and never named a target, so there was progress with nothing on the end of the sentence. There are ten skills now, one per unit, each written as something you could say out loud in an interview ("Combine two tables", "Turn a business question into a metric") rather than as a topic label. Home leads with the target sentence, ten pips and every skill with its state; Your Path heads each unit with its skill; and every lesson and lab carries a one-line strip saying which skill it feeds and how far that skill has come.
- **A skill strip on every lesson.** `Skill 4/10 · Combine two tables · 2 of 4`. This is where the variation between screens comes from: lesson 12 does not look like lesson 3 because eleven more things are done, not because a different picture loaded. Nothing new is stored — it reads `doneLessons`, `doneFills`, `doneBugs` and `doneParsons`, all of which already existed.
- **A lab picker.** Landing on Lab now shows the seven labs as cards you can read and choose between: what you actually do in there, what it leans on, and how far through it you are. A lab that leans on an unfinished skill says which skill and how many lessons are left, but nothing is locked.

### Changed
- **The seven-lab tab bar is gone.** It was rendered at the top of all seven lab screens, scrolled sideways at Mike's window width, and sat under a pill explaining that it was a control. Each lab now opens on its own with one way back to the picker and the skill it exercises. Deep links are untouched: `LESSON_LABS` still drops a learner straight into the JOIN or Aggregation lab mid-path, and `_labReturn` still carries them back to the exact path position (both directions verified).
- **The end of a unit no longer pushes you into a lab.** It used to name the capstone and offer "Make it stick". It now names the skill that just went ready, counts your skills, and recommends SQL Drill for reps if you want them — labs are somewhere you choose from the picker, not somewhere a lesson hands you off to at the end.
- **Home carried three overlapping progress readouts** (a "Skill Readiness" card of five invented groupings as bare percentages, per-unit bars, and the Learn tile). It carries one now, and that one says what the progress is of.

### Fixed
- **The Date & Time Lab preview query could not run.** Its four tasks and its "Open in Free Lab" sample were written in MySQL (`DATE_FORMAT`, `DATE_SUB`, `CURDATE`, `DATEDIFF`) against a SQLite engine, so two clicks from a clean page, with no typing, the learner was told `no such function`. Rewritten to `strftime` and `julianday`. Caught by the 2026-07-28 real-test sweep and still live until now.
- **The nav highlighted the wrong tab.** `.nav-btn` starts with the "All Kits" button, so the index map was off by one and Home lit up All Kits.
- **The Make-It-Stick badge counted finishing a unit**, not running the unit lab, because the boundary card was using `unitLabsDone` as its shown-once flag. The card has its own `unitEndSeen` flag now.

### Evidence
A specific named goal beats "do your best" by a wide margin (Locke & Latham 2002, *American Psychologist* 57(9):705-717), and a large goal works when it splits into sub-goals labelled by what they achieve rather than what they cover (Catrambone 1998, *Journal of Experimental Psychology: General* 127(4):355-376). The nearest unfinished skill is the one put on screen because effort rises as a goal gets visibly nearer (Kivetz, Urminsky & Zheng 2006, *Journal of Marketing Research* 43(1):39-58). Nothing is awarded unearned and the bar starts at zero, since visible unearned progress buys nothing (Nunes & Dreze 2006, *Journal of Consumer Research* 32(4):504-512). No scenery, mascots or ambient art was added: interesting-but-irrelevant pictures measurably reduce learning (Rey 2012, *Educational Research Review* 7(3):216-237; Sundararajan & Adesope 2020, *Educational Psychology Review* 32:707-734), so every mark added here carries state. No streak pressure and no loss language was introduced — the 2026-08-03 real-test sweep recorded their absence as a clean pass worth not regressing.

Verified on localhost:4201: 48 lessons × 5 stages = 240 renders with zero errors, all 15 views and all 46 drill screens clean, console empty, nav-active correct across seven views, and the guided-path lab round trip lands in the lab and returns to the exact path position.

---

## [2.3.0] — 2026-08-11 — Every lesson now opens by saying what the thing is

### Added
- **The "What this is" block is on all 48 lessons.** It was on 7. The other 41 were written to the same three-row shape: what it is, how you use it and where it goes, and one ordinary-life comparison. Mike singled the format out as "great concise info" when he read the first ones, which is the whole reason it got finished rather than left as a Unit 0 flourish. The three rows sit above the directive on the Worked Example stage, so the first thing on the card is a plain sentence and not a story about a manager.
- **The clause strip is now on 47 of the 48.** Where the lesson really is about a clause position, it is a real query's clause order with this lesson's keyword lit up (`SELECT › FROM › WHERE › GROUP BY › **HAVING**`), so "it goes straight after GROUP BY" is shown and not only said. Where the lesson is a concept rather than a position, it is a short workflow strip instead: the migration pipeline for all eight of Unit 5 (`Profile › Cleanse › **Map** › Load › Reconcile`), the P&L cascade for 701, `Rank › **Accumulate** › Cross 80%` for Pareto. Temp Tables vs Views is the one lesson with no strip, because a lesson that compares two tools has no single position to point at and a made-up strip would be decoration.

### Notes on the writing
Plain words, one idea per sentence, and the analogy row carries no SQL vocabulary at all, which is the constraint that makes it worth reading. Nothing new was invented for these: each block was written off the lesson's own worked example, so the strip matches the query directly underneath it. Guide links were left to fall back to the `LESSON_GUIDE` map rather than being set per lesson, so there is still one place to change a guide slug, and the five Unit 7 lessons with no honest guide match still show no link.

Grounded in the same evidence as the original block: signalling raises comprehension and transfer (Richter, Scheiter & Eitel 2016, *Educational Research Review* 17:19-36), with the largest effect for low prior knowledge, and nothing decorative was added, because interesting-but-irrelevant graphics measurably reduce learning (Rey 2012; Sundararajan & Adesope 2020).

Verified on localhost:4201: all 48 lessons walked at stage 0, 48 of 48 render three filled rows, 47 strips each with exactly one highlighted chip, console clean and no errors thrown. Both themes resolve real accent tokens on the highlighted chip. No horizontal overflow on any of the 48 at 375px.

---

## [2.2.1] — 2026-08-11 — A new card starts at the top of itself, and the browser stops offering the answers

### Fixed
- **A lesson stage advance kept your scroll position.** Answer something near the bottom of a long lesson, press Continue, and the next card loaded already scrolled past its own heading and its own directive, which are the two things that say what you are now being asked to do. `navigate()` and `renderGuidedStep()` already reset scroll; `setSqlStage()` was the one path through the kit that did not. Deliberately not put inside `renderLesson()`: the miss panel re-renders the lesson in place to clear an item, and that must keep your spot (verified: it does).
- **The browser was autofilling answers into Fill in the Blank on click.** Not the page, which stopped prefilling earlier the same day. Chrome's saved-form history keys its suggestions on a field's name/id signature and ignores `autocomplete="off"` for that feature, so the attribute already on the input did nothing. The input now takes a name that changes on every render, so there is no history to offer it, plus `type="search"` and the LastPass/1Password opt-out attributes. WebKit's search clear-cross is suppressed in CSS. Rejected `readonly`-until-focus: it breaks keyboard and screen-reader users to solve a cosmetic problem.

Verified on localhost:4201: the field name changes between two renders of the same drill, scroll goes 900 to 0 across a stage advance and stays put across an in-place miss-panel render, 240 lesson-stage renders with no errors, console clean.

---

## [2.2.0] — 2026-08-11 — Unit 0 is orientation, results tables are back on, and the two adverts earn their space

### Changed
- **Unit 0 is now orientation only**, per Mike: "unit 0 should simply be what is sql, how is it used, why learn it, what to expect from the rest of the kit." New lesson 100, *What SQL Is, and Why It Is Worth Your Time*, opens the kit. **Set Up a SQL Database moved out of Unit 0 to a new closing Unit 9, "Put It On Your Own Data."** Putting an install job at step two was a wall in front of a beginner who had not yet written a query; it belongs at the end, when there is finally something worth querying. Its story and close text were rewritten for the new position. 48 lessons, ten units.
- **Every lesson's result table is on.** 46 tables had been authored, shipped and gated behind `show:true` since 2026-08-03, so not one of them had ever rendered. Mike: "every query built in any card should show a results table, those query results are where it really sticks." `show:false` still suppresses one explicitly; absent now means show. All 48 lessons render a visual panel on the Example stage.
- **The kit-page About block is now the guide list only.** Mike wanted the reference links kept and the "About this kit" prose gone. Stated cost: that prose was the 738-2,305 readable characters that took these sixteen URLs off ~250 each, so the pages are much thinner to a crawler again. `h`, `p` and `units` stay in the generator, unused, so it is one edit to put back. The landing-only toggle from 2.1.1 came out with the prose it was written for.

### Added
- **The "What this is" block is signalled instead of being three grey sentences.** Mike read it, called the writing good, and glossed straight over it, which is a formatting failure. Each of the three facts now gets its own icon, an uppercase label above the sentence rather than run into it, and the analogy row is tinted amber and italic because it is the one row that is not literally true. A new **clause strip** shows where the lesson's keyword sits in a real query (`SELECT › FROM › **WHERE** › ORDER BY`), so "it goes after FROM" is shown rather than only said. Grounded in Richter, Scheiter & Eitel (2016, *Educational Research Review* 17:19-36): signalling raises comprehension and transfer (r = .17) and the effect is largest for low prior knowledge. Deliberately not decorative: Rey (2012) and Sundararajan & Adesope (2020) both find interesting-but-irrelevant pictures measurably reduce learning, so every mark here carries information.
- Explain blocks added to lessons 100, 101, 104, 3 and 105. **Still only 7 of 48 lessons have one** — the remaining 41 are the next content job.
- **The book card now shows a page out of the book** instead of an empty banner: a real line the book covers plus the plain-words read-out that is the format being sold, styled as a torn-out page with a folded corner and a page number. Nine samples, one per title. Shaped as content rather than as an advert on purpose: readers look past anything in an ad-shaped slot even when it holds what they were looking for (Benway 1998, *Proc. Human Factors & Ergonomics Society* 42(5):463-467), so making it more banner-like would have made it less read.

### Fixed
- Lesson 101 promised "next: the grain", which is in Unit 2. It now hands off to the first real query.
- The SQL slice of the hub search index was regenerated from the shipped page (47 to 48 lessons) and the `?v=` cache buster bumped to 8.

Verified on localhost:4201: all 48 lessons render at all 5 stages with zero errors and all 48 show a visual panel; both themes read correct tokens; the book card stacks at 375px with no horizontal scroll; console clean.

---

## [2.1.1] — 2026-08-11 — The About block belongs to the landing screen, not every screen

### Fixed
- **The generated "About this kit" section sat under every screen in all sixteen kit pages.** It lives at the end of `<body>`, outside each app's container, which is what makes it crawler-visible but also meant it survived every re-render and appeared under lessons, drills, flashcards and settings. `tools/build-kit-seo.py` now emits a small toggle with the block: it hides once the visitor navigates off the landing screen and comes back when they return. Four shells, checked in order until one matches: `.view.active` (stats, tableau, chart-literacy, forecasting, interview), `currentView` (sql, powerbi), `VIEW.name` (projects), `state.view` (final and the five cert kits). Pages with none of them (viz, simulator) have no second screen, so they keep it up.
- Not a hiding trick: the section ships with no `hidden` attribute, so the page as fetched shows it to a crawler, to a JS-disabled visitor, and to a person arriving for the first time. Readable-text counts are unchanged on all sixteen pages.

Verified on localhost:4201 by driving all four shell families: SQL hides across nine screens and returns on home, Stats follows `view-home`, Project Studio follows `startProject()`, the Tableau cert kit follows `state.view` rather than the hash, Viz Drill stays up through its rungs. All inline scripts parse; console clean.

---

## [2.1.0] — 2026-08-11 — Drills stop showing the answer, PrepLoop stops being a door, and lessons link their guide

### Fixed
- **Fill in the Blank opened with the answer already typed in the box** on any drill you had cleared before, and Bug Hunt opened with the correct choice highlighted and every button disabled. A retrieval drill that shows the answer before it asks the question is not a drill. Both now re-open live and empty, exactly as they did the first time; the ✓ in the header row is what tells a returning learner they have been here. SQL kit only for now: the typed fill is SQL-only, and the Bug Hunt pattern also exists in Power BI and Stats.

### Removed
- **PrepLoop is no longer a door into the suite.** It led the hub grid as a full-width banner and was named in the hero and in every kit's review-list copy. It wrapped the kits in its own timer, iframe and path, so a learner entering through it never got the kit's own flow. The app stays live at `michaelnocito.github.io/prep-loop/`; the framed-mode support inside the kits (auth suppression, `#lesson-<id>-restart`) is untouched, so anyone still using it is not broken.

### Added
- **Every SQL lesson now names the guide behind it.** `LESSON_GUIDE` maps 43 of the 47 lessons onto a page under `/guides/`, and drills inherit their lesson's guide by inverting `LESSON_DRILLS`, so there is no second map to keep in sync. Links appear in two kinds of moment only: under a wrong answer (Quick Check, Build It, third miss on a fill, second wrong tap on a bug) and on the Done card. Never in the directive, never in the worked example, never above an unanswered question. Every link opens in a new tab so the kit keeps its stage and scroll position.
- Four Unit 7 lessons (Margins, Liquidity & Leverage, NPV, Unit Economics) deliberately have no link: there is no finance guide to point at yet, and a filler link teaches people these links do not pay off. That is a guides-backlog gap, not a bug.

Verified on localhost:4201: all inline scripts parse, all 30 guide URLs return 200 from the kit path, both themes read correct tokens, console clean.

---

## [2.0.0] — 2026-07-30 — The paywall is gone; every lesson is free

### Removed
- **The All-Access Pass, the freemium plan, and the August 1 launch.** Decision: Mike, 2026-07-30. There is no paywall and there will not be one. Deleted `assets/apk-pass.js` (gate, unlock code `PREP-PASS-2026`, badges, celebration toast), the `<script>` tags that loaded it in the hub and in SQL/Excel/Python/Power BI/Final Exam, the `isPremiumLesson`/`isLockedLesson` checks and the locked-lesson render branches, the "Redeem Code" panels in every kit's Settings, the hub promo-code block, and the Final Exam's whole-kit gate.
- The Buy Me a Coffee Pass covers (`assets/cover-all-access-pass-*`).
- `HANDOFF-all-access-pass.md`, and the two forward-looking paywall items in `ROADMAP.md` (August premium gap analysis, server-side entitlement enforcement) are marked cancelled so no future session rebuilds them.

### Changed
- `terms.html` is now **Terms of Use**, not Terms of Sale: the "What you're buying", "Price", "How access works", "Refunds" and "Payments" sections are gone, replaced by a statement that everything is open and nothing is sold here.
- `privacy.html` drops the payment-information paragraph.
- Progress-sync key exclusion lists no longer reference the dead `apk-pass` key.

**Major bump** because the product's access model changed. Verified: all inline scripts parse; `render-smoke` 13/13 clean; `de-test` 121 passed / 5 failed and `headless-test` 24/0, both identical to the pre-change baseline (the 5 are pre-existing).

---

## [1.178.0] — 2026-07-29 — Three new guides, and the hub links to guides again

### Added
- `guides/sql-group-by-having/` — GROUP BY and HAVING. Grain after grouping,
  the legal-column rule, clause evaluation order, and the HAVING floor. Worked
  on the 82,956-game catalogue: without a floor the top-rated genre is
  Accounting, on a sample of eleven.
- `guides/sql-ctes/` — CTEs as named, countable steps. The real four-step
  definition behind the 175-game hidden-gems list (82,956 → 10,507 → 3,454 → 663).
- `guides/tableau-relationships/` — what the noodle does, why a related table
  stops inflating totals, where joins and unions moved to, and what the
  cardinality and referential-integrity settings actually promise. Verified
  against Tableau'''s own Relate your data documentation.

### Fixed
- The hub page linked to `guides/` nowhere at all. Added a How-to guides group
  to the Other ways to learn card, with the index plus four direct entries.

### Changed
- All 21 existing guides now cross-link the three new ones in their footers.
- `sitemap.xml` and `guides/index.html` updated.

---

## [1.177.0] — 2026-07-27 — P4: quick recall leaves the lesson

Playtest triage 2026-07-27. Mike: "Remove quick recall, they can go to the mistake
auto tracker and review… remove both, we are autotracking mistakes now."

Two of the three things he asked for were already true, which made this a small
change rather than a rework:

- **The confidence rater was already gone** from all 6 kits — only the boot-time
  migration that deletes `state.confidence` remains.
- **The recall queue already runs on auto-recorded misses.** `recordMiss()` writes
  every wrong cue to `state.misses`, and `_queueRecalls()` only schedules a lesson's
  cues when that lesson actually has misses. Nothing self-rated feeds it.

What changed (excel · sql · python · powerbi · tableau · stats):

- **The recall cards no longer appear inside a lesson.** The inline `#v2-recalls`
  host is gone from the lesson body.
- **Opening a lesson no longer consumes the queue.** `_dequeueRecalls()` used to pull
  everything due at that position out of storage so it could render mid-lesson;
  with nothing rendering it, those entries would have been silently destroyed.
  It is deleted, and `_pendingRecalls` starts empty in the lesson flow.
- **Recalls have exactly one home: the Review view.** `_recallsHTML()` used to pick
  between the lesson host and the review host — a fiddly bit of code that existed
  only to stop a stale lesson host stealing the render — and now just resolves
  `#review-recalls`.

Unchanged on purpose: `recordMiss`, `state.misses`, the `*-recalls` queue, the
"Got it now" clear, and the wins counter. PrepLoop's auto miss list reads the same
storage key and needed no change.

Private headless suite (`apk-headless/de-test.mjs`): the recall block asserted the
old behaviour, so it was rewritten to the new contract (a miss queues +1/+3/+7 ·
opening the due lesson does NOT consume the queue · no card in the lesson · the card
renders in Review). Also un-stuck a stale check asserting the presence of the
retrieval-honesty line Mike had removed back on 2026-07-21. **116 → 121 passing;
the 5 remaining failures are pre-existing and unrelated** (an 'undefined' leak in the
Close stage of python/powerbi/tableau/stats, and a missing chart eyebrow on SQL L105).

## [1.176.0] — 2026-07-22 — T4: the "white screen delay" on a right answer was the page collapsing

Playtest T4 (Tableau, 2026-07-21): "on mobile when you get an answer right or
wrong there's a weird kind of white screen delay before the congratulatory or
correction screen."

- **Cause: `celebrate()` put the full-screen overlay class on `<body>`.** Tableau
  ships a dedicated `<div id="flash">` for the celebration tint, and `.flash` is
  written for it — `position:fixed; inset:0; opacity:0`. Tableau's `celebrate()`
  ignored that div and did `document.body.classList.add('flash')` for 600ms, so on
  every correct answer the **whole page** was pinned to the viewport: measured live
  at 375px, `document.scrollHeight` collapsed **2892px → 812px**, `<body>` went
  `static → fixed`, and the scroll position was thrown from 400 **to 0 and never
  restored**. Everything below the fold blanked out and you were dumped at the top.
  That is the "white screen delay."
- **Fix:** tint the `#flash` overlay div instead, the same way Excel does. Verified
  at 375px: body stays `static`, document height holds at 2892, scroll position is
  preserved through the celebration, and the overlay resolves to its intended
  subtle `opacity:.08` cyan wash.
- **Bonus:** the lesson-complete handler does `scrollTo({top:0,behavior:'smooth'})`
  to land you on the completion card. The bug had already yanked scroll to 0, so
  that smooth scroll had nothing to animate. It now works as designed.
- **Tableau-only** — verified, not assumed. Excel and Python already tint the
  `#flash` div; Stats scopes its tint to `body.flash::after` (a pseudo-element, no
  layout effect); SQL and Power BI have no flash at all. The wrong-answer path was
  never affected either: only the `gold` (correct) branch ever added the class.

## [1.175.0] — 2026-07-22 — T6 + S1: recall answers that don't rot, and a reset that clears the review list

Both were filed as "probably a stale deploy." Neither was. With the deploy
confirmed current (v1.174.0), both reproduced and both were real code bugs.

- **[T6] Tableau recall cards showed no answers while Excel's did.** Cause:
  `_queueRecalls()` stores a **snapshot** of the cue objects (`cues: l.reinforces`)
  at the moment a lesson is visited. Cues queued before a kit's answers were
  authored are bare strings, and a snapshot can never gain an answer — so those
  cards revealed "this one predates stored answers" forever. Tableau's answers
  landed in v1.164.0, later than Excel's, so Mike's older Tableau queue was full
  of string-only entries. `_recallsHTML()` now resolves cues from the lesson's
  **current** `reinforces` via the entry's `srcId`, falling back to the snapshot
  only if that lesson no longer exists. Fixed in all 6 lesson kits. The
  "predates stored answers" note now only appears for genuinely orphaned entries.
- **[S1] "Reset all kits" didn't clear the review list.** Cause: the reset key
  list was hand-maintained per kit and had drifted badly — **Tableau and Stats
  listed no recall keys at all**, Excel listed only its own, Python listed three
  kits'. So a reset wiped lesson progress and left the recall queue standing.
  Replaced the hand list with a prefix sweep over every kit's key family
  (`*-recalls`, `*-recall-wins`, `*-last-visit`, `*-streak`). SQL and Power BI
  have no "Reset all kits" button — their own `resetProgress()` was already
  correct, so they were left alone.
  **A reset still never touches `apk-pass` (a purchase), `apk-coach-key`, or
  `sim2-apikey`** — explicitly guarded and verified.
- Verified: a seeded legacy string-only queue now reveals real answers in Tableau
  and Excel; reset clears all six kits' recall keys with the purchase and both API
  keys intact, and the Review view renders its empty state. Console clean.

## [1.174.0] — 2026-07-22 — S3 blocker: mobile tap-to-order, and placed lines you can move

Playtest S3 (SQL kit, 2026-07-20): "tap to add on mobile is adding the tap
backwards… the second appears above the first."

- **Root cause found — and it was NOT the tap order.** Every kit already appended
  taps in order; verified live before changing anything. The reversal came from
  `scaffoldParsons()` in the **SQL practice drill only**: after a wrong check it
  (a) restacked the two columns so the answer jumped *above* the pool mid-exercise,
  and (b) pulled the learner's placed lines back to the pool to seat the correct
  first half. Together those made a second tap look like it had leapfrogged the
  first. The restack is removed; the column order now holds for the whole exercise.
- **Placed pieces are movable** (Mike: "I'm not sure if we can put them movable").
  Every tap-to-order surface gained ↑ ↓ nudge buttons on placed pieces — 36px tall,
  disabled at the ends, and they don't eject the piece. Fixing one line out of
  order is now one tap instead of clearing the answer and re-tapping everything.
  Surfaces: the in-lesson Try It stage in **sql · python · powerbi · tableau ·
  stats**, plus the standalone practice drills in **sql** and **tableau** (7 total).
- **Touch-accurate copy**: the SQL scaffold message said "Drag the rest into
  order" — impossible on a phone. Now names tapping and the ↑ ↓ controls.
- **Tableau practice drill stacks on mobile**: its bank/answer grid was a hard
  `1fr 1fr`, giving two ~140px columns of code at 375px. Single column under 600px.
- Excel is unaffected — it has no tap-to-order surface.
- Verified at 375px and 1280px on every changed surface: tap order top-to-bottom,
  nudge swaps without losing a piece, ends disabled, pool pieces carry no controls,
  locked scaffold lines stay locked, desktop columns unchanged, console clean.

## [1.173.0] — 2026-07-21 — State the growing-premium promise explicitly

- `terms.html`: new paragraph under "What you're buying" — premium modules added
  after purchase are included at no extra charge, and nothing already paid for gets
  moved behind a second purchase. Makes the one-time price defensible over time.
- `assets/apk-pass.js`: gate blurb (both modes) now says the premium layer keeps
  growing **and everything added later is included at no extra cost**.

## [1.172.0] — 2026-07-21 — Access never expires: the 1-year cap is gone

The 1-year window was a subscription-era leftover and contradicted "pay once."
It was not only copy — `apk-pass.js` genuinely re-locked premium 365 days after redeem.

- `assets/apk-pass.js`: removed `YEAR_MS` and every expiry check. `unlock()` now
  clears the legacy `apk-pass-exp` key, and `isUnlocked()`/`hasRedeemed()` ignore it,
  so anyone who redeemed under the old model keeps access permanently instead of
  being locked out. Do not reintroduce an expiry check.
- Gate copy: "for your first year" → "once · no subscription"; strike line →
  "Pay once, keep it — nothing renews"; buy buttons → "$5.55 once" / "$11.11 once". (Superseded: there is no paid pass. Everything is free.)
- `terms.html`: all three "one year" statements → permanent; Last-updated bumped.
- Verified in-browser: a simulated buyer with an EXPIRED legacy `apk-pass-exp`
  still reads as a member; unlock clears the stale key; zero "year" left in the
  gate HTML or on the terms page; console clean.

## [1.171.0] — 2026-07-21 — Pricing model: launch price is $11.11 ONE-TIME, not monthly (superseded, no paid pass)

- Decision (Mike, 2026-07-21, research-backed): no subscription. Interview prep is an
  episodic need (BLS median job search 11 weeks; education subscriptions churn worst;
  the closest competitors sell one-time passes), so the launch price becomes
  **$11.11 once for a year of access** instead of $11.11/month.
- `assets/apk-pass.js`: LAUNCH_PRICE + gate strike-line + live buy-button label +
  unlock-toast copy; header comment records the rationale.
- `terms.html`: launch pricing paragraph now says one-time, nothing renews.
- Founding rate unchanged: $5.55 for the first year, until launch.

## [1.170.0] — 2026-07-21 — Premium catalog copy matches what is actually gated

- Decision (Mike, 2026-07-21): SQL Dry Run and Spreadsheet Archaeology are games, stay
  free, and are marketed only — never wired to the pass gate. Excel Dry Run same.
- Gate card (`assets/apk-pass.js`), `terms.html`, and the hub coming-soon banner no
  longer promise "mock-exam practice" or "the analyst job-sim" as premium; the pass now
  sells exactly what the gate covers: the 4 interview tracks + the final exam + future
  advanced modules.

## [1.169.0] — 2026-07-19 — Brand Wave 1b: 15 inline-orange pages → Zinc & Sky
Portfolio brand-migration epic, wave 1b. The last Grain-orange surfaces in the
monorepo: `guides/index.html` + the 12 guide subpages + `privacy.html` +
`terms.html`. Unlike the kit pages, these inline their own light-only `:root`
(no grain.css/zinc-sky.css link), so the one-line link trick did not apply.

### Changed
- Fixed find-and-replace of the byte-identical Grain-orange palette across all 15
  files: bg `#FAF3EC→#F5F7F8`, ink `#3D1A0F→#09090B`, muted `#6E4A33→#52525B`,
  accent `#C5511F→#0E7490` (deep cyan), border `#E68A66→#E4E7EA`, warm callout
  `#F8D8C6→#E0F2F7`, panel `#F3E2D4→#F1F3F5`, dark code block `#2E1608→#18181B`,
  light-on-dark text `#FFE7D6→#F5F7F8`. White cards unchanged.
- Verified: zero orange hex remnants across the 15; live at localhost:4201 the
  page bg is zinc, links render cyan `#0E7490`, and the dark `pre` code block
  (`#18181B`) keeps readable light text (`#F5F7F8`). Console clean.
- **The entire analyst-prep-kit monorepo is now on Zinc & Sky.**

## [1.168.0] — 2026-07-18 — Brand Wave 1a: 6 remaining kit pages → Zinc & Sky
Portfolio brand-migration epic, wave 1 (launch-funnel surfaces). These six were
the last Grain-orange pages inside the monorepo.

### Changed
- Added the `zinc-sky.css` link (after `grain.css`) to: **interview, final,
  simulator, projects, excel-cert, powerbi-cert**. Same one-line mechanism the
  other kits already use — re-points the Grain primitive ramps, no markup change.
- Verified live at localhost on all six: `--clay-500` (light accent) resolves to
  deep-cyan `#0E7490` (was clay `#C5511F`), `--clay-400` (dark accent) to
  electric-sky `#38BDF8`, `--stone-900` dark bg `#09090B`. Both themes, console
  clean. The whole analyst-prep-kit monorepo is now on Zinc & Sky.

### Roadmap
- Remaining orange inside the monorepo = the 15 inline-hardcoded pages (guides ×13
  + privacy + terms) — Wave 1b, no shared stylesheet so each is hand-edited.
- Premium gate decision recorded (Mike, 2026-07-18): ship Aug 1 on the client-side
  gate; server-side Supabase enforcement is a Q3 fast-follow, not an Aug-1 blocker.

## [1.167.0] — 2026-07-18 — SQL kit: mobile code blocks wrap instead of scroll (playtest triage)
From Mike's 2026-07-18 playtest notes (mobile is most of the traffic): SQL code
blocks forced a horizontal scroll inside the box, and the fill-in-the-blank
partial (`white-space:pre`, no containment) overflowed the viewport so the whole
page could be panned left/right.

### Fixed
- `.fill-partial` now has `overflow-x:auto` so it can never push past the
  viewport (was the source of the whole-page horizontal pan on mobile).
- On `@media(max-width:600px)`, the four code classes — `.ral-sql`,
  `.code-broken`, `.code-fixed`, `.fill-partial` — switch to
  `white-space:pre-wrap; overflow-wrap:anywhere`, so long SQL wraps in-box
  instead of forcing a scroll. The SQL's own line breaks are preserved; only the
  overflow wraps. Desktop (>600px) keeps `white-space:pre` + `overflow-x:auto`
  unchanged — Mike prefers scroll there. No page-level `overflow-x:hidden` (the
  sticky nav and sprint bar would break); the fix is at the source instead.
- Verified at 375px: all four classes wrap, none overflow their box, page no
  longer pans (docScrollWidth == viewport). Desktop at 1000px unchanged.

### Roadmap (not in this release)
- **Mobile initiative** (Mike's note): focused research on mobile optimization
  for learning apps + a per-kit gap analysis, then a plan. Same code-overflow
  fix applies to **powerbi (6), python (4), stats (1)** per the cross-kit grep;
  excel/tableau/interview/forecasting/chart-literacy/final/simulator are clean.

## [1.166.0] — 2026-07-17 — Excel kit: recall answers circle-back — the recall rework train is COMPLETE
Excel shipped Batch 5 at v1.156.0 before the recall rework existed; this
circle-back brings it to parity, closing the rollout across all six lesson kits.

### Added
- **Recall answers** — all 51 lessons' inline `reinforces` arrays restructured
  from question strings to `{q, a}` pairs, with 102 answers hand-written
  (51 × 2): short, everyday words, self-contained, examples drawn only from this
  kit's own lessons (the coffee-company data, =B2*C2 fill-down, the $9,980
  outlier order, the year-zero NPV trap, Ctrl+T and the eight daily shortcuts).
- **Answer flip + Review view** — cards reveal answers inline rather than
  dead-ending ("Nope, remind me again" is gone). A peeked card re-queues at
  front+1 via `_recallAnchor` (the open lesson in the lesson flow, the path
  front in Review — `S.currentLesson` is left alone so the resume card doesn't
  move) and counts NO win. The Home review chip is now a button opening a
  Review view that pulls every due recall, with "Practice ahead" for
  future-queued entries; entries stay in storage until answered. The chip sits
  inside the click-to-resume card, so it stops propagation. In-lesson
  auto-appear is unchanged.

### Fixed
- Ships with the v1.165.0 stale-host guard from day one: `_refreshRecalls`
  prefers `#review-recalls` while the Review view is active, so a `#v2-recalls`
  left in the hidden `#view-lesson` can't steal the render and blank the
  Review view. (Tableau and Python still need this same fix.)

## [1.165.0] — 2026-07-17 — Stats kit: path map, badges, return loop + recall answers
Kit 5 of 5 — the final kit in the Batch 5 rollout, carrying the recall rework in
the same pass (ported onto Stats' `S` state, `show()` router and `spk-*` keys;
Tableau was the model, since both kits share that shape).

### Added
- **Visual path map** replaces the flat lessons list — one vertical rail, a node
  per lesson, states done (✓) / current (highlighted + ▶ Continue) / upcoming
  (dimmed to .55, never locked), with an SVG progress ring per unit. Nodes follow
  ARRAY order, not id order: this kit's ids are non-sequential (Unit 0 is ids
  101-104, Unit 1 is 1-4), so the step number shown is `lessonPos()+1`. No lab
  nodes (this kit has none) and no lock badges (nothing here is premium — `apkPass`
  is only wired to the shared unlock-code box).
- **Mastery badges on Home** — 9 competence-framed badges: one per unit for all
  four units (nothing is premium, so a learner fills the whole board), all-drills
  across the kit's five real drill arrays (FILLS/BUGS/WRONG/PARSONS/ESQL = 60),
  25 spaced-recall wins, plus 3 secret badges (early bird / night owl / weekend)
  recorded via `S.badgeMarks` in `finishLesson()`. No attendance trinkets — the
  streak is shown, never rewarded.
- **Return loop** — review-due chip (counts recalls with `dueAt <= pathPos`), a
  day-streak in `spk-streak` with one free freeze per rolling week, and sign-off
  copy shown only when nothing is due now but something lands next. This kit
  resumes from a bare button rather than an accent resume card, so the chips sit
  on the page (neutral surface styling) and need no `stopPropagation`.
- **Recall answers** — `STAT_REINFORCES` restructured from question strings to
  `{q, a}` pairs, with all 32 answers hand-written (16 lessons × 2): short,
  everyday words, self-contained, examples drawn only from this kit's own worked
  material (the coffee sales data, the [120,150,130,2000,140] revenue set, Team
  A/B spread, the 15-of-25 Hot probability, the checkout A/B test).
- **Answer flip + Review view** — cards reveal the answer inline rather than
  dead-ending ("Nope, remind me again" is gone). A peeked card re-queues at
  front+1 and counts NO win. The Home review chip opens a Review view pulling
  every due recall (rescuing ones stranded by a skipped position), with
  "Practice ahead" for future-queued entries; entries stay in storage until
  actually answered. The in-lesson auto-appear flow is unchanged.

### Fixed
- Path-map rail and ring track draw in `--bord`, not `--surf2`: this kit loads
  `zinc-sky.css`, where `--color-bg` and `--surf2` both resolve to `--stone-100`,
  so a `--surf2` rail is invisible against the page in light mode. Confirmed at
  runtime in both themes (fifth kit to hit this).
- Review view now reliably shows its cards. `_refreshRecalls()` picked its host
  with `#v2-recalls || #review-recalls`, but this kit uses static view divs, so a
  `#v2-recalls` left in the (hidden) lessons view by a previously-opened lesson
  survived and stole the render — the Review view came up empty after you'd done
  any lesson. It now prefers `#review-recalls` whenever the Review view is active.
  (SQL escapes this because its `navigate()` replaces `#main` innerHTML; the other
  static-view kits — Tableau, Python — carry the same latent bug and need the same
  fix at their next touch.)

## [1.164.0] — 2026-07-17 — Tableau kit: path map, badges, return loop + recall answers
Kit 4 of the Batch 5 rollout, carrying the recall rework in the same pass
(ported onto Tableau's `S` state, `show()` router and `tpk-*` keys).

### Added
- **Visual path map** replaces the flat lessons list — one vertical rail, a node
  per lesson, states done (✓) / current (highlighted + ▶ Continue) / upcoming
  (dimmed to .55, never locked), with an SVG progress ring per unit. Nodes follow
  ARRAY order, not id order: this kit's ids are non-sequential (Unit 0 is ids
  21-24, Unit 1 is 1-4), so the step number shown is `lessonPos()+1`. No lab nodes
  (this kit has none) and no lock badges (nothing here is premium).
- **Mastery badges on Home** — 11 competence-framed badges: one per unit for all
  six units, all-drills across the kit's five real drill arrays
  (FILLS/BUGS/WRONG/PARSONS/ESQL = 99), 25 spaced-recall wins, plus 3 secret
  badges (early bird / night owl / weekend) recorded via `S.badgeMarks` in
  `finishLesson()`. No attendance trinkets — the streak is shown, never rewarded.
- **Return loop** — review-due chip on the resume card (counts recalls with
  `dueAt <= pathPos`), a day-streak in `tpk-streak` with one free freeze per
  rolling week, and sign-off copy shown only when nothing is due now but
  something lands next.
- **Recall answers** — `TAB_REINFORCES` restructured from question strings to
  `{q, a}` pairs, with all 64 answers hand-written (32 lessons × 2): short,
  everyday words, self-contained, examples drawn only from this kit's own coffee
  practice data (Region, Product, Category, Month, Units, Revenue).
- **Answer flip + Review view** — cards reveal the answer inline rather than
  dead-ending ("Nope, remind me again" is gone). A peeked card re-queues at
  front+1 and counts NO win. The Home review chip opens a Review view pulling
  every due recall (rescuing ones stranded by a skipped position), with
  "Practice ahead" for future-queued entries; entries stay in storage until
  actually answered. The in-lesson auto-appear flow is unchanged.

### Fixed
- Path-map rail and ring track draw in `--border`, not `--surf2`: this kit loads
  `zinc-sky.css`, where `--color-bg` and `--surf2` are both `--stone-100`, so a
  `--surf2` rail is invisible against the page in light mode. Confirmed at runtime
  in both themes (fourth kit to hit this; SQL's and Excel's own rail/track are
  still outstanding).

## [1.163.0] — 2026-07-17 — Power BI kit: path map, badges, return loop + recall answers
Kit 3 of the Batch 5 rollout, carrying the recall rework in the same pass
(SQL v1.154.0 + v1.160.0 + v1.161.0 ported to Power BI's state and `pbikt-*` keys).

**Batch 5**
- Lessons is now a Duolingo-style vertical path map: one rail, a node per lesson,
  unit headers with progress rings. States are done / current / upcoming — upcoming
  is dimmed, never locked, and the current node carries the ▶ Continue action.
  No unit-lab nodes (Power BI has no unit labs yet — that's the B2/B3 effort).
- Mastery badges on Home: four unit badges over the free core (Units 0-3, so a free
  learner can fill the whole board without the premium interview tracks), a drills
  badge across all 36 fills/bug hunts/orderings, 25 recall wins, and three surprise
  badges. Competence-framed with visible progress; no attendance trinkets.
- Return loop: a review-due chip and a streak chip on the resume card, one free
  freeze per rolling week absorbing a single missed day, and sign-off copy that
  only appears when nothing is due now but something is due next.
- The path rail and the ring's unfilled track use `--border`, not `--surf2`: the
  zinc-sky `--color-bg` and light-mode `--surf2` are both `#F5F7F8`, so a `--surf2`
  rail is invisible on light. Confirmed against the computed body background.

**Recall answers**
- All 39 lessons × 2 recall cues now carry hand-written answers (78 in total), each
  1-2 sentences in everyday words and grounded in the kit's own practice data
  (Sales, Ledger, Orders, Events), so nothing rots when other content changes.
- Cards flip Anki-style: attempt first, then "Show answer" reveals the answer inline
  with a link back to the lesson. "Nope, remind me again" is gone — a peeked card
  re-queues for one more check and does NOT count a recall win.
- New Review view (Home chip → button) opens every due recall in one place and
  rescues ones whose path position was skipped; "Practice ahead" pulls future
  reviews early. Entries stay stored until actually answered.
- The in-lesson auto-appear flow is untouched — recalls still land in front of you
  on the path; Review is an extra door, not a replacement.
- Legacy string cues still render, with a note pointing at the source lesson.

## [1.162.0] — 2026-07-17 — Python kit: path map, badges, return loop + recall answers
Kit 2 of the Batch 5 rollout, now carrying the recall rework in the same pass
(SQL v1.154.0 + v1.160.0 + v1.161.0 ported to Python's state and `ppk-*` keys).

**Batch 5**
- Lessons is now a Duolingo-style vertical path map: one rail, a node per lesson,
  unit headers with progress rings. States are done / current / upcoming — upcoming
  is dimmed, never locked, and the current node carries the ▶ Continue action.
  No unit-lab nodes (Python has no unit labs yet — that's the B2/B3 effort).
- Mastery badges on Home: four unit badges over the free core (Units 0-3, so a free
  learner can fill the whole board), a drills badge across all 70 fills/fixes/
  what's-wrongs/orderings/describe-to-Pythons, 25 recall wins, and three surprise
  badges. Competence-framed with visible progress; no attendance trinkets.
- Return loop: a review-due chip and a streak chip on the resume card, one free
  freeze per rolling week absorbing a single missed day, and sign-off copy that
  only appears when nothing is due now but something is due next.

**Recall answers**
- All 42 lessons × 2 recall cues now carry hand-written answers (84 in total),
  each 1-2 sentences in everyday words and grounded in the kit's own coffee-sales
  practice data, so nothing rots when other content changes.
- Cards flip Anki-style: attempt first, then "Show answer" reveals the answer inline
  with a link back to the lesson. "Nope, remind me again" is gone — a peeked card
  re-queues for one more check and does NOT count a recall win.
- New Review view (Home chip → button) opens every due recall in one place and
  rescues ones whose path position was skipped; "Practice ahead" pulls future
  reviews early. Entries stay stored until actually answered.
- The in-lesson auto-appear flow is untouched — recalls still land in front of you
  on the path; Review is an extra door, not a replacement.
- Legacy string cues still render, with a note pointing at the source lesson.

## [1.161.0] — 2026-07-17 — SQL kit: "Review now" — recalls on demand
- New Review view: the Home review chip is now a button ("N reviews due — Review
  now →") that opens every currently-due recall card in one place — no need to walk
  the path to the exact position where one fires. Shows whenever anything is queued.
- Rescues stranded recalls: cards whose path position was skipped never fired under
  the position-exact lesson flow; Review pulls everything at-or-before the current
  position.
- "Practice ahead" on the empty state pulls future-queued reviews early; a fully
  empty queue explains how recalls get created.
- Safe by construction: entries stay in localStorage until actually answered
  (closing the tab mid-review loses nothing); answering consumes exactly one stored
  copy whether it fires in a lesson or in Review.

## [1.160.0] — 2026-07-17 — SQL kit: recall answers — flip to reveal, never a dead end
- Every "Quick recall" card can now show its answer: 94 hand-written answers (2 per
  lesson, 47 lessons), each self-contained in everyday words with examples drawn only
  from the kit's own practice tables. SQL_REINFORCES restructured from question
  strings to {q, a} pairs.
- The card is an Anki-style flip: attempt first ("no peeking" stays), then Show
  answer reveals the answers inline plus an "Open that lesson →" link (queue entries
  already carried the source lesson id). Replaces "Nope, remind me again", which
  re-queued without ever showing the answer — right/wrong-only feedback, the pattern
  the retrieval-practice literature finds nearly useless (Pashler et al. 2005:
  correct-answer feedback after a miss ~5×'d one-week retention;
  doi:10.1037/0278-7393.31.1.3).
- Honest scheduling: after a reveal, "Got it now" re-queues the card for one more
  spaced check and does NOT count toward recall wins ("I remembered it" still does).
  The card says so: "This one will come back tomorrow for a real check."
- Legacy queued entries (question-only strings) still render; their reveal shows the
  lesson link with a note instead of an inline answer.
- Private suite updated for both cue formats (still green for the string-format kits).

## [1.159.0] — 2026-07-17 — SQL kit: correct fills now show the query's real result (T3)
- A correct fill-in-the-blank now runs the completed query against the live in-browser
  database and shows the result table (capped at 8 rows) — the drill confirms syntax
  AND shows consequence. The engine boots lazily on the first correct answer.
- MySQL-only date fills (DATE_SUB) show a "this lab runs SQLite" callout instead.
- Content fix: FILL id 12 selected a `name` column that doesn't exist on `orders`
  (now `order_id`) — caught by running every fill against the real schema.

## [1.158.0] — 2026-07-17 — All six kits: paste where answers are runnable, no Copy where they aren't (T2)
- SQL: "⤵ Paste into terminal" on card-drill answers and "⤵ Paste answer" on capstone
  steps — one tap reveals the answer and drops it in the editor (selecting text out of
  an answer block on a phone is the worst interaction there is). Python has no
  show-answer-next-to-editor surface, so nothing to add there.
- All six kits: removed the Hint System's unconditional 📋 Copy button — it copied
  single tokens ("ELSE") and prose fixes verbatim; no hint-system surface sits next to
  an editor in any kit. Dead doCopy/_fbCopy helpers and .copy-btn CSS removed.

## [1.157.0] — 2026-07-17 — All kits: answered drills stay alive + mobile fixes (T1, playtest triage 2026-07-17)
- **Blocker fixed (SQL · Power BI · Tableau · Stats):** revisiting an already-answered
  tap drill rendered every choice silently disabled with no explanation — reads as a
  frozen page (worst in guided mode, which showed no ✓ at all). Done drills now show
  the correct choice highlighted, a "You've answered this one" note, and a **Try again**
  reset so they're re-answerable for spaced review. All four Tableau/Stats surfaces
  (fill / bug / what's-wrong / esql) covered; Excel and Python never locked out.
- **SQL:** in-terminal guidance text ("Results appear here…") was 2.57:1 against the
  always-dark terminal in light mode (fails WCAG AA). Now a fixed primitive → 6.12:1
  in both themes. Rule: nothing inside .terminal-wrap may use semantic theme tokens.
- **SQL · Power BI · Excel · Tableau:** "Say It Out Loud" code chunks clipped on phones
  (no wrap + flex-shrink:0 + overflow:hidden = a 383px row clipped in a 252px box with
  the plain-words explanation crushed to 65px). Rows wrap and chunks break now —
  Python already had the correct pattern and is unchanged.
- **SQL capstone:** a correct step no longer auto-collapses 900ms after you solve it —
  the answer and result stay put, with a "Next step ↓" button to advance when ready.
- **SQL labs + Python:** editors grew from ~4.4 visible lines to 7.8 (SQL labs, 150px)
  and 6.3 (Python, 160px) — the scaffold fills the full answer in on miss 3, so the
  payoff needs room to be read. SQL's Workspace editor was already fine and is unchanged.

## [1.156.0] — 2026-07-16 — Excel kit: visual path map, mastery badges, return loop

Batch 5 of the SQL playtest, ported to the Excel kit (kit 1 of 5 in the rollout).
Same three features as SQL v1.154.0, adapted to Excel's state (`S`), prefixes
(`epk-*`), and light/dark `data-theme` convention.

- **Path map** — the flat lesson list is now a Duolingo-style vertical rail:
  one node per lesson, states done (✓) / current (highlighted, carries the
  ▶ Continue button) / upcoming (dimmed to 0.55, never locked — soft-guide).
  Unit headers get SVG progress rings. No unit-lab nodes: Excel has no unit
  labs yet (that's the B2/B3 templating effort).
- **Mastery badges on Home** — competence-framed, each with visible progress:
  six unit masteries across the free core (Units 1-6), all-drills (fills, bug
  hunts, wrong-results, ordering, formulas), 25 recall wins, plus three secret
  badges (early bird / night owl / weekend) hidden until earned. No capstone or
  unit-lab badges (Excel has neither), and no attendance trinkets — the streak
  is shown as a count, never converted into a reward.
- **Return loop** — review-due chip driven by the existing `epk-recalls`
  position-keyed queue; streak (new `epk-streak` key) counting one per local
  calendar day, with one free freeze per rolling week absorbing a single missed
  day; "Come back tomorrow — N quick reviews will be waiting" sign-off shown
  only when nothing is due right now.

Notes: the path rail uses `--border` rather than SQL's `--surf2`, which in
Excel's light theme resolves to the same value as `--bg` and would have made the
rail invisible. Badge toasts reuse the toast element without `celebrate()`'s
flash and chime so a badge earned alongside a unit-complete celebration doesn't
stack two sounds.

## [1.155.1] — 2026-07-16 — Excel: fix the broken "Your review list" card on Home

The review-list card's markup used curly quotes (`class=”card”`) throughout, so
the browser parsed its id as `”flaggedCard”` — `getElementById('flaggedCard')`
returned null, `renderFlagged()` bailed early, and `display:none` never applied.
The card sat permanently visible, unstyled, and empty on the Excel home for
every user, and confidence ratings never surfaced there. Replaced with straight
quotes; the card now populates from low/mid ratings and hides when there are
none.

## [1.155.0] — 2026-07-16 — Hub: certification prep gets its own section

The three cert kits were interleaved among the lesson kits in one flat 15-card
grid under "The kits — in learning order" — `excel · sql · excel-cert · python ·
tableau · tableau-cert · … · powerbi-cert · …`. Each cert sat next to its parent
kit, which is a real logic, but it meant someone arriving to prep for a specific
paid exam had to read past unrelated kits to find it, and the label promised
"learning order" while the grid mixed two different jobs (learn a tool vs. pass
an exam).

Pulled all three into their own section between the kits and the Practice arcade:
**"Certification prep — pass the exam, keep the credential"**, ordered
`tableau-cert · powerbi-cert · excel-cert` (cheapest/fastest real credential
first, then the in-demand one, then the entry badge). Reuses the existing
`.section-label` / `.arcade-note` / `.kits` markup — no new CSS.

**Fixed while verifying:** the hub's `KITS` registry still had `tableau-cert
total:45`, stale since v1.150.0 took the exam to 49 questions — the card and the
Continue banner were both reporting out of 45. Now 49.

Verified: cards moved with their `data-kit` and `[data-progress-slot]` intact
(progress tracking keys off those, and a move is exactly what silently breaks
them) · 22 cards before and after, none duplicated or dropped · learning grid no
longer contains any `-cert` card · seeded real-shape progress and the card reads
"3 / 49 questions" with the Continue banner resolving to the moved card ·
console clean.

## [1.154.0] — 2026-07-16 — SQL kit playtest Batch 5: path map + mastery badges + return loop

Final batch of the 2026-07-16 playtest triage (see ROADMAP top block for the
research citations). All in `sql/index.html`; template for the other kits.

**The Lessons view is now a Duolingo-style vertical path map.** One rail, a
node per lesson plus a "Make it stick" unit-lab node at the end of each core
unit. Node states: done (filled ✓), current (highlighted, carries the
▶ Continue button), upcoming (dimmed — NEVER locked, per the soft-guide rule).
Unit headers get SVG progress rings. Lab nodes launch the unit's capstone
slice with the existing guided-path breadcrumb and count as visited once
opened, same as the boundary-flow offer.

**Competence-framed mastery badges on Home.** Eight visible badges, each
marking a skill with live progress counts (unit mastery ×4, all drills,
capstone, unit labs, 25 recall wins) plus three surprise badges hidden until
earned (before-8am / after-10pm / weekend lesson finishes). Earned badges
toast once and persist in `state.badgesEarned`. Deliberately no attendance
trinkets.

**Return loop.** The resume card now surfaces (a) a review-due chip counting
spaced-recall items that will fire on the next lesson (reuses the existing
`sqlkit-recalls` +1/+3/+7 queue), (b) a streak chip — one count per local
calendar day the kit is opened, with ONE free freeze per rolling week that
absorbs a single missed day ("a free freeze kept it alive"), and (c) soft
sign-off copy ("Come back tomorrow — N quick reviews will be waiting") shown
when nothing is due now but reviews are queued; the same sign-off appears on
the unit-boundary card. All localStorage (`sqlkit-streak`); reset clears the
new keys.

Verified: parse gate clean, live checks on localhost:4201 (path states,
badge earn toast, streak freeze/reset/increment cases, sign-off branch, lab
crumb), private de-test suite 24/25 (the L105 chart-eyebrow failure is
pre-existing and tracked separately).

## [1.153.0] — 2026-07-16 — Tableau cert kit: one-at-a-time exam stepper + Zinc & Sky

Two Mike-directed changes to `tableau-cert/`.

**Practice exam is now one locked-in question at a time.** It used to render all
49 questions stacked in one page grouped by domain, so answering meant scrolling
the whole exam. Now it follows the Excel kit's drill pattern:
- A **dot strip** at the top — one bar per question, click any to jump. Grey =
  unanswered, accent = answered, and after submit red/green so you can jump
  straight to your misses.
- **One `.q-card` on screen.** Pick an answer on a multiple-choice question and
  it locks in and advances you. Multiple-response ("choose all that apply") has
  no natural end-of-input signal, so it stays put and gets an explicit
  **Lock in & continue** button.
- **Prev / Next** nav, so answers stay changeable before submit.
- Last question exposes **Submit** rather than auto-advancing off the end.
- Grading still happens all at once on submit — unchanged, that's real-exam
  behaviour. Review after submit reuses the same stepper with choices disabled
  and explanations shown.

New state: `state.qIdx` (persisted), `gotoQ()`, `clampQIdx()`, `hasAnswer()`.
`startExam()` resets the cursor to 0; `submitExam()` resets it so review starts
at the top.

Also fixed a stale **"Start timed — 60:00"** button left over from v1.150.0's
60→70 minute correction; it now reads from `EXAM_MINUTES`.

**Zinc & Sky palette** (rollout item — Mike pulled the cert kits forward, out of
the documented order). Excel-shaped `data-theme`, so the one `<link>` line to
`assets/grain/zinc-sky.css` converted the kit. One new shared rule was needed:
`.exam-submit-btn` is accent-filled and was white-on-sky in dark mode → ink
`#082032`. That rule lives in `zinc-sky.css` and covers **all three cert kits**,
which share this shell, so excel-cert and powerbi-cert should follow nearly free.
`.q-dot.cur` deliberately keeps `--text` — it stays legible in both themes and
must not collapse into `.q-dot.done`'s accent.

Verified: 3/3 inline scripts parse · light `#0E7490` on `#F5F7F8`, dark `#38BDF8`
on `#09090B` · full sweep of every rendered node for white-on-sky = 0 failures ·
1 card on screen (not 49), 49 dots, MC auto-advances, MS does not, lock-in
advances, Prev works, last question exposes Submit and Next is disabled, review
shows 49 graded dots with choices disabled + explanations, no undefined/NaN ·
console clean. (`computer{screenshot}` timed out on this page; computed styles
used as ground truth per the handoff's verification note.)

## [1.152.0] — 2026-07-16 — SQL kit: labs joined to the guided path (playtest Batch 3)

Labs now launch FROM and RETURN TO the exact path position (contiguity fix for
the "join lab disconnects you from the flow" playtest note), and every core unit
ends with its own Make-it-stick slice of the capstone.

- **Unit-boundary "Make it stick" node**: after each core unit's mixed review
  (or straight at the boundary if the review is already done), a once-per-unit
  offer hands off into that unit's slice of the 18-step capstone — Unit 1 →
  steps 1–6, Unit 2 → 7–12, Unit 3 → 13–15, Unit 4 → 16–18. Cumulative by
  construction (every step reuses all earlier constructs). Fully skippable
  (soft-guide). "Repeat until fluid + come back tomorrow" spaced framing.
- **Path breadcrumb on every lab view**: while a path hand-off is live, a
  "🧭 Guided path · … · Continue path →" bar sits above the lab tabs. JOIN/
  Aggregation Lab hand-offs resume the guided sequence at the exact step;
  the capstone slice returns to the next lesson. Completing the slice surfaces
  a "Unit slice done" card with the Continue CTA.
- Opening the capstone from the path auto-expands the first unfinished step
  INSIDE the unit's slice. New `state.unitLabsDone` keeps offers once-per-unit.

Verified live on localhost: lab-step round trip (open Aggregation Lab from
lesson 5's path, Continue → resumes and advances to HAVING lesson), boundary
offer with review done/not-done/skipped, slice completion banner → lands on
Lesson: Grain, no re-offer after done or skip; parse gate 3/3; console clean.

## [1.151.0] — 2026-07-16 — SQL kit: "Put It All Together" v2 — 18-step backward-faded capstone (playtest Batch 2)

The 4-step capstone is now an 18-step progressive build (research: fading worked
examples, one increment per step — see ROADMAP Batch 2 citations). Each step adds
exactly ONE new construct, in the same order the reordered lessons teach them:
SELECT * → named columns → WHERE → AND → ORDER BY → LIMIT → expression+AS →
COUNT → SUM → GROUP BY → HAVING → CASE → INNER JOIN → join+GROUP BY →
LEFT JOIN+IS NULL orphan check → subquery → CTE+window → full-chain finale.

- **Four fading stages**: steps 1–3 arrive fully worked and annotated (run + read);
  4–8 arrive with only the last clause missing; 9–13 give a comment skeleton;
  14–18 are bare business questions.
- **Collapse + skip-ahead UI**: first unfinished step is expanded, done steps
  collapse with a ✓, any step header taps open (soft skip for confident users —
  expertise-reversal guard). Progress bar (n/18) at the top.
- On a correct check the step collapses and the next one opens and scrolls into
  view WITHOUT re-rendering, so text typed in other steps survives.
- Same result-set comparison checker as before (reference SQL runs live, so
  checks survive data changes). Old capstone progress indices carry over.
- Finale copy nudges a spaced re-run of the "On your own" stage.

Verified live on localhost: all 18 reference queries execute and return rows
(including the customers_old orphan check), correct-answer advance, wrong-answer
message, skip-ahead toggle, stage headers; parse gate 3/3; console clean.

## [1.150.0] — 2026-07-16 — Tableau cert kit: re-verified against the official exam guide (renamed cert + 4 wrong facts + 3 missing objectives)

Full audit of `tableau-cert/` against the **official** exam guide
(help.salesforce.com article 005298988, read 2026-07-16). The kit had been built
from secondary sources and had drifted. Everything below is now sourced from the
official outline, which is linked from the hero.

**The cert was renamed.** "Tableau Desktop Specialist" is now
**Salesforce Certified Tableau Desktop Foundations**. Same content, same format,
new name. Kit, hub card, and meta description updated; the old name is kept as
an explicit "formerly" so search still lands.

**Four exam facts were wrong** (all were stated as fact in the hero chips):
| | was | actually |
|---|---|---|
| Time limit | 60 min | **70 min** |
| Passing score | 750 / 1000 scaled | **48% raw** (English; 55% Japanese) |
| Fee | $100 | **$75**, and the **retake is free** |
| Questions | 45 (40 scored) | **40 scored + up to 5 unscored** |

The 100–1000 scaled-score model is retired — Salesforce publishes a raw percent.
Removed `scaledEstimate()`; `verdictFor()` now takes a percent and reports
against the real `PASS_PCT = 48`, with `READY_PCT = 70` labeled in the UI as
*our* margin recommendation, not the official bar. The old kit was calibrating
learners to ~75% when the actual line is 48%.

**Domain weights corrected** to the official outline: 23 / 37 / 25 / 15
(was 25 / 35 / 25 / 15).

**Three official objectives had zero coverage** — now in the study guide and the
practice exam:
- **1.1.5** data source with multiple connections / cross-database join (`q46`)
- **2.3.1** manual vs. computed sort (`q47`) — was missing entirely from the
  *largest* domain
- **3.2.2** the Highlighter as distinct from a highlight action (`q49`)

Also filled partial gaps: group creation from marks/headers/Data pane (`q48`)
vs. set creation from marks/Data pane only (the asymmetry the exam tests), and
the Boolean data type.

Practice exam 45 → **49 questions**, mix `d1 12 · d2 18 · d3 12 · d4 7`
(24.5 / 36.7 / 24.5 / 14.3) — within one question of official on every domain.
Study-guide bullets were appended, never inserted, so `LESSON_LINKS` indices
still resolve.

Note: the exam **currently tests on Tableau 2022.3** — surfaced in the hero so
learners don't study features newer than the exam.

Verified: 3/3 inline scripts parse · all 49 answer keys in range and
shape-correct, ids unique · live at localhost:4201 — `EXAM_MINUTES` 70,
`PASS_PCT` 48, weights 23/37/25/15, all six hero chips correct, all new bullets
render on expand-all, results screen exercised at 100% / 51% / 0% (verdict bands
+ pass coloring correct, no undefined/NaN), console clean.

## [1.149.0] — 2026-07-16 — SQL kit: curriculum reorder + Unit 0 diet (playtest Batch 4)

Research-backed resequencing (plan + citations: ROADMAP.md top block). Lesson IDs
are unchanged — progress, deep links, cards/drills/labs maps, and cert-kit links
all key off IDs — only array order and unit assignments moved.

New path: **Unit 0: Orientation** (101 What a Database Is · 105 Set Up a SQL
Database) → **Unit 1: First Queries** (1 SELECT & FROM · 2 WHERE · 104 A Query
Returns a Table; NULL · 3 ORDER BY & LIMIT) → **Unit 2: Aggregation & Shaping**
(102 Grain of a Table · 5 COUNT/SUM & GROUP BY · 7 HAVING & Duplicates · 8 CASE
& COALESCE) → **Unit 3: Joins** (103 Keys & Why Tables Relate · 4 INNER JOIN ·
6 LEFT JOIN & NULLs · 13 RIGHT/FULL OUTER) → **Unit 4: Advanced SQL** (14 Dates ·
9 Subqueries · 11 CTEs · 10 Window Functions · 12 Reconciliation · 15 Indexing ·
16 Temp Tables vs Views). Interview-track units renumbered 5–8 (labels only).

- Aggregates now come BEFORE joins (single-table, lower element interactivity);
  the complex-join-in-Unit-1 problem is gone.
- Unit 0 dieted from 5 dense lessons to a 2-lesson orientation; the other three
  foundations moved just-in-time: Grain opens the Aggregation unit, Keys/Relates
  opens the Joins unit, NULL/output-shape sits in Unit 1 right after WHERE.
- Subqueries → CTEs → Window Functions (was Subqueries → Windows → CTEs).
- Home skill bars updated (Aggregation & Shaping / Joins / Advanced SQL / tracks
  Unit 5–8); two lesson stories' stale "from Unit 0" references retargeted.

Verified: parse gate 3/3; live localhost checks (array order, nextLessonId chain
101→…→16, guided seq for lesson 5 ends in Aggregation Lab hand-off, all
LESSON_CARDS/DRILLS/LABS keys still valid, unit labels render, deep-link opens
lesson 102, console clean); private de-test suite 24/25 — the one failure
(L105 chart eyebrow) pre-dates this change, verified against the prior tree.

## [1.148.0] — 2026-07-16 — SQL kit: playtest Batch 1 (quick fixes + content glue)

First build batch from the 2026-07-16 playtest triage (plan: ROADMAP.md top block).

- **Fixed: hint text unreadable in light mode.** The `.hint-panel` light-ink rule
  used the `[data-theme="light"]` selector, but the SQL kit sets a `.light` class —
  so hints stayed near-white on the light background. Now matches both conventions.
- **Parsons "Put in Order" → tap-to-place.** Tapping a pool line appends it to the
  answer; tapping an answer line returns it to the pool in original order. Drag
  still works as a bonus; scaffolded (locked) chips ignore taps. Column labels now
  say "tap to add / tap to remove"; chips use a pointer cursor.
- **Every query drill states its tables.** New `drillTablesNote()` derives a
  "🗂 Tables in play" line from each drill's SQL (FROM/JOIN scan) and renders it on
  Fill-in-the-Blank, Bug Hunt, Put in Order, and Card Drill surfaces.
- **Table aliases explained inline, not on a standalone page** (triage research
  call — just-in-time principle). Whenever a drill's SQL aliases a table
  (`sales s`), the note adds "Aliases: `s` = sales — a short nickname… so
  `s.column` means a column from sales."

Verified: 3/3 inline-script parse gate; live browser checks on localhost:4201
(light-mode hint computed color, tap add/remove round-trip with order restore,
alias notes on JOIN parsons + card drills); console clean.

## [1.147.0] — 2026-07-16 — Tableau kit: guided knowledge path (stable frame)

Fifth kit on the Duolingo-style soft-guide path (Excel v1.142.0, SQL v1.143–144.0,
Python v1.145.0, Power BI v1.146.0). Tableau already had a lesson→drills guided chain
with `guidedPrev()`, but it had no cards, no unit reviews, and its complete surfaces
routed around the path; this release threads all three in on the stable frame:

- **Recall-first cards**: new `LESSON_CARDS` map tags all 30 flashcards to the first
  lesson that teaches them (each exactly once); `guidedSeqFor()` weaves them in ahead
  of the drills as "Recall — no peeking" steps (retrieval, not re-reading).
- **Unit reviews**: `startUnitReview()` fires one skippable mixed-review node at each
  unit boundary (3 cards + 3 distinct-type drills drawn from all prior lessons), once
  per unit via `S.unitReviewsDone`. Never blocks forward progress. Unit 0's review is
  cards-only by design — its four concept lessons carry no drills to interleave.
- **Stable frame**: `renderGuidedStep()` keeps one persistent layout (header row,
  progress dots, step body, uniform bottom Back/Next bar); only the body swaps. The
  five drill renderers already returned body-only markup, so no split was needed —
  the standalone practice pages are untouched.
- **Hand-off**: `LESSON_LABS` sends lesson 1 (The Tableau Interface) to Know Your
  Workspace. Tableau's `show()` does not clear `guided`, so `guidedHandoff()` parks
  the path and `guidedResume()` renders a "← Back to my path" card on the workspace
  view, returning the learner to the exact step they left.
- **CTAs**: "Continue path →" is now the primary action on BOTH lesson-complete
  surfaces (the legacy card and the v2 flow's Done stage); "Skip to next lesson" is
  demoted. The v2 Done stage previously jumped to the first unfinished lesson via
  `openLesson()`, bypassing unit reviews — both surfaces now route through
  `gotoNextLesson()`, so concept lessons with an empty sequence still trigger reviews.

Verified in-browser: 30/30 cards mapped with no duplicates or gaps, full chain with
prev/next, unit-review trigger + once-per-unit guard, review items drawn only from
prior lessons, skip paths, guided Parsons chip init, hand-off resume, all five
standalone drill pages unchanged, zero console errors.

---

## [1.146.0] — 2026-07-16 — Power BI kit: guided knowledge path (stable frame)

Fourth kit on the Duolingo-style soft-guide path (Excel v1.142.0, SQL v1.143–144.0,
Python v1.145.0). Power BI already had a lesson→drills guided chain, but it rendered
each step as a standalone drill page with an injected header; this release rebuilds it
on the stable frame and threads the cards and unit reviews in:

- **Recall-first cards**: new `LESSON_CARDS` map tags all 28 flashcards to the first
  lesson that teaches them (each exactly once); `guidedSeqFor()` weaves them in ahead
  of the drills as "Recall — no peeking" steps.
- **Stable frame**: `renderGuidedStep()` now owns one persistent layout — header row,
  progress dots, step body, uniform bottom Back/Next bar — and only the step body
  swaps. The drill renderers were split into body-only builders (`fillBody`/`bugBody`/
  `parsonsBody`) with thin `renderFill`/`renderBug`/`renderParsons` wrappers for the
  standalone practice pages, which are unchanged. No per-drill inline advance buttons
  in guided mode; added `guidedPrev()`.
- **Unit reviews**: `startUnitReview()` fires one skippable mixed review at each unit
  boundary (3 cards + 3 distinct-type drills from prior lessons), once per unit via
  `state.unitReviewsDone`. Review mode gets its own header label and Skip controls.
- **Hand-off steps**: lesson 1 → Know Your Workspace, lesson 6 → DAX Lab (the kit's
  lab equivalent of Python's terminal steps). Because Power BI's `navigate()` clears
  `guided`, `guidedHandoff()`/`guidedResume()` hold the learner's place and offer one
  tap back to the path.
- **CTAs**: "Continue path →" is now the primary action on both lesson-complete
  surfaces (`finishLesson()` and the v2 focus-mode Done stage); "Skip to next lesson"
  demoted to outline. Concept lessons with an empty sequence (Unit 0, 3, 11, 12, and
  the Unit 4–7 scenario lessons) route through `gotoNextLesson()` so unit reviews
  still fire.
- Confirmed on Zinc & Sky (grain.css + zinc-sky.css). Verified in-browser: card
  coverage 28/28 with no dups or gaps, full chain with prev/next, unit-review trigger
  and once-per-unit guard, skip paths, guided Parsons + hand-off resume, standalone
  drills untouched, zero console errors.

---

## [1.145.0] — 2026-07-16 — Python kit: guided knowledge path (stable frame)

Third kit on the Duolingo-style soft-guide path (Excel v1.142.0, SQL v1.143–144.0).
Python already had a lesson→drills guided chain with a stable frame; this release
completes the pattern:

- **Recall-first cards**: new `LESSON_CARDS` map tags all 33 flashcards to the
  first lesson that teaches them (each exactly once); `guidedSeqFor()` weaves
  them in ahead of the drills as "Recall — no peeking" steps with a
  check-yourself flip. Terminal hand-off steps kept.
- **Unit reviews**: at each unit boundary the path inserts one skippable mixed
  review (3 cards + 3 distinct-type drills from all prior lessons), once per
  unit via `S.unitReviewsDone` — soft-guide, never blocks.
- **Continue path →** is now the primary CTA on both lesson-complete surfaces;
  "Skip to next lesson" demoted. Concept lessons without steps route through
  `gotoNextLesson()` so unit reviews still trigger.
- Stable frame extended: review mode gets its own header label, "Skip review"
  controls, and the mixed-practice framing line. Standalone Practice pages
  untouched.

---

## [1.144.0] — 2026-07-16 — SQL kit: stable-frame guided path (matches Excel)

Mike's call: Excel's in-place step model is the better UX — standardized on it.

- **Stable frame**: the guided path now renders one persistent layout — header
  row ("Practice x/y · lesson"), progress dots, step body, uniform bottom
  Back/Next bar — and only the body (recall card / drill / lab pointer) swaps
  between steps. Previously each SQL step was a full standalone drill page with
  its own header and its own next button in a different spot.
- Per-drill inline advance buttons removed in guided mode (the shell's bottom
  bar is the single advance control); added `guidedPrev()` (← Back) to match
  Excel. Progress dots now show done (green) / current (accent) / upcoming.
- Drill renderers (`renderFill`/`renderBug`/`renderParsons`) return body-only
  markup under guided; standalone Practice pages unchanged.
- **This stable-frame shell is now part of the rollout pattern spec** for the
  remaining kits (Python next).
- Verified in-browser: guided chain, prev/next, no inline dupes, unit review,
  standalone drill pages, parsons reset in-path; zero console errors.

## [1.143.0] — 2026-07-16 — SQL kit: guided knowledge path (rollout kit 2 of N)

Ports the Excel v1.142.0 pattern to the SQL kit (soft-guide, no gates; decision
record in ROADMAP.md "Guided knowledge path" DECIDED block).

- **Recall cards on the path**: `LESSON_CARDS` tags all 38 SQL flashcards to the
  first lesson that teaches the concept (each exactly once); `guidedSeqFor()`
  runs lesson → "Recall — no peeking" flip cards → fills/bugs/Parsons drills.
- **Lab hand-off steps** (SQL-specific): `LESSON_LABS` weaves a hands-on step
  into the path where a lesson has a matching lab track — INNER JOIN (lesson 4)
  → JOIN Lab, COUNT/SUM/GROUP BY (lesson 5) → Aggregation Lab.
- **Path is the default Continue**: v2 close stage + classic quiz-complete both
  lead with "Continue path →" (startGuided); next-lesson demoted to
  "Skip to next lesson". Lessons with no steps continue straight through.
- **Unit review nodes**: crossing a unit boundary triggers a once-per-unit
  (`state.unitReviewsDone`), fully skippable mixed review — 3 recall cards +
  3 distinct-type drills drawn from everything learned so far.
- Verified in-browser end to end (guided chain, review trigger + once-per-unit
  guard, skip paths, empty-lesson pass-through) with zero console errors.
  Zinc & Sky confirmed (SQL was the palette pilot).

## [1.142.0] — 2026-07-16 — Excel kit: guided knowledge path (rollout kit 1 of N)

First kit of the all-kit knowledge-path correction (decision record: ROADMAP.md
High-bucket "Guided knowledge path" DECIDED block). Soft-guide, no gates.

- **Recall cards on the path**: new `LESSON_CARDS` map tags all 36 flashcards
  to the first lesson that teaches the concept; the guided flow now runs
  lesson → recall cards ("no peeking" flip cards) → drills → next lesson
  (`guidedSeqFor` builds the combined sequence).
- **Path is the default Continue**: lesson-complete cards (classic + v2 flow)
  lead with "Continue path →" into the guided sequence; "Skip to next lesson"
  demoted to a small outline button. Concept lessons with no steps continue
  straight through `gotoNextLesson`.
- **Unit review nodes**: crossing a unit boundary triggers a once-per-unit,
  fully skippable mixed review (3 recall cards + 3 drills of distinct types,
  drawn at random from everything learned so far) with a "mixed review feels
  harder — that's where it sticks" note. Tracked in `S.unitReviewsDone`.
- **Skip valve everywhere**: every guided step has Skip →; review nodes have
  Skip review. Nothing blocks forward progress (v1 decision).
- Verified in-browser: sequence build, card flip, unit-boundary trigger,
  once-per-unit guard, multi-unit mixing at later boundaries, finale path;
  no console errors. Excel kit confirmed on Zinc & Sky.

## [1.141.0] — 2026-07-16 — Forecasting kit: Zinc & Sky palette

- Forecasting kit joins the Zinc & Sky rollout: one `zinc-sky.css` link in
  `forecasting/index.html` (Excel-shaped `data-theme` convention, `fmk-v1`
  state key, already covered).
- All inline SVG charts already use theme tokens — no chart edits needed.
- Train/Test split diagram (Holdout Evaluation lesson): moved the white label
  color onto the accent-filled segments themselves so dark mode renders the
  labels in ink on sky instead of white on sky.

## [1.140.0] — 2026-07-16 — Chart Literacy kit: Zinc & Sky palette

- Chart Literacy kit joins the Zinc & Sky rollout: one `zinc-sky.css` link in
  `chart-literacy/index.html` (Excel-shaped `data-theme` convention, `clk-v1`
  state key, already covered).
- All the kit's SVG charts already use theme tokens (`var(--accent)` etc.), so
  they follow the palette with no chart edits.
- `zinc-sky.css`: dark-mode ink rule for inline-styled chart-mockup bars
  (accent/accent2 background + white label in one `style` attribute — the
  Treemap lesson's tiles), scoped to elements carrying both declarations.

## [1.139.0] — 2026-07-16 — Stats kit: Zinc & Sky palette

- Stats kit joins the Zinc & Sky rollout: one `zinc-sky.css` link in
  `stats/index.html` (Excel-shaped `data-theme` convention, already covered).
- Kit-local dark-mode ink rules for the stats accent-filled `.btn`
  (colorless in other kits, so not a shared rule), `.btn-outline:hover`,
  and `.dist-btn.active` — deep ink `#082032` instead of white on sky.
- `zinc-sky.css`: `.conf-chip.is-on` (+ icon) ink rule extended to the
  `data-theme="dark"` selector family (was SQL-family only).
- Chart tick/grid colors were already zinc (`#98a3b2`/`#5b6470`) — no chart
  changes; Chart.js series colors kept as categorical data colors.

## [1.138.0] — 2026-07-15 — SQL kit: Close-stage order (reflect before you move on)

- Playtest triage (Mike): on the lesson **Close** stage the "Next lesson"
  buttons sat at the top, above the self-assessment and the insight — so a
  learner could jump straight to the next lesson without ever seeing them.
- Reordered `v2SqlBody` stage 6 to: **Done recap → "How well do you have this?"
  self-assessment → Insight unlocked → Next lesson / All Lessons / Review**.
  The reflect-and-rate step now comes before the exit, and the insight sits
  right above the next-step buttons. No content or state-model changes.
- SQL kit only for now; same reorder should roll to the other 5 lesson kits
  (Excel/Python/Power BI/Tableau/Stats) pending Mike's look at the SQL version.

## [1.137.0] — 2026-07-15 — Tableau kit: Zinc & Sky rollout

- `tableau/index.html` now loads `assets/grain/zinc-sky.css` (Excel-shaped
  `data-theme` convention — existing selectors cover it).
- Viz Builder chart tick colors were baked warm clay grays (`#a09880`/`#5a5040`);
  swapped to the zinc grays the lesson charts already use (`#98a3b2`/`#5b6470`).
  Chart data-series palette left as-is (categorical data colors, not theme).
- zinc-sky.css: dark-mode ink text on `.mark-btn.active` and `.sc-badge`, plus
  a space-after-colon `[style*="background: var(--accent)"]` variant so quiz
  answer buttons styled from JS (`element.style.background`) get ink too.

## [1.136.0] — 2026-07-15 — Hub home page: Zinc & Sky rollout (Mike pulled it forward in the queue)

- Root `index.html` (the all-kits hub) now loads `assets/grain/zinc-sky.css`
  (Excel-shaped `data-theme` convention — existing selectors cover it).
  The hub's semantic vars all sit on Grain primitives, so the whole page
  followed the ramp re-point: zinc surfaces, cyan/sky accent, and the
  `--phase-2` teal rails land on the new indigo info ramp.
- zinc-sky.css: dark-mode glow extended to the hub's fill class
  (`.kit-progress-fill`, scoped `:not(.done)` so completed kits keep a
  clean emerald bar), and the inline accent-bg ink rule broadened to any
  `button[style*="background:var(--accent)"]` (hub's sync Export button).
- Verified light + dark computed styles on localhost: hero span, sign-in
  and Export buttons ink-on-sky in dark, indigo phase-2 rails, glow on
  in-progress fills only.
- NOT included (decide with Mike): the boxed section-title "pop"
  treatment from the mockups (charcoal→ink title plates, stat chips).

## [1.135.0] — 2026-07-15 — Power BI kit: Zinc & Sky rollout (kit 4 of the suite-wide rollout)

- `powerbi/index.html` now loads `assets/grain/zinc-sky.css` (SQL-shaped
  `.light` convention — existing selectors cover it; fills follow SQL
  naming, `.prog-bar`/`.skill-bar` glow confirmed).
- zinc-sky.css: dark-mode ink `#082032` extended to Power BI's extra
  accent/semantic-background components (`.lesson-num.done`, `#toast`,
  `.conf-chip.is-on` + its icon, and inline-styled workspace-tour
  buttons via `[style*="background:var(--accent)"]` with `!important`;
  resume-card inline white icon likewise).
- Verified light + dark computed styles on home (resume card ink-on-sky,
  unit progress + skill bars w/ glow, muted `#C3C7CE`) and the workspace
  tour surface (tour buttons ink-on-sky).

## [1.134.0] — 2026-07-15 — Python kit: Zinc & Sky rollout (kit 3 of the suite-wide rollout)

- `python/index.html` now loads `assets/grain/zinc-sky.css` (Excel-shaped
  `data-theme` convention — no new selector variant needed).
- zinc-sky.css: dark-mode ink `#082032` extended to Python's other
  accent-background components (`.tag.accent`, `.btn-run`,
  `.parsons-chip.placed`, `.fc-back`, `.signin-btn`, sprint start
  button) — same white-on-sky contrast fix as `.btn-primary`.
- Verified light + dark computed styles on home (resume card, readiness
  bars, progress fills w/ glow) and lesson surfaces (flashcard back,
  Parsons chips).

## [1.133.0] — 2026-07-15 — Excel kit: Zinc & Sky rollout (kit 2 of the suite-wide rollout)

- `excel/index.html` now loads `assets/grain/zinc-sky.css` (Mike approved
  the SQL pilot: "perfect, love it, roll it out").
- zinc-sky.css dark-component selectors generalized to cover BOTH theme
  conventions: SQL-family (`html:not(.light):not([data-theme])`) and
  Excel-family (`html[data-theme="dark"]`). Excel's glow targets its
  fill classes (`.prog-fill`, `.readiness-bar` — its `.prog-bar` is a track).
- Rollout plan + per-kit checklist: `HANDOFF-zinc-sky-rollout.md`.

## [1.132.1] — 2026-07-15 — SQL kit: dark-mode text too faint (Mike)

- Dark muted text brightened `#A6ABB3` → `#C3C7CE` (zinc-sky stone-300);
  passed WCAG before but read faint on near-black.
- Flashcard definitions are primary content — now full text color in
  both modes instead of muted.

## [1.132.0] — 2026-07-15 — SQL kit: "Zinc & Sky" palette pilot

Pilot of a new color direction on the SQL kit only, chosen after a
bake-off of 2026-modern palettes (Mike picked B for light, C for dark):
- New `assets/grain/zinc-sky.css` token override, loaded after grain.css
  in `sql/index.html`. Re-points the Grain primitive ramps, so no markup
  or component CSS changed.
- Light mode: cool zinc neutrals + deep cyan primary (replaces cream/clay).
- Dark mode: zinc near-black surfaces + electric sky accent, micro-glow
  on progress bars; resume-card text flips to deep ink on the light
  sky gradient; sky buttons use ink text (contrast).
- Semantic hues modernized: emerald success, red danger, amber warning,
  indigo info (so info never collides with the cyan primary).
- If the pilot sticks, roll the override into Grain tokens proper and
  extend to the hub + remaining kits.

## [1.131.0] — 2026-07-15 — SQL kit: JOIN Lab reworked to challenge-first with progressive scaffold

Mike follow-up on v1.130.0: focus should be the terminal + "try these on your own,"
the rest optional. Reworked the JOIN Lab:
- **Removed the "Examples to try now" grid** — the lab is now the challenges. Each of
  the 4 challenges has its own terminal you type into.
- **Progressive scaffold, no hint button.** A static callout tells the learner to give
  each one at least 3 tries and explains the help. Every wrong Run escalates: miss 1
  fills the first third of the answer into the editor + adds a guidance line, miss 2
  fills two thirds + another line, miss 3 drops in the full answer. The light-grey help
  block under each terminal is persistent and grows one line per miss. A correct run
  greens and resets the counter. (Reuses the kit's `_labFillPartial` scaffold helper.)
- **Schema + INNER-vs-LEFT walkthrough demoted to collapsed "Reference" cards** below the
  challenges; a one-line table summary stays inline. Verified in-browser: miss 1/2/3 fill
  1/3 → 2/3 → full with 1/2/3 grey help lines, correct run resets. Removed dead
  `JOIN_EXAMPLES` / explorer functions.

## [1.130.0] — 2026-07-15 — SQL kit: JOIN Lab redesigned as an explorer + new COUNT guide

Playtest-triage batch (Mike's feedback via the tracker).

- **JOIN Lab rebuilt as a flat "JOIN Explorer."** The old one-task-at-a-time
  pager (with the small clickable dots that were easy to miss) is gone. The
  Lab is now one live terminal plus everything visible at once:
  - **Examples to try now** — a grid of six ready-to-run joins (INNER, LEFT,
    LEFT+IS NULL gap, JOIN+COUNT, JOIN+SUM, JOIN+WHERE). One click loads the
    query into the terminal, runs it, and shows a "what you'll see" line.
  - **Walkthrough** — the INNER-vs-LEFT side-by-side comparison, now open by
    default instead of hidden behind a task.
  - **Now try these on your own** — four open challenges. Write each in the
    same terminal; a per-challenge **Help** button reveals the approach and a
    worked answer (with a one-click "load into terminal").
  Same two tables, same sql.js engine; the change is purely presentation +
  interaction. Removed the dead `_joinTaskIdx` / `runJoinQuery` / `toggleJoinHint`
  paths; the Aggregation Lab's shared runner is untouched.
- **New guide: COUNT in SQL** (`guides/sql-count-function/`). Beginner article
  on `COUNT(*)` vs `COUNT(column)` vs `COUNT(DISTINCT)`, the NULL rule, COUNT
  with GROUP BY, and how analysts use COUNT to verify a data migration
  (row-count reconciliation, duplicate detection, completeness). Linked from
  the GROUP BY lesson notes, the sitemap, and the guide cross-link footers.

## [1.129.0] — 2026-07-13 — SQL kit: Card Drills lab + Put It All Together capstone

- New Lab tab **Card Drills**: every one of the 38 flashcard concepts is now
  runnable — each card gets 2-3 graduated prompts on different columns/tables,
  a live terminal, reveal-on-demand answers, and per-card completion tracking.
- Flashcards now link straight into their drill ("Practice it in the Lab →"
  on the reveal face).
- New Lab tab **Put It All Together**: a 4-step capstone mini-analysis
  (filter/sort → join+aggregate → HAVING+CASE segmentation → CTE+window
  ranking) answering a real business question; each step auto-checked by
  comparing the learner's result set to the reference query's.
- New embedded practice dataset: `products` (12 rows) + `sales` (180 rows,
  deterministic seeded generator — same data for everyone, includes NULL
  regions and customers that only exist in `customers_old` for gap/NULL/
  reconciliation drills). Existing lab tables untouched, so all prior lab
  tasks and expected row counts still hold. No hosted dataset needed —
  research confirmed sql.js handles this size in-browser easily.
- MySQL-flavored date cards (CURDATE, DATE_SUB, DATE_FORMAT, DATEDIFF) get a
  callout in their drills teaching the SQLite equivalent the lab actually runs.

## [1.128.0] — 2026-07-13 — Flashcards definition-first + Bug Hunt spoiler fix

- Flashcards now show the DEFINITION first; flipping reveals the term
  (retrieval practice: recall the name from the meaning). Applied in 8 kits:
  SQL, Power BI, Excel, Python, Stats, Tableau, Chart Literacy, Forecasting.
  Interview kit left question-first (its cards are Q→A, so the question IS
  the prompt side).
- Bug Hunt (SQL + Power BI): the ⚠ issue line stated the answer right under
  the broken code. It's now hidden until you pick the correct fix (or revisit
  a completed bug). Prompt reworded to "Spot the bug, then tap the correct fix."

## [1.127.0] — 2026-07-12 — SQL Lesson 105: external deep-dive link

- SQL kit, Lesson 105 (Set Up a SQL Database): intro now links a "second take"
  AI walkthrough (Gemini share) that answers the lesson's two spaced-recall
  questions in depth — CSV → queryable table steps, `_raw` rationale, and the
  three post-import verification queries.

## [1.126.0] — 2026-07-12 — 📣 Gems-style "Say It Out Loud" rewrite across all 7 lesson kits

Read-aloud lines now narrate the actual displayed code line-by-line, in order,
the way the Steam Hidden Gems portfolio SQL does (`--SELECT (display) the Name
column`, `--WHERE (keep only) rows with at least 2,000 reviews`) — instead of
loose vocabulary definitions untied to the shown query:
- **Every chunk is a real fragment of the displayed code**, read in the order
  it appears; multi-part expressions broken into their own rows.
- **Plain-verb glosses** open each reading (display / pull from / keep only /
  sort by / collapse rows sharing…), with concrete values read with meaning.
- **Functions explained on first appearance, then phased out** — later lessons
  use the plain reading (repetition to reinforce, then trust the learner).
- Kept at most one or two essential vocabulary rows per lesson where the
  reading itself doesn't cover them; purely conceptual read-alouds untouched.
- Coverage: SQL 45 lessons · Power BI 20 · Excel 12 · Tableau 10 · Chart
  Literacy 9 · Forecasting 5 · Python 5 (most Python lessons were already in
  the style). `say` sentences and all other lesson fields unchanged.
- Verified: inline-script parse gate on all 7 files, de-test suite (one
  pre-existing SQL chart-eyebrow check unrelated to this change), legacy 24,
  render-smoke all pages clean.

## [1.125.0] — 2026-07-10 — 🔁 Cert kits: per-concept confidence rater + needs-review filter + lesson deep links

Closes the loop between the three cert kits and their parent kits (Mike's ask:
low-friction visible links back to kit concepts + self-grading + filter to
what needs reinforcing, like the kits' confidence rater):
- **Every study-guide bullet is now a ratable concept**: ✗ Not yet · ~ Almost ·
  ✓ Have it chips (same semantics as the kits' rater; click again to clear),
  persisted in each cert kit's state (`state.conf`).
- **Needs-review filter**: a second button beside Expand-all — "Filter: needs
  review (N)" — collapses the study guide to ONLY low/mid-rated concepts
  (sections force-open, See-it/misconception blocks hidden for focus; empty
  domains drop out). Home shows a "🔁 N concepts flagged for review" callout
  linking straight into the filtered view. Deep-linkable via `#review`.
- **82 per-concept lesson deep links** (`LESSON_LINKS`, keyed domain-bulletIdx):
  "Open the lesson →" on each bullet that has a matching parent-kit lesson,
  e.g. Sets → tableau L17, CALCULATE → powerbi L7, Tables → excel L13. All
  targets machine-validated against the parent kits' actual lesson ids.
- **Parent kits gained `#lesson-<id>` deep-link support** (tableau/excel/
  powerbi): a window-load hash handler calls `openLesson()` / `navigate('lesson')`
  — on load (not setTimeout) so deferred Chart.js is ready for lesson vizzes.
- Headless verified: syntax on all 6 touched files; every LESSON_LINKS key in
  bullet-array bounds; every #lesson target exists in its kit.

## [1.124.0] — 2026-07-10 — 🎖️ TWO MORE CERT KITS: Power BI (PL-300) + Excel (MO-210); SQL cert skipped by design

Cloned the Tableau Cert Prep shell (v1.123.0) for the two other worthwhile
analyst certifications, after web research verified current blueprints:
- **`powerbi-cert/` — Microsoft PL-300 (Power BI Data Analyst Associate).**
  Blueprint verified against the OFFICIAL Microsoft Learn study guide (skills
  as of April 20, 2026): Prepare 25–30% · Model 25–30% · Visualize & Analyze
  25–30% · Manage & Secure 15–20% (secondary sources disagreed; official guide
  wins). Facts: 40–60 Q / 100 min / pass 700 / $165 / renews yearly via free
  online assessment. 50-question practice exam (14/14/13/9), 100:00 timer,
  mc + multiple-response, estimated /1000 scaled score vs 700. Study guide
  misconceptions: clean-it-in-DAX-later ❌ · calculated column vs measure ❌ ·
  drill down = drillthrough ❌ · RLS binds workspace editors ❌. localStorage
  `apk-pbicert`.
- **`excel-cert/` — MOS Excel Associate (MO-210, Microsoft 365 Apps).**
  5 objective domains (Worksheets & Workbooks 25–30 · Cells & Ranges 25–30 ·
  Tables 10–15 · Formulas & Functions 15–20 · Charts 15–20). 35-question drill
  at the real exam's 50:00 pace (10/10/4/6/5). Because MO-210 is
  PERFORMANCE-BASED (live tasks in real Excel), the kit carries an explicit
  format warning + "rep it in-app" framing throughout; results framed as a
  knowledge check, not a score prediction. Misconceptions: hidden-data travels
  (Inspect Document) · Delete ≠ clear formats · formatted range ≠ Table ·
  $ = currency ❌ · rebuild-the-chart ❌. localStorage `apk-excelcert`.
- **SQL cert: deliberately NOT built.** Research verdict: no widely recognized
  entry-level SQL certification exists; sources consistently rank practical
  SQL + portfolio over any SQL credential, and point analysts at PL-300
  instead. Documented here so it isn't re-litigated.
- Wiring: hub cards (each beside its parent kit) + progress registry entries,
  sitemap, hub meta 12→14 kits, cross-links among all three cert kits' footers.
  Both kits headless-verified (script syntax, question counts/shapes, unique
  ids, stray-character scan). Free, no pass gate, non-affiliation footers.

## [1.123.0] — 2026-07-10 — 🎖️ NEW KIT: Tableau Certification Prep (`tableau-cert/`)

A dedicated Tableau Desktop Specialist cert-prep kit — the capstone item 8 from
`TABLEAU_CERT_HANDOFF.md`, built in the Final Exam Kit's Grain shell:
- **Home**: exam facts (45 Q / 40 scored / 60 min / 750 scaled to pass / $100 /
  never expires) + official domain-weight bars + pointers into the Tableau Kit
  (Units 4–5 were built for Domains 1–2).
- **Study guide**: all four blueprint domains as collapsible sections in the
  kit's teaching style — say-it-out-loud phrasings, "when to use which"
  decision aids, See-it mini-visuals, and a **misconception-to-bust callout per
  domain** (extract auto-updates ❌ · parameter filters by itself ❌ · story =
  dashboard ❌ · blue = dimension ❌).
- **Practice exam**: 45 questions weighted exactly to the blueprint
  (D1 11 · D2 16 · D3 11 · D4 7), timed 60:00 with auto-submit (or untimed
  practice mode), multiple-choice AND multiple-response ("choose all that
  apply", exact-match grading like the real exam), grade-at-submit only,
  estimated 100–1000 scaled score against the 750 pass line, per-domain
  results bars with study-section deep links. All tap-the-choice, no free text.
- Wired in everywhere: hub kit card + progress registry (`apk-tabcert`),
  sitemap, GA4 tag, footer cross-links (Tableau Kit, Chart Literacy, Final
  Exam, Tableau Archaeology). Free (no pass gate) — cert prep is an acquisition
  page. Non-affiliation note in the footer.
- Verified headless: `new Function` syntax check on all inline scripts +
  structural checks (45 unique ids, per-domain counts, mc/ms answer-shape
  validation) — all pass.

## [1.122.0] — 2026-07-10 — 🧪 SQL Lesson 105 (Set Up a SQL Database): learning-science pass + workflow diagram

Reviewed against the SQL Quest learning-science findings plus fresh research
(Mayer multimedia principles, worked-example fading, pretesting effect, setup-
lesson dropout patterns):
- **New `flow` diagram type** (`svgFlowDiagram`) in the SQL kit's inline-SVG
  chart system — numbered vertical step flow with per-step ⚠ failure and
  ✓ success callouts attached to each node (spatial contiguity), final verify
  step highlighted (signaling). Reusable via `SQL_CHARTS[id]`.
- **Lesson 105 uses it**: create db → import CSV → name `_raw` → verify, with
  each gotcha on the node it belongs to. The old "steps table" in the
  "See it on screen" slot was removed (redundancy principle — it duplicated
  the diagram and wasn't a query result).
- **Pretest prompt** in the story ("commit to a guess: import first or CREATE
  first?") — a low-stakes guess before the reveal improves retention even when
  wrong — plus a matching "why this order?" line in the Say It Out Loud
  breakdown to close the loop (self-explanation prompt).
- **"You'll know it worked when…" success check** added to the Gotcha notes
  (COUNT matches + SELECT * LIMIT 5 eyeballs clean) — the standard mitigation
  for setup-lesson dropout.
Competitor scan (SQLBolt, Select Star SQL, Khan Academy, Mode): none teach the
CSV-import step at all — keeping it, well-scaffolded, is a differentiator.

## [1.121.0] — 2026-07-08 — 🎮 Project Studio: per-stage "How Steam Hidden Gems handled this" callouts

The worked example now walks beside you through the Build phase instead of only
living on the home screen. Added an `ex` field to four analysis stages, rendered
as an accent callout under the best-practice note when that stage is expanded:
- **Prepare** — the impossible flat `MAX(Positive)=100` that started it all.
- **Process** — the broken-header fix in a clean copy, raw file untouched.
- **Analyze** — threshold tuning (5,175 → 175) + the Portal 2 / Batman catches.
- **Share** — leading with the top-25 table, scope/assumptions stated up front.
Just-in-time: the real project's move for a stage shows exactly when the user is
working that stage. Verified in-preview (all 6 stage cards render, callout shows
per open stage, no console errors).

## [1.120.0] — 2026-07-08 — 🎮 Project Studio: worked-example card now a per-stage guided tour

Expanded the Steam Hidden Gems card from a repo link into a concrete stage
walkthrough: the actual scope question used ("Which Steam games are hidden gems
I'd love but have never heard of?"), plus how the real project handled Prepare
(the broken-header catch), Analyze (evidence-driven threshold tuning, 5,175 →
175), and Share/validate (catching Portal 2 / Batman: Arkham City as bad
records). Turns the static example into a tour of a real project at each stage.

## [1.119.0] — 2026-07-08 — 🎮 Project Studio: Steam Hidden Gems worked-example card

Project Studio's home now shows a "Worked example" card above Your Projects:
Steam Hidden Gems, the finished portfolio project built with this exact
Scope → Plan → Build → Present workflow (SQL over ~125k Steam games → 175 gems).
Card links to the public GitHub repo, whose README documents every stage —
data-cleaning story, evidence-driven thresholds, scope/assumptions, validation.
Gives new users a concrete "this is what done looks like" target before they
scope their own project, and cross-links the portfolio repo from the kit.

## [1.118.0] — 2026-07-07 — 📖 GR-D COMPLETE: analogy-first openers on quiz explanations + Gotchas, all 6 lesson kits

The remainder of GR-D (intros were done in v1.18.0): every quiz explanation (`exp:`/`explain:`) and Gotcha (`notes:`) now OPENS with a real-world non-tech analogy or concrete scenario — or already did and was left alone. ~730 strings reviewed, 92 rewritten (Excel 25 · Stats 16 · Tableau 15 · Power BI 15 · SQL 11 · Python 10). Opening-sentence-only edits; technical content preserved; `say`/ral lines exempt (literal formula readings). Sample anchors: WHERE = bouncer at the door · LEFT JOIN = class roster with an optional sign-up sheet · window functions = rank written on each report card · p-value = "how weird is 9 heads in 10 flips?" · H₀ = courtroom's innocent-until-proven-guilty · filter context = the room a question is asked in · TOTALYTD = trip odometer · `df2 = df` = two name tags on one box · VLOOKUP = reading a receipt left-to-right · named range = a contact in your phone. Bonus content fix: Tableau's Top-N quiz explanation claimed Top N evaluates AFTER other filters — corrected to match Tableau's real order of operations (and its own build exp). Interview/Simulator/Final already use scenario-based feedback (lighter pass not needed). All green: 51-script parse gate, 121 de-test, 24 legacy, 13-page render smoke.

## [1.117.0] — 2026-07-07 — 📊 Tableau: What's-Wrong drills now SHOW the broken chart

8 diagnostic What's-Wrong items (flat bars, single YEAR bar, truncated Y-axis, stacked scatter, crushed dual axis, no-trend-line discrete pill, one-dot scatter, equal treemap tiles) now render the misbehaving chart they describe — zero-dep inline SVGs in a new `TAB_WRONG_SVG` map, wired via Excel's `svg:` field pattern into `renderWrong`. Deliberate scope call closing the all-exercise chart audit: chart-CHOICE questions ("which chart type fits?") stay text-only ON PURPOSE — drawing the chart would reveal the answer. With this, every exercise where seeing the chart aids diagnosis has one; SQL/Python/PBI/Stats exercise banks had no text-only diagnostic chart items (their chart lessons already draw via SQL_CHARTS/PY_CHARTS/PBI_CHARTS/Chart.js).

## [1.116.0] — 2026-07-07 — ✅ Final Exam: last free-text answers converted to tap-the-choice

The exam's 3 typed fill-in questions (e3 COUNTIF, s4 ORDER BY/LIMIT, p4 pandas groupby) are now multiple-choice with hand-authored distractors — the last surface where a legitimately-correct answer variation could be marked wrong is gone. Fill machinery removed (input render branch, answerFill, regex grading, fill CSS, orphaned escape helpers); saved typed answers migrated out of localStorage so they can't grade as permanently wrong.

## [1.115.0] — 2026-07-07 — 🧹 Finish-line polish sweep: open interface items closed + full stable-build test pass

Pre-paywall stabilization pass — every open non-paywall lesson/interface item from the ROADMAP + cleanup lists, plus a full automated test sweep.

**Interface items closed**
- **Home "Lessons" section rollout complete (SQL · Power BI · Python):** per-unit progress bars + a 3-item "Next up" list on each kit's Home, matching Excel/Tableau. Next-up surfaces accessible lessons only (never locked premium ones).
- **Stats home fixes:** Skill Readiness now derives from the LIVE lesson set by unit (was frozen to hardcoded lesson1–10 keys — Unit 0 and lessons 11–12 were uncounted); Resume button shows lesson POSITION, not raw id; added a "Next up" card.
- **Excel resume card fix:** LESSON number + watermark now show position, not raw id (a Unit-0 resume read "LESSON 101") — the same fix the D+E ports applied everywhere else, backported to the source kit.
- **Excel v2 Close stage:** now offers a lesson-bound "Practice this →" CTA (guided-primary), matching every other kit's Done card. Generic "Practice drills" button dropped in its favor.
- **Mobile:** standalone practice Parsons Check buttons are full-width thumb-height CTAs on ≤600px, and Parsons chips/pieces wrap instead of clipping (SQL/Python/PBI/Tableau/Stats; Excel already had both).
- **Cross-links:** Excel, Python, Interview, Simulator, and Final now link Chart Literacy + Forecasting in their sibling-kit lists (closes the Low-bucket consistency item).
- **Dead CSS removed:** .fill-input/.drill-input blocks from the fill→MC conversion deleted in 6 kits (Final keeps its — the exam legitimately uses typed answers).
- **README refreshed:** 12 apps incl. Project Studio, the 7-stage retrieval-first lesson flow + spaced recall, Practice-arcade links.
- **sitemap.xml:** added the missing projects/ entry.

**Verified (hub exam badges):** the per-kit mini-exam "✓ Exam" pass badge on the hub already satisfies the "mark kit complete on exam pass" follow-on — no change needed.

**Full test sweep (all green)**
- Parse gate: 51 inline scripts across 15 pages, 0 failures.
- Behavioral suite (de-test.mjs): 121 checks green.
- Legacy harness modernized (auth-sync + apkPass stubs; obsolete flag-feature checks removed; new tap-choice drill-integrity check; practice-this check now walks the v2 Close stage): 24 checks green.
- NEW runtime render-smoke: all 13 pages boot and render in a stubbed DOM with no undefined/NaN leaks.
- Link crawl: every internal href resolves; all 17 external URLs return HTTP 200.
- Content scan: no mojibake, no template leaks.

## [1.114.0] — 2026-07-07 — ✅ All-kits: revisit completed lesson walkthroughs

Playtest fix (Mike, sql inbox): once a staged lesson was completed, reopening it
landed on the "Done" card with no way back to earlier steps short of a
destructive Reset. Applies to SQL, Python, Power BI, Stats, Tableau (v2 stage
flow); Excel already shows the full walkthrough when done, so it's unchanged.

- **Stage dots are now clickable**: jump back to any stage you've already
  passed — and once the lesson is done, jump to ANY stage (hover shows the
  stage name). Non-destructive: your ✓ and quiz results stay.
- **← Back buttons added** on the Build It and Quick Check stages (they were
  the only stages without one), including the Quick Check retry re-render.
- **↺ Review lesson button** on the Done card: walks back to the start of the
  walkthrough without clearing completion (unlike ↺ Reset, which still exists
  for a true redo).

---

## [1.113.0] — 2026-07-06 — ✅ All-kits sweep: no auto-advance on lesson checks

Extends the v1.111.0 SQL fix (Mike's check-all-kits playtest blocker) to every
other kit with the same `setTimeout(...advance...)` pattern:

- **Python, Power BI, Tableau, Stats** (v2 stage flow, same shape as SQL):
  - Parsons reorder: correct answers now show "Correct — that's the right order."
    + a **Continue →** button instead of auto-jumping to the next stage after 900ms.
  - Build It: correct gets **Continue →**; wrong keeps the explanation on screen
    with **Try Again** + **Continue anyway** (was: auto-advance after 1.2–2.6s
    either way, wiping the explanation).
  - Quick Check: correct answers keep their explanation visible with a
    **Continue →** button (was: auto-advance after 1.2s). Wrong-answer
    Try Again / Continue anyway buttons already existed and are unchanged.
- **Power BI practice Parsons** (`checkParsons`): "✓ Correct order!" now holds
  with a **Continue →** button (guided mode and free mode both respected)
  instead of auto-navigating after 1.2s.
- **Excel** (older v2Continue flow): Parsons "✓ Correct!", Build "✓ That's it.",
  and Quick Check correct-answer explanations all now hold with a **Continue →**
  button instead of advancing 700ms later. Wrong-answer paths (Try Again /
  Skip / auto-reset of the Parsons chips) already behaved correctly and are unchanged.
- Swept clean (no auto-advance patterns found): interview, forecasting,
  chart-literacy, final, and the separate excel-lessons repo.
- All edited script blocks pass a headless Node syntax check.

## [1.112.0] — 2026-07-06 — 🗄️ SQL kit: "Set Up a SQL Database" lesson + Project Studio "New to this?" links

Both halves of Mike's portfolio-project feedback (he hit "import the raw CSV into
steam_games_raw" with no coverage of how):

- **SQL kit — new Unit 0 lesson (id 105, free): "Set Up a SQL Database."** The
  CSV → table bridge: SQLite/DB Browser workflow, CREATE TABLE + column types,
  the `_raw` untouched-original convention, and the COUNT(*) verify step. Full
  7-stage flow (story/RAL/viz/quiz/parsons/build) + 2 spaced-recall cues.
  SQL kit is now **47 lessons** (hub label updated).
- **SQL kit — hash deep links:** `sql/#lesson-105` (any lesson id) opens that
  lesson directly.
- **Project Studio — "📚 New to this?" links on plan steps.** Every step tagged
  with a tool now links to that tool's kit; the SQL load/import steps link
  straight to the new lesson. Render-time, so existing saved plans (Mike's
  Steam Hidden Gems project) get the links without re-generating the plan.

## [1.111.0] — 2026-07-06 — ✅ SQL kit: no auto-advance on lesson checks (playtest blocker)

From Mike's playtest-tracker feedback (2 bugs, both about lesson-flow checks):

- **Wrong answers no longer auto-advance.** The Build It step advanced to the next
  stage ~2s after a wrong pick (reported on Unit 0 "Keys & Why Tables Relate",
  question 5 of the lesson flow). It now shows **Try Again** (re-deals the question)
  and **Continue anyway**, matching the Quick Check's existing pattern.
- **Correct-answer explanations no longer vanish.** Quick Check, Build It, and the
  Parsons reorder all auto-advanced ~1s after a correct answer, yanking the
  explanation text off screen. All three now stay put and show a **Continue →**
  button, so the explanation reads at the learner's pace.
- Follow-up (roadmap): sweep the other kits for the same auto-advance patterns —
  Mike flagged this as a check-all-kits item.

## [1.110.0] — 2026-07-06 — 📊 Python + Power BI: track-lesson charts (Medium #6 slices 2+3 — track-chart work COMPLETE)

Same generators as v1.109.0's SQL slice, bundled because they share the component
(cycle-scoping rule). 7 chart-centric track lessons per kit, spec numbers matching
each lesson's own output table (kits intentionally have slightly different data):

- **Python** (`PY_CHARTS`, vars adapted to `--dim`/`--success`/`--err`): pct_change line ·
  cumsum line · funnel bars · margin bars (60/23/15) · variance diverging bars · box plot
  ($510 outlier) · Pareto (540→30, 71% at B).
- **Power BI** (`PBI_CHARTS`, SQL-clone vars): DATEADD MoM line · TOTALYTD line · funnel
  bars · margin bars · variance diverging bars · **histogram bars** (its 803 has real bin
  counts, so a histogram beats a box plot) · Pareto (600→30, 74% at B).

**All four tool kits with interview tracks (SQL · Python · Power BI + Excel's existing
charts) now show real visuals on chart-centric lessons.** Tableau draws its own Chart.js
viz; Stats has Chart.js lesson charts — neither needed this. Headless: 121 checks green.

## [1.109.0] — 2026-07-06 — 📊 SQL kit: real inline-SVG charts on chart-centric track lessons (Medium #6, slice 1)

The Phase-3 decision rendered track-lesson charts as data tables; this brings real
visuals back where they matter most — the chart-centric lessons — per the roadmap's
reconciliation note (charts where a visual teaches; tables stay elsewhere).

- **Zero-dependency parametric SVG generators** (line · bar with negative/diverging
  support · Pareto combo · box plot), all colors via CSS vars (dark + light), with
  `<title>` accessibility labels. No Chart.js — the kit stays static.
- **7 lessons charted** (`SQL_CHARTS` map, numbers match each lesson's result table):
  603 MoM line · 604 running-total line · 605 funnel bars · 702 margin bars ·
  705 variance diverging bars (color = verdict, not sign) · 803 box plot with the
  $540 outlier · 804 Pareto bars + cumulative % line.
- Chart card renders in the Worked Example stage AFTER the query-result table —
  the table stays the ground truth; the chart is the stakeholder view.
- Harness: chart checks added (ids valid, SVG renders, no NaN coords); apkPass stub
  added so premium track lessons render their real body headlessly. 117 checks green.

## [1.108.0] — 2026-07-06 — 🧠 Stats kit: Phase D+E parity — 🏁 D+E ROLLOUT COMPLETE (all 6 kits)

Final kit in the rollout. Stats specifics: numeric `unit` field (bridge condition adapted:
no bridge on unit 0), section-based lessons (no `ral`), quiz explanation field is `explain`.
Keys `spk-recalls`/`spk-recall-wins`/`spk-last-visit`.

- Spaced-recall engine (+1/+3/+7) with **16 hand-authored cue sets** (`STAT_REINFORCES`) —
  center/spread, sampling-bias, p-value-in-plain-language retrieval questions.
- Artifact bridge, retrieval-honesty note, recall-wins counter, return-visit greeting
  under the Home header; kit reset clears recall keys.

**With this, every lesson kit (Excel · SQL · Python · Power BI · Tableau · Stats) runs the
full learning-science stack: 7-stage retrieval-first flow + spaced recall + motivation layer.**
Headless: 115 checks green across the 5 ported kits (`de-test.mjs`).

## [1.107.0] — 2026-07-06 — 🧠 Tableau kit: Phase D+E learning-science parity

Fourth kit in the D+E rollout (after SQL/Python/Power BI). Tableau specifics: `S`/`save`/
`openLesson`+`lessonState`, renders into `view-lessons`; the Interface lesson's workspace-tour
button and the `prereq` story-fallback are preserved on Orient. Keys `tpk-recalls`/
`tpk-recall-wins`/`tpk-last-visit`.

- Spaced-recall engine (+1/+3/+7) with **32 hand-authored cue sets** (`TAB_REINFORCES`) —
  shelf-thinking, dimensions/measures, cert-domain retrieval questions.
- Artifact bridge at Orient, retrieval-honesty note on Try, recall-wins counter in Close,
  return-visit greeting on the Home resume card (already position-based — no fix needed).
- Kit reset clears the recall keys.

Headless: 92 checks green across SQL + Python + Power BI + Tableau.

## [1.106.0] — 2026-07-06 — 🧠 Power BI kit: Phase D+E learning-science parity

Same layer as the SQL (v1.104.0) and Python (v1.105.0) ports; Power BI is a SQL-clone
architecture so the port is 1:1 (keys `pbikt-recalls`/`pbikt-recall-wins`/`pbikt-last-visit`):

- Spaced-recall engine (+1/+3/+7), recall cards at Orient (Lesson 1's workspace-tour
  button preserved), got-it/nope, "Have it" clears.
- **39 hand-authored recall cue sets** (`PBI_REINFORCES`) — Power Query, DAX, and
  model-thinking retrieval questions.
- Artifact bridge at Orient, retrieval-honesty note on Try, recall-wins counter in Close,
  return-visit greeting on Home.
- Ride-alongs: resume card shows lesson **position** (was raw id); reset clears recall keys.

Headless: 69 checks green across SQL + Python + Power BI (`de-test.mjs`).

## [1.105.0] — 2026-07-06 — 🧠 Python kit: Phase D+E learning-science parity

Same layer as v1.104.0's SQL port, adapted to Python's Excel-shaped architecture
(`S`/`save`/`openLesson`, static Home resume card):

- Spaced-recall engine (+1/+3/+7; keys `ppk-recalls`/`ppk-recall-wins`), recall cards at
  Orient, got-it/nope buttons, "Have it" clears the queue.
- **42 hand-authored recall cue sets** (`PY_REINFORCES`, 2 retrieval questions per lesson).
- Artifact bridge at Orient (same-unit chains), retrieval-honesty note on Try,
  recall-wins counter in Close, return-visit greeting on Home (`ppk-last-visit`).
- Ride-alongs: Home resume card + watermark now show lesson **position** (was raw id —
  "Lesson 101" for Unit 0); per-kit and all-kit resets clear the new recall/visit keys
  (all-kit reset also clears Excel's and SQL's).

Headless suite generalized to a kit-parameterized `de-test.mjs` (private): 46 checks
across SQL + Python, all green. One cue rewritten (L13 Deep/Shallow Copy) after the
cue-relevance heuristic flagged it.

## [1.104.0] — 2026-07-06 — 🧠 SQL kit: Phase D+E learning-science parity with Excel

The Phase H structural port gave SQL the 7-stage v2 flow, but the Phase D (spaced recall)
and Phase E (motivation) layers were Excel-only until now. Ported per `EXCEL_POLISH_MASTER_PLAN.md`:

- **Spaced-recall engine** (+1/+3/+7 lesson positions): rating a lesson "Not yet"/"Almost"
  queues its recall cues; they resurface as a "Quick recall — no peeking" card at the Orient
  stage of later lessons. "I remembered it" counts a win; "Nope" re-queues at the next lesson.
  Re-rating to "Have it" clears the queue for that lesson. Keys: `sqlkit-recalls`, `sqlkit-recall-wins`.
- **46 hand-authored recall cue sets** (2 retrieval questions per lesson) in one auditable
  `SQL_REINFORCES` map, merged onto lesson objects at boot (runtime shape matches Excel's `reinforces:[]`).
- **Progressive-artifact bridge** at Orient ("Last time you built: X. Now you'll add to it.")
  for same-unit lesson chains (not on unit openers / Unit 0).
- **Retrieval-honesty note** on the Try stage ("This feels harder because it works…").
- **Recall-wins counter** in the Close stage ("N concepts recalled from memory so far").
- **Return-visit greeting** on Home on a new-day return (`sqlkit-last-visit`).
- Fixes riding along: Home resume card now shows the lesson **position** (was raw id — showed
  "Lesson 101" for Unit 0); AI Coach key migrated to the shared `apk-coach-key` (legacy
  `sql-coach-key` still read as fallback); Reset-all clears the new recall/visit keys.

Verified via a new private headless behavioral suite (23 checks: eval, cue coverage/shape/relevance,
v2 field integrity across all 46 lessons, recall queue round-trip, 46×7 stage-render sweep,
bridge/note/greeting rendering, link targets — all green). External links HEAD-checked 200.

## [1.103.2] — 2026-07-06 — fix: Project Studio "Generate with Claude" used a stale model ID

`claude-sonnet-4-5-20250514` is a deprecated dated snapshot; the API returned a `not_found_error` whose message (just the model name) surfaced as the whole error, misleadingly. Switched to `claude-sonnet-4-5` (no date suffix) — matches the working model ID already used by Excel's Mode 3 coach and the Simulator kit.

## [1.103.1] — 2026-07-06 — fix: Project Studio Next button stuck disabled while typing

Question/criteria textareas skip a full re-render on every keystroke (by design, to keep cursor focus), so the scope wizard's Next button never re-checked validity after the first render — it stayed disabled even once you'd typed a valid answer. Added `refreshNextBtn()`, called from `scType`/`scCrit`, which re-evaluates `scopeStepValid()` and toggles the button directly without re-rendering the view.

## [1.103.0] — 2026-07-06 — 🧭 Project Studio — new "Projects" section

New kit at `projects/`: a portfolio-project builder that walks a learner from a vague idea to an interview-ready project through four phases, teaching real analyst workflow along the way.

- **Scope** — 7-step intake wizard (domain → one-sentence question → measurable criteria → data-feasibility check per criterion (direct/proxy/cut) → define the deliverable → pick tools → stamped scoping doc). Job-first tool guidance: Excel/SQL/Tableau flagged as the recommended core, Power BI/Python optional.
- **Plan** — the step-by-step, three sources: (a) a guided template generated from the scope + chosen tools, (b) paste/write your own (`## Stage` headings + `[skill]` tags parsed into stages), (c) optional Claude draft — BYOK direct-browser call (Sonnet, shared `apk-coach-key`), scope doc → strict-JSON plan. All three land in the same editor (edit/add/delete/tag steps) before locking.
- **Build** — the plan as an accordion checklist over the six industry-standard analysis stages (Ask → Prepare → Process → Analyze → Share → Act), each stage with a best-practice mentor note (raw-data hygiene, cleaning logs, thresholds from real distributions, lead-with-the-answer). Per-step notes; progress bar; Present unlocks when all steps are done.
- **Present** — deliverable checklist seeded from the scope (README, methodology, published dashboard link when relevant, .sql file, workbook hygiene), 90-second-walkthrough interview tip, and a one-click **project doc export** (copy or download .md: scope + full plan with notes + checklist — a ready README skeleton).
- Hub: new Project Studio kit card (`data-kit="projects"`, amber accent, "Portfolio · New" badge) above Keygarden; excluded from progress/continue tracking by design.
- Single-file vanilla JS, GRAIN design system, dark-mode via the cross-kit `apk-theme` contract, state in `localStorage['apk-projects-v1']`. Parse gate clean (projects + hub).

## [1.102.0] — 2026-07-05 — 🔓 Premium-unlocked badges — **Medium #5 COMPLETE**

Buying now *feels* like unlocking something instead of features silently working. All new state/badge logic is centralized in `assets/apk-pass.js`, so each premium surface gets a small, uniform change.

**Source of truth (Mike's call): genuine redemption, not the pre-launch free bypass.** `apkPass.isUnlocked()` free-bypasses to `true` for everyone until Aug 1, so it can't drive an honest "you unlocked this" badge. New `apkPass.hasRedeemed()` reads the *real* local unlock (redeemed code, unexpired), and `apkPass.isMember()` = `hasRedeemed()` OR a signed-in account entitlement (`hasInterviewPass()`, hydrated async and cached in `_acctPass`).

- **`apkPass.lessonBadge()`** — three-state pill on every premium lesson card: `✓ Unlocked` (member, green), `Premium · free now` (free-launch preview), `🔒 Premium` (locked). Replaces the old lock-icon-only treatment.
- **`apkPass.unlockedBanner(noun)`** — green "Unlocked. This premium lesson is part of your All-Access Pass." banner atop a premium surface a member has opened.
- **`apkPass.celebrateUnlock()`** — one-time "You've unlocked the All-Access Pass" toast, fired once per browser after a genuine unlock (guarded by an `apk-pass-celebrated` flag shared across all kits, so it shows once for the whole suite). Called on every kit load; no-ops unless a member who hasn't seen it.
- **`apkPass.hydrateAcct(rerender)`** — async-checks the Supabase account entitlement; if it resolves true, caches it, re-renders, and fires the celebration. Safe no-op without the auth layer / when signed out.
- **Applied to:** the 4 tool kits with interview tracks (Excel, SQL, Python, Power BI — card pill + lesson banner + init) and the fully-gated Final Exam kit (home banner + init). Tableau/Stats have no premium content (no `id≥500` tracks, don't load `apk-pass.js`) — correctly untouched. The Interview kit (free) and Simulator (BYOK) aren't pass-gated — no badge applies.
- CSS for pills/banner/toast added to `apk-pass.js`'s injected `<style>`, themed via existing CSS vars with hard-coded fallbacks. Parse gate clean across all 5 touched kits + the shared JS.

## [1.101.4] — 2026-07-05 — ⚖️ Privacy & Terms: accurate about optional sign-in + sync

Follow-up to Medium #4. With optional Supabase sign-in (email/password or Google) and cross-device progress sync live, the legal docs were factually inaccurate. Corrected against the real data model (`SUPABASE_INTEGRATION.md`: Auth stores email/identity; `user_progress` syncs progress; `user_entitlements` holds paid access; no-account use stays local):
- **privacy.html** — "The short version" no longer claims "no accounts, no logins… we don't ask for your email"; now: no-account use is local-only, optional sign-in stores your email + syncs progress. Added a new **"Account & sync data (only if you sign in)"** collection item naming Supabase as the backend. Qualified the on-device progress claim with "if you don't sign in." Added authentication/sync to the providers list and account-deletion to "Your choices." Bumped "Last updated" to July 5, 2026.
- **terms.html** — dropped the false "runs entirely in your browser with no login" clause; kept the accurate unlock-code + local-storage access model and noted sign-in is optional (progress sync only). "Last updated" → July 5, 2026.

## [1.101.3] — 2026-07-05 — 🔑 Retire stale "no login / no telemetry" copy — **Medium #4 COMPLETE**

Optional Supabase sign-in + cross-device sync and GA4 analytics are live, so "no login" / "no telemetry" marketing claims are outdated. Reframed to the hub's positioning ("free to start · optional sign-in to sync · progress syncs when you sign in"):
- `README.md` — "no install, no login, no telemetry" → "no install, free to start — with optional sign-in to sync across devices."
- `chart-literacy` + `forecasting` — meta description "No install, no login" → "No install, free to start"; footer "…no login. Your progress is saved only in this browser." → "…Your progress is saved in this browser, and syncs across devices when you sign in."
- `final` + `simulator` footers — dropped the false "No telemetry" chip (both load GA4).
- Hub arcade note — dropped "No sign-up."
- Hub hero already said "Sign in to sync across devices" (unchanged). Parse gate clean across all touched kits.

⚠️ **Out of scope, flagged separately (spawned task):** `privacy.html` + `terms.html` still claim "no accounts, no logins… progress never leaves your device" — now factually false with sign-in/sync live. Left untouched here because an accurate rewrite needs the real data-handling facts (what the sync stores/retains) + Mike's review — it's a legal doc, not marketing copy.

## [1.101.2] — 2026-07-05 — 🔍 Attempt-vs-correct: close the last Tableau gap — **Medium #3 COMPLETE**

Medium #3 asked to show the learner's attempt beside the correct answer post-submit. **Finding:** already implemented broadly — the v2 **Compare** stage renders an explicit "Your attempt | Correct answer" grid for the Parsons drill in all 6 kits (`_v2ParsAttempt` / `compareHTML`), and the MC **Quick Checks** reveal the picked option + the correct option + an explanation in Excel, Python, SQL, Power BI, and Stats. The **one** gap: Tableau's Quick Check marked the wrong pick red but never revealed which option was correct (it showed the prose explanation, then reset for a retry).
- Tableau ([tableau/index.html](tableau/index.html), `checkQuiz`): on a wrong answer, now also highlights the correct option (matching Stats' pattern) so the learner sees attempt-vs-correct before the retry reset. One-line behavior fix, parse clean (5/5).
- DoD met: every drill type that captures an attempt now shows the attempt next to the correct answer, in all 6 kits.

## [1.101.1] — 2026-07-05 — 🧹 Retire the dead "On the job" blurb render — **Medium #2 COMPLETE**

Medium #2 asked to stop showing the "On the job" role blurb on general lessons (noise reduction). **Finding:** it was already invisible everywhere — the block existed only in the Excel kit and was gated `flow!=='v2'`, but all 51 Excel lessons are now `flow:'v2'` (Phase-H rollout), so it hadn't rendered for any user since the migration. No other kit has the block.
- Removed the unreachable render line ([excel/index.html:2197](excel/index.html)); the string terminator moved up to the `intro` line. The 24 hand-written `onthejob` blurbs stay as **dormant data** on the core lessons (cheap, reusable) per Mike's call — not deleted.
- DoD met: general lessons show no on-the-job blurb (they already didn't); nothing else changed. Parse gate clean (4/4).

## [1.101.0] — 2026-07-05 — 🎮 Hub "Practice arcade" section — **Medium #1 COMPLETE**

Added a **Practice arcade** section to the hub (`index.html`), below the 12 kits, cross-promoting the six shipped analyst skill-games so learners discover them:
- **SQL Quest** (SQL tower-defense), **Analyst Sprint — Excel**, **Analyst Sprint — SQL** (timed formula/query drills), **Spreadsheet Archaeology** + **Tableau Archaeology** (narrative job-sims), **SQL Dry Run** (timed exam/interview rehearsal). All six URLs verified live (HTTP 200) before linking.
- Reuses the existing `.kit-card` component + a new `.arcade-note` lead line; each card is an external `target="_blank" rel="noopener"` link with a one-line hook. Cards intentionally carry **no `data-kit`** so they don't hijack the "Continue where you left off" resume target or the progress renderer.
- HTML/CSS only; inline-script parse gate clean (4/4 blocks). Placement + game list confirmed with Mike.

## [1.100.1] — 2026-07-05 — 📊 Readiness meter counts the new lessons — **High #5 COMPLETE**

The home "skill readiness" meter ignored every lesson added after the original 12. **Root cause:** SQL, Python, and Power BI built their skill bars from **hardcoded lesson-id lists** (`[1,2,3,4]`, `[5,6,7,8]`, `[9,10,11,12]`) — so Unit 0 (foundations) and all four interview-track units (Data Migration · From Question to Metric · Financial Analysis · Advanced Analyst Toolkit) were invisible to both the bars and the % denominator. A learner could finish the whole track and the meter wouldn't budge.

Fixed all three to derive the meter from the **live** `DATA.LESSONS` set, bucketed by unit (Excel's model), so every lesson is counted and completing any lesson moves the score:
- Skill areas now match on unit name (`Unit [01]:` → Foundations, `Unit 2:`, `Unit 3:`, `Unit [4-7]:` → a combined "Interview Tracks" bar), covering Units 0–7 with nothing dropped.
- Completion still = the lesson's existing `doneLessons`/`lessonsDone` flag, which is set when the learner reaches the v2 **Done** stage (per the July-5 completion-model decision — practice drills stay optional).
- Also fixed stale "You've finished all **12** lessons" copy in SQL/Power BI → live `${total}`.

**Excel & Tableau were already live** (derive from units); **Stats** has no skill breakdown (simple live `done/total` card). CSS-only-adjacent (JS logic), all 3 parse clean. Untested in browser.

---

## [1.100.0] — 2026-07-05 — ✅ Free-text drills → tap-the-choice (grading-trust) — **High #4 COMPLETE**

Killed the last free-text drill inputs that graded by string match — where a legitimately-correct typed answer (a spacing/case/variant difference) could be marked wrong. Converted every surviving free-text practice drill to tap-the-choice with **hand-authored, verified distractors**, following Excel's existing `.bug-choice` pattern (`correct = choices[0]`, `_shuf` at render, tap → `data-correct` → disable-on-correct). Excel was already done (v1.78.0) and was the model.

Converted (standalone practice / guided-path drills):
- **SQL** — Fill-in-the-Blank (16 items): each blank now offers 4 SQL keywords (correct + 3 plausible-but-wrong, e.g. `LEFT/RIGHT/INNER/FULL`, `HAVING/WHERE/QUALIFY/FILTER`).
- **Python** — Fill (14) **and** "Describe → Python" / ESQL (14, was "Write the code…" free text): 4 pandas/Python code-line options each.
- **Power BI** — Fill (12): 4 DAX options each (e.g. `SUM/SUMX/TOTAL/ADD`, `DISTINCTCOUNT/COUNTDISTINCT/UNIQUECOUNT/DISTINCT`).
- **Stats** — Fill (12): 4 stats-term options each (e.g. `mean/median/mode/range`, `0.05/0.01/0.10/0.50`).

`renderFill`/`renderEsql` rewritten to tap; `checkFill`/`checkEsql` replaced with `pickFill`/`pickEsql` (per-kit: SQL/PBI use a `_fillAdvance` Next button + `markDone('doneFills',id)`; Python/Stats mirror their own `pickBug` with `markDone(...,idx)`). **Progress keys unchanged** (`doneFills`/`fillsDone`/`S.done['fills'+idx]`), so no saved progress is invalidated. All 4 kits parse clean (0 errors); no stale `checkFill`/input refs remain. Distractors were authored to be real-but-wrong for that specific blank (a too-obvious or actually-correct option would defeat the drill). **Minor leftover:** the now-unused `.fill-input`/`.drill-input`/`.correct-in`/`.wrong-in` CSS classes are harmless dead code (cleanup candidate). Untested in browser.

---

## [1.99.2] — 2026-07-05 — 📱 Mobile nav overlapping the page title — **High #3 COMPLETE**

Fixed the "jumbled / overlapping title text on some kits" bug. **Root cause:** SQL/Python/Power BI/Tableau/Stats set `nav{flex-wrap:wrap}` with a **fixed `height:56px`** (Tableau/Stats) — so on a narrow phone the tab bar wrapped to a second row that overflowed the fixed-height sticky nav and landed on top of the page `<h1>` below it. Exactly the "fix applied to some kits but not all" Mike flagged: **Excel already forced `nav{flex-wrap:nowrap;overflow-x:auto}` on mobile** (single scrollable row, the known-good pattern); SQL/Power BI only half-mitigated by hiding the brand; Python/Tableau/Stats had no fix.

Added Excel's mobile rule to the other 5 kits' ≤600px block:
```
nav{flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none}
nav::-webkit-scrollbar{display:none}
```
The tabs already carry `white-space:nowrap`, so their content min-width resists squishing and the row scrolls horizontally instead of wrapping — no second row, nothing overlaps the title. CSS-only, no logic. All 5 parse clean. **Diagnosed + fixed by inference (the fixed-height + wrap is a textbook overlap); Mike to confirm on the screen he saw.** Untested in browser.

---

## [1.99.1] — 2026-07-05 — 📱 Mobile text-overflow sweep (all 6 kits) — **High #2 COMPLETE**

Fixed long formula/query strings clipping off the right edge of cards on narrow viewports (Mike's June-29 screenshot: an Excel "Nested IF" tap-the-formula option ran off the card). Excel already had the wrap protections from v1.78.0; the other 5 kits never got that sweep. Added `overflow-wrap:anywhere` / `word-break:break-word` to the code-bearing elements so long tokens wrap or scroll instead of clipping:

- **`.quiz-opt`** (SQL · Python · Power BI · Tableau · Stats) — build/quiz options that can hold formulas/queries → `overflow-wrap:anywhere`.
- **`.v2-pars-chip`** (all 5) — Try-stage parsons chips were `white-space:pre` (no wrap) in SQL/Python/Power BI → switched to `pre-wrap` + `overflow-wrap:anywhere;word-break:break-word;max-width:100%` (Tableau/Stats were `pre-wrap`, added the break props).
- **`.v2-compare-code`** (Tableau · Stats) and **`.code-block`** (Tableau) — `pre-wrap` with no long-token break → added `overflow-wrap:anywhere;word-break:break-word`.

Code display blocks that were already safe were left alone (`.ral-sql`/`.ral-code`/`.code-block` with `white-space:pre;overflow-x:auto` scroll horizontally; Excel/`.v2-code-block` already had wrap). CSS-only, no logic. All 6 kits parse clean (0 errors). **Scope note:** covers the v2 lesson flow + shared code classes; the older standalone practice-drill drag pieces (`.pars-piece`) weren't touched. Untested in browser (Mike verifies on his phone).

---

## [1.99.0] — 2026-07-05 — 📱 Mobile action-button rollout to the other 5 kits — **High #1 COMPLETE**

Rolled the v1.98.0 Excel mobile-CTA pattern to **SQL · Python · Power BI · Tableau · Stats**, closing High-bucket item #1. Each kit's v2 lesson flow now makes the primary stage CTA (Orient's "See how it works", "Try it yourself", "Check order", "Build it", "Next lesson") a **full-width, 48px-min, 15px thumb-height button on mobile (≤600px), placed at the bottom of its button row (closest to the thumb)**; secondary Back/Skip stay small on the row above.

Implementation notes (the kits are NOT uniform):

- **SQL & Power BI** wrap their stage buttons in `.row` (already `flex-wrap:wrap`); **Python, Tableau, Stats** use inline `<div style="display:flex">` rows with no wrap. A CSS-only `.v2-stage-card div[style*="display:flex"]{flex-wrap:wrap}` forces those inline rows to wrap so the full-width primary drops to its own line — no template edits needed.
- **Stats' primary CTA is plain `.btn`** (not `.btn-primary`) — targeted with `.btn:not(.btn-outline):not(.btn-sm)`; it also had no ≤600px media block, so one was added.
- `order:2` on the primary pushes it below Back/Skip (bottom = thumb-reachable).

CSS-only, no logic touched. All 5 kits' inline scripts parse clean (0 errors). **Scope note:** this covers the v2 lesson flow (the main loop). The older standalone *practice-drill* Check buttons (guided path) still use plain `.btn` mid-card and were left as a minor follow-up. Untested in browser (Mike verifies on his phone).

---

## [1.98.0] — 2026-07-04 — 📱 Mobile submit/action button placement (Excel pilot) — High #1

First High-bucket item from the June 29 mobile-playtest batch. Mike's complaint: on a phone the submit/Check button sits in an awkward spot and you have to hunt for it. **Finding:** every Excel drill is now tap-based (chips / multiple-choice) — no free-text inputs remain — so the literal "keyboard covers the button" case is gone; the real friction is the primary action not being a big, obvious, thumb-reachable target. Adopted the item's own **"full-width bottom CTA"** pattern (mobile ≤600px only, desktop unchanged):

- `.v2-continue .btn` (every stage-advance CTA: "See the formula →", "Now you try →", "Build one yourself →", "Next lesson →") → full-width, 14px padding, 15px, thumb-height.
- Try-stage Check/Reset row → new `.v2-drill-actions` class, buttons grow to fill with a 46px min tap target.
- Close-stage actions → new `.v2-close-actions` class, stacked full-width (Next lesson is the hero).
- Standalone-practice `.check-row .btn` → 46px min tap target.

CSS-only + three class hooks; no logic touched. Verified: inline scripts parse clean (0 errors). **Excel is the pilot; rolls to SQL · Python · Power BI · Tableau · Stats next — but each kit has its own v2 markup (SQL/PBI/Stats render one stage-card at a time via `.v2-stage-card` + a stage index; Excel reveals all stages with `.v2-continue`), so the rollout is per-kit tailoring of the same full-width-CTA idea, not a copy-paste of these class names.** Untested in browser (Mike checks live).

---

## [1.97.0] — 2026-07-03 — 🏗️ Phase H1-B: Stats v2 lesson data — Units 2+3 (8 lessons) · **PHASE H COMPLETE**

v2 fields (parsons/compare/build/close/unlock) authored for Probability Basics, Normal & Z-Scores, Sampling & Bias, Correlation vs Causation, Hypothesis Testing, P-Values, A/B Testing, Confidence Intervals. Builds are applied analyst judgment calls (peeking at an A/B test early, significant-but-negligible effects, self-selected reviews, firefighter confounding). **All 16 Stats lessons now route through `v2StatBody` — Stats H1 is complete, and with it the entire Phase H rollout: all 5 kits (SQL · Python · Power BI · Tableau · Stats) run the 7-stage v2 flow with AI Coach.** Untested in browser.

---

## [1.96.0] — 2026-07-03 — 🏗️ Phase H1-A: Stats v2 lesson flow — engine + Unit 0/1 pilot (8 lessons)

The 7-stage v2 flow ported to the Stats kit, adapted to its section-based architecture:

- `v2StatBody` renders inside `view-lessons` via the existing `openLesson`/`renderLesson` path; stage state in `S.lessonStage` (`spk` localStorage); `openLesson` already activates the view before render, so the Chart.js canvas-0×0 trap stays handled — `drawStatChart` re-invoked after every stage-1 injection
- Worked Example renders `sections` (Stats has no `ral`): code sections show code + Step-by-step expanded; prose-only sections become the "More detail" layer (`stat-lesson-mode`); concept lessons (no code, Unit 0) show everything and hide the toggle
- AI Coach Modes 1+3 (Haiku stuck-help on Try/Build, Sonnet gap analysis on Compare) with the shared `localStorage['apk-coach-key']`; key field added to the Settings modal
- v2 CSS block mapped onto Stats vars (`--bord`/`--ok`/`--txt`), new `quiz-opt` + `unlock-card` styles, color-mix tints (no baked hex); `resetLesson` also clears stage + attempt state
- Unit 0 + Unit 1 v2 data authored (8 lessons); Distribution Lab and all drills untouched

---

## [1.95.1] — 2026-07-02 — 📝 Phase H2: Stats content review — 4 fixes

Four-audit pass (accuracy / relevance / friction / style) over all 16 Stats lessons + drills, cards, glossary. Content-only:

- **Encoding fix:** `Hâ'€` mojibake → `H₀` in 10 places (Lesson 13 quiz, a fill-in, two drills, a parsons explain, flashcard, glossary ×2)
- **Lesson 7 (Percentiles & IQR):** corrected `np.percentile` outputs to what numpy actually returns with interpolation — Q1 122.5 / Q3 167.5 / IQR 45 / fences 55 & 235 (was 120/170/50/45/245) in code, steps, and viz caption
- **Lesson 15 (A/B Testing):** `proportions_ztest` on 25/500 vs 35/500 gives p ≈ 0.18 (z ≈ 1.33, two-sided), not the claimed 0.098 — same "not significant" conclusion, right number
- **Lesson 16 (Confidence Intervals):** SE = 5.0 (was 5.1) and CI = ($135.3, $157.9) (was $135.1–$158.1) — verified numerically

Relevance and style audits passed with no changes: analyst-job framing (revenue, A/B tests, survey bias) and mentor voice are consistent across all 16 lessons.

---

## [1.95.0] — 2026-07-02 — 🏗️ Phase H1-C: Tableau v2 lesson data — Units 4+5 (7 lessons)

v2 fields authored for the cert-domain units: Live vs Extract decision path, join/union/relationship fork (with the double-count trap as the Build), data-properties tidy pass, sets on Color vs Filters, hierarchy drill, parameter wiring, dual-axis synchronize rule. **All 32 Tableau lessons now route through `v2TabBody` — Tableau H1 is complete (fifth of five tool kits on the v2 flow; Stats next).** Untested in browser.

---

## [1.94.0] — 2026-07-02 — 🏗️ Phase H1-B: Tableau v2 lesson data — Units 2+3 (16 lessons)

v2 fields (parsons/compare/build/close/unlock) authored for Building Better Vizzes and Dashboards & Best Practices. Parsons arrange real shelf workflows (Top-N + context filter order, scatter disaggregation via Detail, treemap build, geographic role before map); Build distractors are real Tableau mistakes (sorting months by value, syncing mismatched axes, 7-slice pies). Untested in browser.

---

## [1.93.0] — 2026-07-02 — 🏗️ Phase H1-A: Tableau v2 lesson flow — engine + Unit 0/1 pilot (9 lessons)

The 7-stage v2 flow (Orient→Example→Try→Compare→Build→Check→Close) ported to the Tableau kit, adapted to its own architecture:

- `v2TabBody` renders inside `view-lessons` via the existing `openLesson`/`renderLesson` path; stage state in `S.lessonStage` (`tpk` localStorage)
- Worked Example stage renders Tableau's `ral` shelf-array (`{shelf,lines,html}` blocks) + the Chart.js "See it on screen" viz — `drawLessonChart` re-invoked after every stage-1 injection so canvases draw
- AI Coach Modes 1+3 (Haiku stuck-help on Try/Build, Sonnet gap analysis on Compare) with the shared `localStorage['apk-coach-key']`; key field added to the Settings modal
- Focus/Details toggle (`tab-lesson-mode`), honest unlock card, per-lesson reset extended to clear stage + attempts
- Viz Builder, Workspace tour (still linked from the interface lesson's Orient stage), and all drill engines untouched
- Unit 0 (foundations) + Unit 1 (fundamentals) authored: 9 lessons

---

## [1.92.1] — 2026-07-02 — 📝 Phase H2: Tableau content review (accuracy · relevance · friction · style)

Full four-audit content review of all 32 Tableau lessons plus the drill banks (fills, bugs, wrong-answer, parsons, ESQL, cards, glossary) — the fifth kit in the Phase H rollout, content review before structural port. The content held up well; four defects fixed, no rewrites needed:

- Lesson "What Aggregate Means": example math now consistent — SUM = $1,824 with AVG $152 × COUNT 12 (was $1,820)
- Lesson "Aggregation in Tableau": viz table `COUNT(*)` → `COUNT(Units)` — `COUNT(*)` isn't Tableau syntax and now matches the RAL breakdown (132 ÷ 12 = 11 ✓)
- Lesson "Build a Map": "Chloropleth" → "Choropleth" (spelling)
- Cards: "Dual Axis" card said "two measures sharing one axis" — that's a combined axis; now reads "overlaid, each on its own axis," matching the Dual-Axis lesson

Relevance, friction, and style audits passed clean: mentor voice consistent, story chain intact across all 32 lessons, no jargon-first explanations, drill answers verified against lesson content. Content-only; no UX change.

---

## [1.92.0] — 2026-07-02 — 🏗️ Phase H1-C: Power BI v2 lesson data — Units 4–7, all 4 tracks (23 lessons)

v2 stage flow extended to every remaining Power BI lesson. **All 39 Power BI lessons now route through `v2PbiBody` — Phase H1 structural port is complete for the Power BI kit** (fourth of five; Tableau next after testing).

- **Unit 4: Data Migration** (401–405) · **Unit 5: From Question to Metric** (601–606) · **Unit 6: Financial Analysis** (701–706) · **Unit 7: Advanced Analyst Toolkit** (801–806)
- Parsons arrange real DAX (CALCULATE arg order, VAR-before-RETURN, VAR capture before FILTER context shifts) or Power Query workflows (profile → dedupe → cleanse → type → reconcile)
- Build distractors are real Power BI mistakes: SUM on an ID column, flipped conversion ratios, Left vs Right Anti direction, / instead of DIVIDE, measure-vs-column for slicers
- Untested in browser (build sprint)

---

## [1.91.0] — 2026-07-02 — 🏗️ Phase H1-B: Power BI v2 lesson data — Units 2+3 (ids 5–12, 8 lessons)

v2 fields (parsons/compare/build/close/unlock) authored for the DAX & Measures and Reports & Insights units. Parsons include the CALCULATE expression-then-filter order, the DIVIDE margin shape, the measure-stack YoY build, and the filter-scope ladder. Untested in browser.

---

## [1.90.0] — 2026-07-02 — 🏗️ Phase H1-A: Power BI v2 lesson flow — engine + Unit 0/1 pilot (8 lessons)

Structural port of the v2 lesson flow (Orient→Example→Try→Compare→Build→Check→Close) to the Power BI kit, adapted to its `state`/`navigate`/`renderLesson` architecture:

- v2 CSS block (Grain `color-mix` tints), stage engine (`getPbiStage`/`setPbiStage`, `v2pbi-` DOM ids), parsons chip tap/check, build pick, quiz answer/retry with Continue-anyway, per-lesson reset, Focus/Details toggle (`localStorage['pbi-lesson-mode']`)
- AI Coach Modes 1+3 (Haiku stuck-help on Try/Build, Sonnet gap analysis on Compare) — key SHARED with Excel/Python via `localStorage['apk-coach-key']` (note: SQL still uses its own `sql-coach-key`)
- Settings → AI Coach key field (save/persist)
- Lesson 5 ("The Power BI Interface") keeps its interactive workspace-tour button, now on the Orient stage
- v2 fields authored for Unit 0 (ids 101–104) + Unit 1 (ids 1–4)
- Untested in browser (build sprint)

---

## [1.89.1] — 2026-06-30 — 🔍 Phase H2: Power BI content review complete

Full accuracy / relevance / friction / style audit of all 39 Power BI lessons. Cleanest kit yet — the DAX content verified accurate (no-native-CORR and no-native-NPV facts, TOTALYTD / DATEADD / SWITCH(TRUE()) / ALLSELECTED patterns all canonical). Two fixes:

- **id:101 (Lesson 1)** — quiz was ambiguous: two of the four options described the same correct behavior (plain SUM is safe at line-item grain), so a learner picking either got inconsistent grading. Rewrote the question to ask WHERE line-item grain becomes dangerous (answer: relationships/fan-out, not plain SUM) with three genuinely wrong distractors
- **id:11 (Lesson 15)** — story said "Two or three accent colors maximum" while the code card and say-line teach "1-2 accent colors max"; story now matches

Content review phase complete for Power BI; H1 structural port (v2 flow) is next.

---

## [1.89.0] — 2026-06-30 — 🏗️ Phase H1-D: Python v2 lesson data — Units 4–7, all 4 tracks (24 lessons)

v2 stage flow extended to every remaining Python lesson. **All 42 Python lessons now route through `v2PyBody` — Phase H1 structural port is complete for the Python kit** (second of five; SQL done, Power BI next after testing).

- **Unit 4: Data Migration** (401–406) · **Unit 5: From Question to Metric** (601–606) · **Unit 6: Financial Analysis** (701–706) · **Unit 7: Advanced Analyst Toolkit** (801–806)
- All parsons authored as strict dependency chains (each line uses the previous line's variable — one valid order); notable: the quick ratio derived FROM the current ratio, the funnel helper as a def-body puzzle, describe()'s max/Q3 tail-check
- Build distractors are real pandas/finance mistakes: fillna vs dropna vs astype(str) on NOT NULL, keep='first' hiding originals, unsorted cumsum/Pareto, == on float sums
- Untested in browser (build sprint)

---

## [1.88.0] — 2026-06-30 — 🏗️ Phase H1-B+C: Python v2 lesson data — Units 2+3 (11 lessons)

v2 stage flow extended to all core pandas and cleaning lessons (ids 4–14). 18 of 42 Python lessons now on v2.

- **Unit 2: pandas** (ids 4–9) — Your First DataFrame, Exploring Data, Filtering Rows, Sorting & Selecting, GroupBy & Aggregation, Merging DataFrames
- **Unit 3: Data Cleaning** (ids 10–14) — Finding & Fixing Nulls, String Cleaning, Types/Duplicates/Export, Deep vs Shallow Copy, Decorators
- All parsons authored from scratch as strict dependency chains or meaning-forced orders (one valid arrangement); build distractors are real pandas mistakes (missing parens on masks, `and` vs `&`, removed `df.sort()`, unassigned string methods)
- Untested in browser (build sprint)

---

## [1.87.0] — 2026-06-30 — 🏗️ Phase H1-A: Python v2 lesson flow — infrastructure + pilot (7 lessons)

The SQL kit's v2 stage flow (Orient → Example → Try → Compare → Build → Check → Close) ported to the Python kit, adapted to its architecture (`S`/`save()`/`openLesson()`/`#lessonContent`; ral is an array; viz renders via `lessonOutputHTML`).

- **Infrastructure** — `v2PyBody`, `setPyStage`/`getPyStage` (stage store is `S.v2Stage` — separate from the legacy `S.lessonStage` string), `v2ParsChipTap`/`v2ParsCheck`, `v2BuildPick`, `v2QuizAnswer`/`v2QuizRetry`/`v2QuizDone`, `v2ResetLesson`; stage-bar; Focus/Details toggle (`ppk-lesson-mode`); Close stage keeps Python's "Practice this →" guided-drills CTA
- **AI Coach Modes 1+3** — Haiku stuck-hints on Try/Build, Sonnet gap analysis on Compare; key field added to the Settings modal. Key is `localStorage['apk-coach-key']` — SHARED with the Excel kit (enter once, works in both). ⚠️ SQL still uses its own `sql-coach-key` — migration to the shared key noted for cleanup
- **Grain-correct CSS** — v2 styles use `color-mix(in srgb, var(--accent) N%, transparent)` tints, not baked rgba. ⚠️ Noted: SQL's v2 CSS (shipped v1.84.0) carries baked-blue `rgba(47,109,240,…)` tints — cleanup item
- **Pilot lesson data** (parsons/compare/build/close/unlock) — Unit 0 (ids 101–104) + Unit 1 (ids 1–3), all parsons authored from scratch with strict dependency chains (one valid order); validated programmatically
- Untested in browser (build sprint)

---

## [1.86.2] — 2026-06-30 — 🔍 Phase H2: Python content review complete

Full accuracy / relevance / friction / style audit of all 42 Python lessons (per the locked content-review-first rule). Track Units 4–7 were clean (same Grain authoring batch as SQL); five fixes landed in the older Unit 0–2 content plus one in Unit 6:

- **id:102 (Lesson 2)** — `int(x)` failure on unparseable text is a **ValueError**, not TypeError (chunk-line fix)
- **id:102 (Lesson 2)** — quiz premise was factually wrong: pandas strips CSV quotes and still infers numerics, so quoted `'120'` loads as int64, NOT object. Rewrote the quiz around thousands-separators (`1,200`) — a real cause of numeric-as-object — and the exp now teaches `pd.read_csv(thousands=',')`
- **id:104 (Lesson 4)** — grammar: "it's separate label" → "it's a separate label"
- **id:5 (Lesson 9)** — a Series is not "a one-dimensional DataFrame"; now "a single labeled column of values"
- **id:704 (Lesson 34)** — viz caption's IRR corrected from "about 18%" to "just under 20%" (actual ≈ 19.8%: NPV at 19% = +$9.3K, at 20% = −$2.3K); added setup note that numpy-financial is a separate `pip install numpy-financial` (guaranteed ModuleNotFoundError otherwise)

Observation logged, no action (needs Mike's call): id:13 Deep Copy and id:14 Decorators sit in "Unit 3: Data Cleaning" but are general Python interview topics, not cleaning tasks — could move to a future "Python Interview Extras" grouping during H1.

Content review phase complete for Python; H1 structural port (v2 flow) is next.

---

## [1.86.1] — 2026-06-30 — 🐛 fix: Excel Compare stage rendered stale attempt data

Found during Batch 1 testing (v1.86.0 test plan). The Compare stage's "Your attempt vs Correct answer" display and the "Ask the AI Tutor" button were computed once at initial page load — before the learner had touched the Try stage — so they never reflected the real attempt. Extracted the dynamic part into `v2CompareDynHTML(lid,l,done)`, rendered into a `#v2-compare-dyn-${lid}` wrapper, and `v2ParsCheck()` now refreshes that wrapper live the instant an attempt is checked (right or wrong), instead of relying on the stale HTML baked at `v2Body()` render time.

**Known gap, not fixed here (needs Mike's call):** the Try stage's "Check order" only advances to Compare on a CORRECT answer — a wrong answer just resets the chips for another try. There is no way to reach Compare with an incorrect attempt on record, so with this fix in place the comparison will always show a match and "Ask the AI Tutor" will correctly never appear. The button is real but currently unreachable through the UI.

---

## [1.86.0] — 2026-06-30 — 🏗️ Phase H1-D: SQL v2 lesson data — Units 4–7, all 4 interview tracks (26 lessons)

v2 stage flow (`parsons`, `compare`, `build`, `close`, `unlock`) extended to every remaining SQL lesson — the full Data Migration, From Question to Metric, Financial Analysis, and Advanced Analyst Toolkit tracks. **All 46 SQL lessons now route through `v2SqlBody`** — Phase H1 structural port is complete for the SQL kit.

- **Unit 4: Data Migration** (ids 501–508) — Profiling (Counts/Uniqueness, Duplicates, Nulls/Format Chaos), Cleansing (Standardize Text), Mapping (CASE WHEN), Type Coercion & Defaults, Validation (Row Counts & Control Totals), Reconciliation (EXCEPT/LEFT JOIN orphan check)
- **Unit 5: From Question to Metric** (ids 601–606) — Define the Metric, Segment with CASE, MoM Growth (LAG), Running Totals (window frame), Funnel Conversion, Cohort Retention (capstone)
- **Unit 6: Financial Analysis** (ids 701–706) — Build the P&L, Margins, Liquidity & Leverage Ratios, NPV, Budget vs Actual Variance, Contribution Margin & Break-Even
- **Unit 7: Advanced Analyst Toolkit** (ids 801–806) — Profile the Data First, Validate the Grain, Distribution & Outliers, Pareto, Correlation ≠ Causation, Sanity-Check & Reconcile
- All `parsons` puzzles authored from scratch (no prior `DATA.PARSONS` entries existed for the track lessons); answer-index permutations and build/quiz answer indices verified programmatically
- Repo handoff file renamed `CLAUDE.md` → `apk_CLAUDE.md` (project-named handoff convention)
- All 26 lessons untested in browser (build sprint); test batch covers these in next session

---

## [1.85.0] — 2026-06-30 — 🏗️ Phase H1-B+C: SQL v2 lesson data — Units 2+3 (12 lessons)

v2 stage flow extended to all 12 free lessons in Units 2 and 3 (ids 5–16). Every lesson now has `parsons`, `compare`, `build`, `close`, and `unlock` fields; all route through `v2SqlBody` on load.

- **Unit 2** (ids 5, 6, 7, 8, 13, 14) — COUNT/GROUP BY, LEFT JOIN, HAVING, CASE/COALESCE, RIGHT JOIN, Date Functions
- **Unit 3** (ids 9, 10, 11, 12, 15, 16) — Subqueries, Window Functions, CTEs, Reconciliation, SQL Indexing, Temp Tables vs Views
- **New parsons** — ids 15 and 16 had no prior PARSONS entry; authored from scratch inline on the lesson object
- All 12 lessons untested in browser (build sprint); test batch covers these in next session

---

## [1.84.0] — 2026-06-30 — 🏗️ Phase H1-A: SQL v2 lesson flow — pilot (8 lessons)

v2 stage flow (Orient → Example → Try → Compare → Build → Check → Close) live on Unit 0 (ids 101–104) and Unit 1 (ids 1–4). All other lessons remain on the legacy flat view until their v2 data is authored in subsequent cycles.

- **Infrastructure** — `v2SqlBody`, `setSqlStage`/`getSqlStage`, `v2ParsChipTap`/`v2ParsCheck`, `v2BuildPick`, `v2QuizAnswer`/`v2QuizRetry`, `v2ResetLesson`; stage-bar progress indicator; Focus/Details toggle (`getSqlMode`/`v2SqlToggleMode`)
- **AI Coach Mode 1** — Haiku stuck-hint on Try and Build stages (BYOK); Settings page gains AI Coach key field
- **AI Coach Mode 3** — Sonnet gap analysis on Compare stage ("Ask My Tutor", shows only after a wrong parsons attempt)
- **Lesson data** — added `parsons`, `compare`, `build`, `close`, `unlock` fields to all 8 pilot lessons; Unit 0 parsons authored from scratch; Unit 1 parsons adapted from existing `DATA.PARSONS` entries
- **CSS** — `.v2-stage-bar/dot`, `.v2-stage-card`, `.v2-pool`, `.v2-answer-zone`, `.v2-pars-chip`, `.v2-compare-grid`, `.unlock-card`, `.v2-mode-btn`, `.v2-coach-btn/.resp`, `.v2-coach-key-row`
- **Gate** — `renderLesson` dispatches to `v2SqlBody` when `l.parsons` is present; non-v2 lessons unchanged

---

## [1.83.8] — 2026-06-30 — 🔍 Phase H2: SQL content review complete

Five accuracy and friction fixes across the SQL kit (46 lessons) — no structural changes, content only.

- **id:503 (Lesson 23)** — replaced PostgreSQL `COUNT(*) FILTER (WHERE …)` with MySQL-compatible `SUM(CASE WHEN phone IS NULL THEN 1 ELSE 0 END)`; updated chunk breakdown label to match
- **id:606 (Lesson 34)** — fixed invalid SQL: `FIRST_VALUE(COUNT(…))` can't be applied in the same query level as `GROUP BY`; rewrote with a CTE that aggregates first, then applies the window function on the computed column; updated `lines` breakdown accordingly
- **id:606 (Lesson 34)** — added `cohort_activity` table structure to story (columns `user_id`, `cohort_month`, `months_since_signup`) so learners aren't dropped cold into an unfamiliar schema
- **id:803 (Lesson 43)** — added dialect note to `notes`: `PERCENTILE_CONT` is PostgreSQL / SQL Server / warehouse syntax; flagged MySQL 8.0+ behavior and workaround
- **id:805 (Lesson 45)** — added dialect note to `notes`: `CORR()` is PostgreSQL / warehouse syntax; MySQL has no built-in equivalent; concept is fully portable
- F2 finding (id:602 `GROUP BY 1`) was already addressed in the existing `lines` array — no change needed

All 7 test checks passed (H2-1a through H2-3b). Content review phase complete; H1 structural port is next.

---

## [1.83.5] — 2026-06-30 — 🤖 Phase G Mode 1 (AI Coach stuck-help, Try + Build stages)

### AI Coach stuck-help on Try stage (v1.83.5)

Expanded Phase G Mode 1 to the Try (Parsons) stage. Learners can now ask for hints when arranging formula pieces in order.

- `v2CoachStuck(lid, stage)` refactored to be stage-aware; tracks context in `_coachCtx[lid]` with `{stage, panelId}`
- `v2CoachCall()` routes prompt by stage: Try stage sends pieces array + ordering hints; Build stage sends the multiple-choice question + solving hints
- "Stuck? Ask the coach →" button added below Reset button in Try stage
- Coach panel ID differs per stage to avoid conflicts: `v2-coach-try-${lid}` for Try, `v2-coach-build-${lid}` for Build
- Both stages share the same saved Anthropic key

### Error recovery (v1.83.4)

Fixed retry behavior when API key is rejected.

- On API error, "Try different key" button now clears the saved key and re-prompts (previously just retried with the same bad key)
- Allows learners to swap keys without clicking a small "Change key" link
- "Ask again" button still works on success

### AI Coach stuck-help (Mode 1 core, v1.83.3)

Learners can ask for scaffolded hints on attempted problems. BYOK (bring your own Anthropic key) model; uses Haiku for low-latency, high-volume hint generation.

- **Try stage:** Parsons ordering hints. Prompt sends question + all pieces; Haiku suggests ordering logic without revealing the answer
- **Build stage:** Multiple-choice hints. Prompt sends the question; Haiku suggests how to think through it without revealing the answer
- Key saved to `localStorage['apk-coach-key']` for session persistence
- On first "Stuck?" click, prompts for key + offers "Get a key" link; subsequent clicks use saved key
- Coach panels render below the practice buttons; "Thinking…" feedback while calling the API
- Max 250 tokens per Haiku call; error messages include the API error so learners can debug key issues
- "Hosted AI Coach (included with the pass) coming soon" notice indicates BYOK is temporary

---

## [1.83.0] — 2026-06-29 — 🧠 Phase F (focus/details toggle) + free access until Aug 1

### Phase F — Focus/Details toggle (v1.82.1)

Two-mode toggle on every Excel lesson's Worked Example stage. **Focus** (default) shows the RAL formula breakdown and grid visual only — zero noise. **"More details"** expands to also reveal the Gotcha card (`l.notes`, amber border) and the intro paragraph (`l.intro`). Preference is saved in `localStorage['epk-lesson-mode']` and persists across lessons and visits.

- `getLessonMode()` / `setLessonMode()` helpers added near other state helpers
- `v2ToggleMode(lid)` handler flips mode, updates both hidden divs and the button label
- Bare `l.notes` render in the Worked Example block replaced with toggle wrappers; `l.intro` folded in alongside it
- Toggle button: `btn-outline btn-sm`, label "More details" / "Less"

### Free access until August 1 (v1.82.2)

All premium gates removed until August 1, 2026. Content will be re-gated after Phase G (AI Coach) and Phase H (port to all kits) are complete and the full premium feature set is defined.

- `apkPass.isUnlocked()` returns `true` before 2026-08-01 (code-check logic resumes after that date)
- Hub founding-offer banner replaced with a plain "Everything is free until August 1" notice
- "Have a code?" redeem section removed from hub (no gate to unlock)
- Gate redesign added to ROADMAP Parking Lot — rebuild with actual premium features in hand

---

## [1.82.0] — 2026-06-29 — 🧠 Excel Learning-Science Polish · Phase E (motivation layer)

Phase E adds an honest, SDT-guarded motivation layer — no hearts, no streak anxiety, no cheerleading. Three tasks shipped across v1.81.1–v1.81.4:

- **Honest unlock (E1, v1.81.1 + v1.81.2):** All 51 lessons now carry an `unlock:` field — a deeper "why," a real job insight, or a subtle gotcha that makes the concept click harder. The unlock card (`key` icon, accent border) appears in the Close stage only after the lesson is completed (`done === true`). The reward is more of the actual knowledge — permanent and revisitable — not points or tokens.
- **Return-visit greeting (E2, v1.81.3):** On Home render, compares today's date to `localStorage['epk-last-visit']`. If returning after ≥1 day, a single quiet line appears in the resume card: "Good to have you back. Pick up where you left off." No streak counter, no flame emoji. One greeting per return visit (cleared on same-day reload).
- **Mentor-voice audit (E3, no commit needed):** Scanned all 51 `close:` strings for cheerleading ("Great work!") or loss-framing ("Don't forget…"). None found — Phase C held the standard.

Phase E is complete. Phase F (Focus/Detailed toggle) is next.

---

## [1.81.0] — 2026-06-29 — 🧠 Excel Learning-Science Polish · Phase D (spaced recall + progressive spine + honesty layer)

Phase D wires learning-science research directly into the lesson flow. Five sub-tasks shipped across v1.80.1–v1.81.0:

- **Spaced-recall engine (D1 + D2):** Every lesson carries 1–3 `reinforces:[]` retrieval prompts. When a lesson is rated "Still shaky" or "Getting there", cues are queued at +1/+3/+7 lesson positions in `localStorage`. On the due lesson, a recall card appears above Orient with "I remembered it / Nope, remind me again" buttons. "I remembered it" increments a persistent win counter; "Nope" re-queues at +1.
- **Progressive-artifact bridge (D2):** Non-Unit-0 lessons that are not first in their unit show a one-line bridge above Orient: "Last time you built: [prev lesson title]. Now you'll add to it." Wires consecutive lessons together cognitively.
- **Retrieval-honesty note (D3):** Small italic line below both the Try and Build stage badges: "This feels harder because it works — struggling to recall is how memory forms." Primes the learner before each hard-recall moment.
- **Recall-wins counter (D3):** Close section shows "🔁 N recalled" (suppressed at 0) — a running tally of successful recalls across the whole kit.
- **Dead-code cleanup (D4):** Removed stale `flagged:[]` state default; Lucide `createIcons()` loop fixed via `refreshIcons()` wrapper that strips `data-lucide` from generated SVGs.
- **Rating-button radio group fix:** Confidence rater is now a true radio group — one highlight at a time, always re-rateable, no baked-in default.
- **Try-puzzle audit (all 51 lessons):** Full sweep of every Parsons puzzle against a 5-rule quality checklist. Fixed 8: 4 broken checkers (pieces/ans mismatch) + 4 bad-UX (numbered steps, trivial arrangements, concept mismatch).

Phase D is complete. Phase E is next.

---

## [1.80.0] — 2026-06-29 — 🧠 Excel Learning-Science Polish · Phase C (v2 flow rolled to all 51 lessons)

Applied the Phase B v2 lesson flow (Orient → Try → Compare → Build → Own → Close) to all 48 remaining Excel lessons across Units 0–10. Every lesson now opens with a manager scenario, walks through a Parsons chip-ordering exercise, reveals the mental model, offers a tap-choice Build question, and closes with a forward teaser. Committed per unit (v1.79.1–v1.79.11). Phase C is complete; all 51 lessons carry `flow:'v2'`.

---

## [1.79.0] — 2026-06-29 — 🧠 Excel Learning-Science Polish · Phase B (progressive v2 lesson flow)

Rebuilt formula-spine lessons (SUM id:1, IF id:2, Nested IF id:14) with a new 7-stage progressive flow: Orient → Worked Example → Try (Parsons chip-ordering) → Compare → Build (tap-choice) → Own (quiz) → Close. Each stage is hidden until the previous step is completed — retrieval practice is now embedded in the lesson itself, not buried in a separate Practice screen. Parsons problems generate the formula from shuffled chips; Build is tap-to-choose with correct answer reveal; Own reuses the existing quiz system. Confidence rating (Still shaky / Getting there / Have it) added at Close to drive spaced-recall in Phase D. Phase B is backward-compatible: all 48 non-v2 lessons render through the unchanged original path.

---

## [1.78.1] — 2026-06-29 — Home page "In this kit" nav grid (Excel)

Added a compact tile grid on the Excel kit home page linking to every nav section: Lessons, Practice, Workspace, Pivot Lab, Cards, Glossary, and Exam. Users can now navigate to any part of the kit from the home page without hunting the header. Placed between the review list and the Lessons card. Cross-kit porting tracked in `EXCEL_POLISH_MASTER_PLAN.md` cross-kit changes log (entry #1).

---

## [1.78.0] — 2026-06-29 — 🧪 Excel Learning-Science Polish · Phase A (foundation fixes)

First shippable slice of the Excel learning-science redesign (full plan in `EXCEL_POLISH_MASTER_PLAN.md`). Stand-alone foundation fixes that de-risk the mobile/correctness feedback before the bigger lesson-flow rebuild (Phase B, the exemplar). Content was authored and adversarially verified via multi-agent workflows. Excel kit only; pattern ports to the other kits later (Phase H).

- **Skill Readiness now reflects every lesson.** Replaced the frozen 16-point hardcoded score (covered only a Unit 1–3 subset, never moved when lessons were added) with a live computation grouped into skill areas, derived from the actual lesson set + the learner's *accessible* lessons (premium tracks count once unlocked). The home "next up" list and "all complete" copy now track the same accessible set — no more surfacing locked lessons or a wrong total.
- **Fill-in-the-Blank → gradable multiple choice.** The last free-text drill could mark a correct-but-unrecognized variation wrong; converted to tap-the-choice (24 items, each with 2 adversarially-verified distractors that are real Excel mistakes and never equivalent to the answer under normalization). Removing the text box also resolves the mobile submit-button-placement complaint for this drill. (`renderFill`/`pickFill`; removed `checkFill`/`normVal`/`_fillAttempts`/`#fillInput`.)
- **Real charts where charts are discussed.** New zero-dependency inline-SVG chart library (themed via CSS vars, works dark + light): a regional bar chart on Lesson 17 "Your First Chart," and a misleading-axis bar chart on the "What's Wrong?" #17 drill (the chart-less item flagged in feedback). Also corrected WRONG#17's explanation, which was factually backwards about why values bunched near a 0-based axis look identical.
- **Mobile overflow fixes.** `overflow-wrap`/`word-break` on tap-choice formula buttons, Parsons chips, and example boxes so long formulas no longer clip off the iPhone card edge; `.check-row` wraps on narrow screens.
- **Honest completion.** A failed Quick Check now offers "Skip for now" (moves on *without* marking the lesson done) instead of "Continue anyway" (which falsely marked it complete) — keeps the readiness score honest while staying free to explore (Vision #3).
- **Copy:** stale "28 lessons across seven units" / "All 16 lessons complete" now computed from the live lesson set.

Verified: all inline scripts parse; private headless harness green (excl. 3 stale checks for the v1.72-removed flag feature); 5-dimension adversarial review (correctness / regression / mobile / data-integrity / SVG) returned **0 high findings**, and the 24 distractor sets were independently re-verified clean.

## [1.77.0] — 2026-06-25 — 📚 Phase 3: Python (42) + Power BI (39) tracks — **track rollout COMPLETE**

Added the 4 interview tracks to the last two tool kits, finishing the additive-tracks
phase. All 4 tool kits (SQL, Excel, Python, Power BI) now carry Data Migration · From
Question to Metric · Financial Analysis · General Analyst Toolkit.

- **Python kit:** +24 track lessons (Units 4–7; ids 401–406/601–606/701–706/801–806) →
  **42 lessons**. Python `ral` is an array of `{formula,say,lines}` (Grain `code`→
  `formula`); viz renders via `lessonOutputHTML`'s **`df` table** slot — chart viz
  converted to `{df:{columns,rows}}`.
- **Power BI kit:** +23 track lessons (Unit 4 = 5 lessons; ids 401–405/601–606/701–706/
  801–806) → **39 lessons**. Power BI `ral` is `{code,say,lines}`; viz renders via
  `lessonPbiHTML`'s **`html`** slot — chart viz converted to an inline HTML table.
- Both: chart viz the kits can't draw rendered as **data tables** (Mike's call); lesson
  `intro` made optional in each render.
- **Hub labels updated:** Python 42, Power BI 39 (joining Excel 51 · SQL 46 · Tableau 32
  · Stats/Interview 16 · Charts/Forecasting 13).

Each kit now **matches Grain's declared total** (SQL 46 · Excel 51 · Python 42 · Power BI
39). **Verified headless:** both kits 0 syntax errors, correct totals, all 4 track units
present; hub 0 errors.

**Phase 3 (additive interview tracks) is complete.** Remaining is **Phase 4** (separate
decision): cross-kit Cards/Practice/Glossary surfaces, real Grain dark palette.

## [1.76.0] — 2026-06-25 — 📚 Phase 3: Excel kit tracks (51 lessons) + 🏷️ hub lesson labels fixed

**Excel kit — all 4 interview tracks added** (23 lessons), purely additive:
- **Unit 7: Data Migration** (521–525, 5), **Unit 8: From Question to Metric** (601–606),
  **Unit 9: Financial Analysis** (701–706), **Unit 10: General Analyst Toolkit** (801–806).
  Excel now **51 lessons** (28 core + 23 tracks) — matches Grain's target.
- Per-kit shape differs from SQL: Excel `ral` is an array of `{formula, say, lines}`
  blocks (Grain `code`→`formula`), and viz is a spreadsheet **grid** `{cols, grid}`.
  Extended the chart→table converter (added `histogram`) then wrapped each into grid
  form (column letters + headers in row 1) so they render via the existing
  `lessonGridHTML`. Made Excel's lesson `intro` optional in the render.

**🏷️ Hub lesson-count labels corrected** (`index.html`) — they all said "12 lessons"
(stale since the curriculum grew well before this). Now accurate per kit: Excel 51 ·
SQL 46 · Tableau 32 · Python 18 · Stats 16 · Power BI 16 · Interview 16 · Chart
Literacy 13 · Forecasting 13. (Simulator / Final keep their "5 days · 10 tasks" /
"Study + 28 Qs" labels.)

**Verified headless:** Excel 0 syntax errors, 51 lessons, all 4 track units present,
all track viz grid-shaped; hub 0 syntax errors, all labels accurate.

**Next:** Python, then Power BI (same recipe; each kit's table/grid renderer differs).

## [1.75.0] — 2026-06-25 — 📚 Phase 3: SQL kit — all 4 interview tracks complete (46 lessons)

Added the remaining 3 interview tracks to the SQL kit (Unit 4 shipped in v1.74.0):
- **Unit 5: From Question to Metric** (6 lessons, 601–606)
- **Unit 6: Financial Analysis** (6 lessons, 701–706)
- **Unit 7: General Analyst Toolkit** (6 lessons, 801–806)

**SQL kit is now 46 lessons** (20 core + 26 across 4 tracks) — matches Grain's target.
Content translated from `lessons-sql.js` into the SQL kit's lesson shape.

**Chart viz → data tables** (per Mike's call): these tracks use chart viz the SQL kit
can't draw (bar/line/waterfall/boxplot/combo/scatter). A converter renders each chart's
underlying data as a "See it on screen" result table via the existing `lessonResultHTML`
— e.g. a waterfall P&L becomes a Step/Amount table, a boxplot becomes a five-number
summary, a scatter becomes an x/y table. No new rendering engine, no Chart.js added.

**Verified headless:** 0 syntax errors; 46 lessons; all 4 track units present; every new
lesson's viz is a `{columns,rows}` table (no unrenderable chart types remain).

**Next:** roll the same 4 tracks to Excel, Python, Power BI (one kit per cycle), reusing
this chart→table converter.

## [1.74.0] — 2026-06-25 — 📚 Phase 3 (content) begins: SQL "Data Migration" interview track

First slice of Phase 3 — adding Grain's **cross-kit interview tracks** to the tool kits,
purely additive (existing lessons untouched). Approach confirmed with Mike: add the new
tracks only, one kit per cycle, starting SQL.

- **SQL kit: added Unit 4 "Data Migration"** — 8 new lessons (ids 501–508) bolted onto
  the existing curriculum: Profiling (counts/uniqueness, duplicates, nulls & format
  chaos), Cleansing (standardize text), Mapping (CASE WHEN source→target), Type Coercion
  & Defaults (CAST + COALESCE), Validation (row counts & control totals), Reconciliation
  (what didn't make it). Content from Grain's `lessons-sql.js`, translated into the SQL
  kit's existing lesson shape (`code`→`ral.sql`, `say`→`ral.say`, `lines`→`ral.lines`,
  `viz` table). SQL now has **28 lessons** (was 20). Directly relevant to Mike's
  AlayaCare data-migration interview.
- Made the lesson `intro` field optional in the render (`${l.intro?…:''}`) — the Grain
  track lessons lead with `story`, no separate intro.

**Verified headless:** 0 syntax errors; all 8 lesson ids present; Unit 4 groups correctly;
all viz are `table` (render via the existing `lessonResultHTML`); nav flows to the finish
celebration after lesson 508.

**Known next step:** SQL's other 3 tracks (Units 5–7) and the other tool kits use chart
viz types (bar/line/waterfall/boxplot/combo/scatter) the kits can't currently draw —
a viz-handling decision is pending before they're added. Also noted: the hub's per-kit
"12 lessons" labels are pre-existing stale (kits have 20–28) — separate fix.

## [1.73.1] — 2026-06-25 — 🧹 Cleanup: remove dead flag-feature code + fix Forecasting copy leftovers

Post-Phase-2 tidy-up (no user-facing behavior change beyond two copy fixes).

- **Forecasting kit:** fixed two "Chart Literacy" copy-paste leftovers — the Home
  hero now reads **"Start learning forecasting"** (was "Start learning charts"), and
  the Settings → About line now reads **"Forecasting & Trend Modeling Kit"** (was
  "Chart Literacy Kit").
- **Dead-code removal (all 6 core lesson kits):** the flag feature was retired in
  v1.72.0 but its helpers lingered. Removed the now-unused `isFlagged`,
  `toggleFlag`, `flagBtnHTML`, `flagLabel` functions and the `.flag-btn` CSS rules
  (kept `.flag-row`/`.flag-row-title`, which the confidence-driven review list still
  uses). **Also removed 5 lingering guided-practice step flag references**
  (`flagBtnHTML(step[0],…)`) that the v1.72.0 sweep missed — these called a function
  that v1.72.0's UI removal had left callable, but the dead-code pass would have made
  them throw in the guided view; both the calls and the function are now gone.
  (`flagged:[]` left in each kit's state for back-compat; it's simply unread.)

**Verified headless (all 6 kits):** 0 syntax errors; 0 remaining references to any of
the 4 removed helpers; `renderFlagged`/`confGotIt`/`DRILL_TYPES`/`.flag-row` all
intact.

## [1.73.0] — 2026-06-25 — 🎨 Grain redesign Phase 2j: Final Exam kit — **Phase 2 COMPLETE**

Restyled the **Final Exam** kit (28-Q cross-subject test + study guide) to the Grain
design system — the **last** of the non-core surfaces. Style only; the exam
engine, scoring, per-section submit, and study-guide content are unchanged.
**This completes the Grain Phase-2 rollout: all 11 kits + the hub are now on Grain.**

- Link `assets/grain/grain.css`; re-point the kit's full semantic var set onto Grain
  tokens (no one-off hex). `:root` = warm dark; `[data-theme="light"]` = Grain cream.
  `--good` → leaf, `--warn` → amber, `--bad` → rust.
- Space Grotesk headings (nav/CTA/study/exam titles); IBM Plex body/mono.
- Nav brand glyph (`▦`) → Grain `.logo-mark` + Lucide **`clipboard-check`**; Reset +
  theme chrome (`↺`/`☀☾`) → Lucide `rotate-ccw` / `sun`·`moon`; the two home CTA
  icons (`📖`/`📝`) → Lucide `book-open` / `clipboard-list`; the study-viz "See it"
  caption (`📺`) → Lucide `monitor`; the Results "Retake exam" `↺` → Lucide.
- **Per-subject palette** (`--c-excel`…`--c-interview`, 7 cool greens/blues/purple)
  remapped to distinct, cream-readable Grain hues (leaf / teal / clay / amber / rust
  / stone / dark-teal).
- Six baked accent/error rgba tints → `color-mix` off `var(--accent)` / `var(--bad)`.
- Added the robust Lucide loader.
- **Intentionally left as pedagogical content:** the star-schema study diagram emoji
  (📅 👤 ★ 📦 🌐), the 🗣️ "Say it out loud" + 🔒 absolute-ref notes, and — notably —
  the **Tableau dimension/measure study pills** keep their blue/green (`#5b8cf5` +
  `▦` / green): that blue=dimension, green=measure coloring mimics Tableau's real UI,
  so recoloring it would make the lesson wrong.

**No Chart.js** in this kit, so the defer trap didn't apply.

**Verified headless:** 2 inline scripts, 0 syntax errors; only the intentional
Tableau-pill glyph remains; content emoji preserved. Awaiting Mike's live playtest.

## [1.72.0] — 2026-06-24 — ♻️ Review list is now driven by the confidence rater (flag feature removed)

Mike-reported (June 24, 7:00 PM ET): the **"Shaky? Flag to revisit"** button was
**redundant** with the lesson confidence rater ("How well do you have this?"). If a
learner doesn't mark a lesson as "Have it," that should be enough to put it on the
review list — no separate flag tap needed.

**Change (all 6 core lesson kits — Excel, SQL, Python, Tableau, Stats, Power BI):**
- **Removed the flag feature entirely** — the per-lesson "Shaky? Flag to revisit"
  button AND the per-drill flag buttons (SQL & Power BI had literal-keyed flags;
  Excel/Python/Tableau/Stats had variable-keyed drill flags). One clean model.
- **The Home "Your review list" card is now driven by the confidence rating:** a
  lesson appears when rated **"Not yet"** (shown as a *Not yet* tag) or **"Almost"**
  (*Almost*). Rating **"Have it"** keeps it off; **unrated** lessons don't appear
  (no signal yet) — per Mike's "if they don't mark have it, it goes to review."
- The list's **"✓ Got it now"** button now calls a new `confGotIt(lessonId)` that
  sets the lesson's confidence to "high" (removing it), instead of the old
  `toggleFlag`. Card subtitle updated: "Lessons you rated below 'Have it'."
- Decisions confirmed with Mike up front: review threshold = below "Have it";
  remove all flags (no per-drill flagging).

**Note:** old saved `flagged` entries are simply ignored now (the array remains in
state for back-compat but is no longer read). The now-unused flag helpers
(`flagBtnHTML`/`toggleFlag`/`isFlagged`/`flagLabel`) and `.flag-btn` CSS are left
in place as dead code — a separate cleanup.

**Verified headless (all 6 kits):** 0 inline-script syntax errors; 0 remaining
`flagBtnHTML` call-sites; `confGotIt` present; review list confidence-driven; new
subtitle in place. Logic-tested: low/mid surface, high/unrated excluded, "Got it
now" removes. **✅ Verified by Mike on the live site — 072a/b/c all pass.**

## [1.71.0] — 2026-06-24 — 🎨 Grain redesign Phase 2i: Simulator (Claude-API) kit

Restyled the **Associate Data Analyst Simulator** to the Grain design system —
the fourth of the 5 non-core surfaces, and the only one that makes **live Claude
API calls**. **Style only — the API/fetch/prompt/grading logic was not touched**
(endpoint, `claude-sonnet-4-5` model, `x-api-key` + direct-browser headers, and
the `sim2-apikey` localStorage flow all verified intact).

- Link `assets/grain/grain.css`; re-point the kit's full semantic var set onto
  Grain tokens (no one-off hex). `:root` = warm dark; `[data-theme="light"]` =
  Grain cream default. `--good` → leaf (green completion states), `--info` → teal
  (Sarah the reviewer's avatar), `--warn` → amber, `--bad` → rust.
- Space Grotesk headings (intro/board/task titles + nav + modal); IBM Plex body/mono.
- Nav brand glyph (`▦`) → Grain `.logo-mark` + Lucide **`briefcase`**; the API-Key,
  Reset and theme chrome buttons (`⚙`/`↺`/`☀☾`) → Lucide `settings` / `rotate-ccw`
  / `sun`·`moon`; the intro hero `📊` and the three stat icons (`📅`/`✓`/`💬`) →
  Lucide `bar-chart-3` / `calendar-days` / `list-checks` / `message-square`.
- Two baked tints (`rgba(47,109,240,…)` view-feedback hover, `rgba(122,179,230,…)`
  reviewer avatar) → `color-mix` off `var(--accent)` / `var(--info)`.
- **Skill-category palette** (`TYPE_COLOR`: SQL/Python/Excel/Tableau/Communication/
  Reflection) remapped from cool greens/blues/purple to distinct, cream-readable
  Grain hues (teal / clay / leaf / amber / stone / rust).
- Added the robust Lucide loader (same as the other kits).
- Pedagogical content emoji left intact (🗣️ Say It Out Loud, 💡 hints, 🎉 complete,
  👤 manager, and the `PASS ✓`/`FAIL ✗` markers inside the assignment prompts).

**No Chart.js** in this kit, so the defer trap didn't apply.

**Verified headless:** 2 inline scripts, 0 syntax errors; API/engine block confirmed
untouched; 0 old-color/blue-rgba/chrome-emoji residue. Awaiting Mike's live playtest
(dark + light; intro → board → a task; optionally paste an API key for a live review).

## [1.70.0] — 2026-06-24 — 🎨 Grain redesign Phase 2h: Interview kit

Restyled the **Interview Prep** kit to the Grain design system — the third of the
5 remaining non-core surfaces. Style only; engine and content unchanged. This kit
is **structurally different** from the lesson kits (rate-the-answer / multiple-choice
drills, an Answer Builder, a sealed-intention card — no `freeDrill` guided-practice
path), so there was no freeDrill bug to fix here.

- Link `assets/grain/grain.css`; re-point the kit's semantic vars onto Grain tokens
  (no one-off hex). `:root` = warm dark; `[data-theme="light"]` = Grain cream default.
  Added `--err` (rust) and `--warn` (amber) vars — this kit previously hardcoded its
  state colors.
- Space Grotesk headings (`h1–h4` → `--font-display`); IBM Plex body/mono.
- Nav brand mark (`▦` CSS glyph) → a Grain `.logo-mark` + Lucide **`messages-square`**;
  settings/theme chrome emoji (`⚙️`/`🌓`) → Lucide `settings` / `sun-moon`; the
  settings-modal header gear → Lucide.
- **Token-faithful tint conversion:** the kit had the old blue accent baked into
  **14** `rgba(47,109,240,…)` tints (active states, callouts, choice-correct,
  say-it box, flashcard back, sprint bar) — all re-derived via
  `color-mix(in srgb, var(--accent) N%, transparent)` so they follow the clay
  accent and theme. Hardcoded wrong/ok state colors (`#c85050`/`#e07070`/`#c8a03c`
  and their rgba tints) → `var(--err)` (rust) / `var(--warn)` (amber).
- Added the robust Lucide loader (`grainRefreshIcons` + strip-`data-lucide` +
  disconnect-during-refresh observer + poll-for-Lucide), same as the other kits.
- Pedagogical content emoji left intact (📢 Say It Out Loud, 💡 hint, 🔒 sealed
  intention, 🎉 toast), per the per-kit recipe.

**No Chart.js** in this kit, so the defer trap didn't apply.

**Verified headless:** 2 inline scripts, 0 syntax errors; 0 blue/old-hex residue;
all referenced Grain tokens defined. **✅ Verified by Mike on the live site — 070a/b/c
all pass** (nav/brand, warm rust wrong-state + clay-tinted highlights, theme toggle).

## [1.69.0] — 2026-06-24 — 🎨 Grain redesign Phase 2g: Forecasting kit (+ freeDrill fix)

Restyled the **Forecasting & Trend Modeling** kit to the Grain design system —
the second of the 5 remaining non-core surfaces. Style only; the kit's engine and
content are unchanged. Also fixed the latent `freeDrill` Practice bug it shared
with Chart Literacy (flagged in v1.68.1), bundled in per the Phase-2g plan.

**Grain restyle (mirrors the proven Chart Literacy recipe):**
- Link `assets/grain/grain.css`; re-point the kit's semantic vars onto Grain
  tokens (no one-off hex). `:root` = warm dark variant; `[data-theme="light"]` =
  the Grain cream look (default).
- Space Grotesk headings (`h1–h4` → `--font-display` + `--tracking-tight`);
  IBM Plex body/mono.
- Nav brand mark CSS-emoji → a Grain `.logo-mark` + Lucide **`trending-up`**;
  settings/theme chrome emoji and the 5 drill-tile icons → Lucide.
- Added the robust Lucide loader (`grainRefreshIcons` + strip-`data-lucide` +
  disconnect-during-refresh observer + poll-for-Lucide), same as Stats / Chart
  Literacy, to avoid the `createIcons` self-match loop.

**Chart.js note:** the handoff flagged the Chart.js-`defer` top-level trap for
this kit, but Forecasting **does not use Chart.js** — its lesson visuals are
inline HTML (`viz.html`), like Chart Literacy's inline SVG. The trap did not
apply; no Chart.js was added.

**🐛 freeDrill fix (same as Chart Literacy v1.68.1):** the free-practice path
builds a guided session with `lessonId:null`, but `renderGuidedStep()` read
`lesson.title` on an undefined lesson → **TypeError** → render aborted, so
clicking a Practice drill tile did nothing. `renderGuidedStep()` and
`guidedNext()` now handle the no-lesson case — a "Free practice · &lt;type&gt;
N/M" header, a "← Back to practice" button, and a Finish that returns to the
practice grid (instead of `gotoNext(null)`).

**Verified headless** (3 inline scripts, 0 syntax errors; all Grain tokens
referenced are defined in `assets/grain/`). Awaiting Mike's live playtest
(dark + light; click-test all 5 Practice drill types).

## [1.68.1] — 2026-06-23 — 🐛 Fix: Chart Literacy "Practice" drills did nothing on click (pre-existing)

Mike-reported (June 23, 7:17 PM ET) during v1.68.0 testing: in Chart Literacy the
lessons worked but the **Practice tab drills did nothing** — click a drill tile and
nothing happened.

**Cause (pre-existing, NOT the Grain restyle — the restyle only touched
icons/vars):** the **free-practice** path (`freeDrill`) builds a guided session with
`lessonId:null`, but `renderGuidedStep()` did `DATA.LESSONS.find(l=>l.id===lessonId)`
(→ `undefined`) and then read `esc(lesson.title)` → **TypeError: Cannot read
properties of undefined (reading 'title')** → the render aborted, so nothing
appeared. (Lesson-driven guided practice worked because it passes a real `lessonId`.)

**Fix:** made `renderGuidedStep()` and `guidedNext()` handle the no-lesson case —
a "Free practice · &lt;drill type&gt; N/M" header, a "← Back to practice" button
that routes to the practice list, and a Finish that returns to the practice grid
(instead of calling `gotoNext(null)`).

**Verified (live localhost):** all 5 drill types (Fill / Fix / What's Wrong /
Parsons / Name That Chart) open, answer, advance with Next, and Finish back to the
practice list — no throw, no console errors; 0 inline-script syntax errors.

**Note:** the **Forecasting** kit shares this exact `freeDrill` code and has the
same latent bug — it'll be fixed as part of the Forecasting Grain cycle (Phase 2g,
next). The 6 core lesson kits use a different practice structure and are unaffected.

## [1.68.0] — 2026-06-23 — 🎨 Grain redesign Phase 2f: Chart Literacy kit

Restyled the Chart Literacy kit to the Grain design system — the first of the
five remaining non-core surfaces (Chart Literacy · Forecasting · Interview ·
Simulator · Final).

**What changed (style only — no engine/content changes):**
- Linked `../assets/grain/grain.css` and re-pointed the kit's own semantic vars
  (`--bg/--surf/--surf2/--accent/--accent2/--text/--dim/--border/--success/--err/--warn/--font/--mono`)
  onto Grain tokens — no one-off hex. `:root` = warm dark variant; `[data-theme="light"]`
  = the full Grain cream look (default).
- Headings now use Space Grotesk (`--font-display`); body uses IBM Plex Sans/Mono.
- Nav brand mark converted from a CSS `::before` emoji to a Grain `.logo-mark`
  with a Lucide `bar-chart-big` icon; settings/theme chrome emoji and the five
  drill-tile icons converted to Lucide line icons.
- Added the **robust Lucide loader** (`grainRefreshIcons()` + a strip-`data-lucide`
  + disconnect-during-refresh MutationObserver + poll-for-lucide) — same as Stats,
  so dynamically-injected icons convert without the createIcons self-match loop
  that froze a kit in v1.64.1.

**Notes:** Chart Literacy renders its example charts with inline **SVG**, not
Chart.js — so the Chart.js-`defer` top-level trap (v1.67.1) does not apply here.
The SVGs reference `var(--accent/--err/--dim)`, so they re-themed to Grain
automatically. RAL / "Say It Out Loud" lesson structure was already present and
is unchanged.

**Verified (headless + live localhost, dark + light):** 0 inline-script syntax
errors; Grain tokens applied (clay accent, warm stone surfaces); all icons
convert to SVG with no leftover `<i data-lucide>` and no `svg[data-lucide]`
loop residue; lessons/practice render; nav responsive (no freeze); no console
errors. Awaiting Mike's live-URL playtest.

## [1.67.1] — 2026-06-23 — 🐛 Fix: Stats kit blank on load + dead Cards tab (pre-existing crash)

Mike-reported (June 23): clicking into Stats showed blank areas. Found via a
full headless sweep of all 11 kits + hub.

**Cause (pre-existing, since Chart.js went `defer` in v1.54.1 — not the Grain
restyle):** `Chart.register(vertLinesPlugin)` ran at the top level of the inline
script, but Chart.js loads with `defer`, so `Chart` was `undefined` at that
point → it threw and **aborted the rest of the script**. Everything after it
never ran: the `let cardFlipped` declaration (so the **Cards** tab threw a
temporal-dead-zone error and rendered blank) and the **BOOT** call
(`loadState/applyTheme/show('home')`) — so the kit showed a **blank landing**
until you clicked a tab.

**Fix:** register the plugin only if `Chart` is defined, otherwise on
`window.load` (after the deferred Chart.js is ready) — never throw at top level.

**Verified by headless sweep:** Stats now boots to Home on load, the Cards tab
renders, and every view (Home/Lessons/Practice/Distribution Lab/Cards/Glossary)
has content. All other 10 kits + hub confirmed rendering every view with no
errors.

## [1.67.0] — 2026-06-23 — 🎨 GRAIN redesign · Phase 2e (Stats kit) — all 6 lesson kits done

Grain applied to Stats — completing the **six core lesson kits**. Stats is
section-based (no Read-Aloud `ral`), so the lesson view gets the Grain visual
treatment rather than the megaphone card. **Chart.js + the Distribution Lab are
untouched** (charts draw into a real canvas — verified).

- **Shell → Grain:** links `../assets/grain/grain.css`; the kit's distinct vars
  (`--txt/txt2/accdim/ok/bord` + standard) re-pointed onto Grain tokens (no
  one-off hex); Space Grotesk headings; lesson code blocks darkened to a Grain
  stone-900 surface.
- **Emoji → Lucide** across the chrome (Σ brand mark, nav exam/settings/theme,
  home review, lesson-list status, drill pickers, drill hints, the Read-It
  toggle, flags). 
- **Lesson view → Grain:** Grain amber story bridge; section cards with clay
  `.sec-head` headings + dark code blocks; the Chart.js "See it on screen" gets a
  Grain section eyebrow; "Quick Check" gets a Lucide icon; added the confidence
  rater (persisted to `S.confidence`).
- **Icon loader hardened:** Stats uses a **disconnect-during-refresh** observer
  (can't loop) plus a short **poll-for-Lucide** retry so the initial nav/home
  icons still render if the CDN loads late.

Verified in-browser (incl. a chart lesson). Distribution Lab, charts, progress,
flags, quizzes unchanged. **Phase 2 lesson kits complete** — remaining surfaces:
Chart Literacy, Forecasting, Interview, Simulator, Final.

## [1.66.0] — 2026-06-23 — 🎨 GRAIN redesign · Phase 2d (Tableau kit)

Grain applied to Tableau. **Chart.js lesson charts + the Viz Builder + the
Workspace tour are untouched** (charts still draw into a real canvas — verified
the canvas-timing path is preserved).

- **Shell → Grain:** links `../assets/grain/grain.css`; vars re-pointed onto
  Grain tokens (no one-off hex; the dimension-blue / measure-green pill colors
  map onto Grain teal / leaf); Space Grotesk headings; fixed a stray `:root`
  override that still carried old hex.
- **Emoji → Lucide** across UI chrome (brand mark, nav workspace/exam/settings/
  theme, home review + Sprint + builder/workspace buttons, flags, drill pickers,
  drill hints, lesson-list status, workspace tour, the Read-It toggle). Lucide
  via CDN with the loop-safe `document.body` observer. Tableau's rich
  interface/chart-type/field emoji inside lesson content are left as illustrative
  content.
- **Lesson view → Grain "Say It Out Loud":** megaphone-headed card; each `ral`
  block shows its **shelf** artifact + chunk-by-chunk `lines` (clay chips); the
  Chart.js "See it on screen" visual gets a Grain section eyebrow; story bridge
  → Grain amber callout; "Note" + "Quick Check" get Lucide icons; added the
  confidence rater (persisted to `S.confidence`).

Verified in-browser (incl. a bar-chart lesson). Charts, Viz Builder, Workspace,
progress, flags, quizzes unchanged.

## [1.65.0] — 2026-06-23 — 🎨 GRAIN redesign · Phase 2c (Power BI kit)

Same Grain treatment as the other lesson kits, applied to Power BI (a SQL-clone
architecture). **The DAX Lab reference + workspace tour are untouched.**

- **Shell → Grain:** links `../assets/grain/grain.css`; the kit's vars
  (`--bg/surf/accent/text/muted/border/red/green/yellow/r/r2`) re-pointed onto
  Grain tokens (clay-on-cream, no one-off hex); Space Grotesk headings; quiz /
  code-state soft-tints moved to Grain leaf/rust.
- **Emoji → Lucide** across the UI chrome (brand mark, nav workspace/exam/
  settings/theme, home review + path tiles, drill pickers, flags, hints,
  workspace tour). Lucide via CDN with the v1.64.1 loop-safe `#main` observer
  (strips `data-lucide` from rendered svgs). Power BI's interface-mockup emoji
  (report canvas, viz-type icons, table glyphs) are left as illustrative content.
- **Lesson view → Grain "Say It Out Loud":** megaphone-headed card → dark DAX
  code block → 🗣️ `say` line → chunk-by-chunk `lines` (clay chips) → "See it on
  screen" KPI/bar visual eyebrow → Gotcha → Quick Check → confidence rater
  (persisted to `state.confidence`). Story bridge restyled to a Grain amber callout.

Verified in-browser. DAX Lab, progress, flags, quizzes, saved state unchanged.

## [1.64.1] — 2026-06-23 — 🐛 Fix: lessons froze the page (Lucide icon loop)

Mike-reported (June 23, 2026): opening any lesson in the SQL/Excel/Python kits
showed no view change, then the browser's **"Page Unresponsive — Wait / Close"**
dialog.

**Cause:** this build of Lucide's `createIcons()` leaves the `data-lucide`
attribute *on the `<svg>` it generates*, so calling it again re-matches and
re-replaces its own output. Paired with the new icon-refresh **MutationObserver**,
each `createIcons()` mutation re-fired the observer → another `createIcons()` →
an **infinite loop** that locked the main thread. (The hub has no observer, so it
was unaffected — which is why kit *home* pages looked fine but lessons hung.)

**Fix:** the refresh helper now strips `data-lucide` from the rendered svgs
(`svg[data-lucide] → removeAttribute`) so they no longer re-match; the observer
settles after one pass. Verified in-browser: all three kits open lessons,
icons render, the thread stays responsive, and `svg[data-lucide]` settles to 0.

## [1.64.0] — 2026-06-23 — 🎨 GRAIN redesign · Phase 2b (Python kit)

Same Grain treatment, applied to Python. **The Pyodide terminal (real
in-browser CPython) is untouched.**

- **Shell → Grain:** links `../assets/grain/grain.css`; vars re-pointed onto
  Grain tokens (clay-on-cream, no one-off hex); Space Grotesk headings; the
  lesson code block darkened to a Grain stone-900 surface.
- **Emoji → Lucide** across the UI chrome (brand mark, nav exam/settings/theme,
  home review + Python Terminal cards, flags, drill hints). Lucide via CDN with
  a `document.body` MutationObserver. (Transient celebration toasts left as-is.)
- **Lesson view → Grain "Say It Out Loud":** megaphone-headed card, dark code
  block per `ral` item, 🗣️ `say` line, chunk-by-chunk `lines` (clay chips),
  "What it outputs" section eyebrow (code + DataFrame + output), Grain amber
  story bridge, Watch-out, Quick Check, and the **confidence rater** (persisted
  to `S.confidence`).

Pyodide, progress, flags, quizzes, and saved state unchanged. Zero build step.
**Phase 2 continues** — Tableau, Power BI, Chart Literacy, Forecasting, Stats,
Interview, Simulator, and Final still to come.

## [1.63.0] — 2026-06-23 — 🎨 GRAIN redesign · Phase 2a (Excel kit)

Same Grain treatment as the SQL pilot, applied to Excel. **The drag-and-drop
Pivot Lab engine is untouched.**

- **Shell → Grain:** links `../assets/grain/grain.css`; the kit's vars
  (`--bg/surf/accent/text/dim/border/success/err/warn`) re-pointed onto Grain
  tokens (clay-on-cream, no one-off hex); Space Grotesk headings; the active-tab
  and cell-highlight tints moved to clay.
- **Emoji → Lucide** across all UI chrome (brand mark, nav workspace/exam/
  settings/theme, home review/Pivot Lab/Sprint cards, flags, drill hints,
  workspace tour, the lesson "Watch out" / "On the job" / completion marks).
  Lucide via CDN; a `document.body` MutationObserver re-renders icons after any
  view change. (Pedagogical content emoji — flashcard text, conditional-format
  example dots — left as content.)
- **Lesson view → Grain "Say It Out Loud":** one bordered card with a megaphone
  header; each formula becomes a **dark code block**, followed by the 🗣️ `say`
  line and chunk-by-chunk `lines` (clay chunk chips). "See it on the sheet"
  becomes a Grain section eyebrow; story bridge is a Grain amber callout; the
  redundant `📖` story prefix removed. Added the same **confidence rater**
  ("Not yet / Almost / Have it", persisted to `S.confidence`).

Pivot Lab, progress, flags, quizzes, and saved state unchanged. Zero build step.

## [1.62.0] — 2026-06-23 — 🎨 GRAIN redesign · Phase 1 (SQL pilot)

The pilot kit, end-to-end in Grain — proving the pattern before rolling to the
rest. **The sql.js query engine is untouched** (runner, JOIN/Aggregation labs,
schema all still execute live).

**Shell restyled to Grain (`sql/index.html`):**
- Links `../assets/grain/grain.css`; the kit's own semantic vars (`--bg`,
  `--surf`, `--accent`, `--text`, `--muted`, `--border`, `--red/green/yellow`…)
  are re-pointed onto Grain tokens — no one-off hex. The whole kit (cards,
  buttons, nav, drills, labs, terminal) recolors to clay-on-cream. The light
  default is the full Grain cream look; the dark toggle maps onto warm stone
  tokens. Headings now use Space Grotesk.
- **Emoji → Lucide line icons** across nav (brand/exam/settings/theme), home
  tiles, drill pickers, lab tabs, hint/answer buttons, flags, and warnings.
  Lucide loads from CDN; a `#main` MutationObserver re-renders icons after
  every view change.

**Lesson view rebuilt to the Grain "Say It Out Loud" anatomy:**
- A single bordered card: **megaphone header → dark code block (the query) →
  🗣️ one-line everyday-words `say` → chunk-by-chunk `lines` breakdown** (clay
  chunk chips) → **"See it on screen"** result table → **Gotcha** → **Quick
  Check** quiz → a new **confidence rater** ("Not yet / Almost / Have it",
  persisted to `state.confidence`, complements the 🚩 flag — never blocks
  progress). Story bridge restyled to a Grain amber callout.

Progress, flags, quizzes, and all saved state are unchanged. Zero build step.

## [1.61.0] — 2026-06-23 — 🎨 GRAIN redesign · Phase 0 (design tokens + hub restyle)

First cycle of the multi-phase **Grain** redesign (brief +
tokens in the `design_handoff_grain_redesign` handoff folder). Phase 0 is the
framework-agnostic, zero-build foundation: drop in the design tokens and restyle
the hub. **No engine, link, or saved-progress changes.**

**New — `assets/grain/` design-token layer (drop-in, used as-is):**
- `tokens/{fonts,colors,typography,spacing,elevation,motion}.css` — Grain's CSS
  custom properties (earthy clay/amber/stone palette, Space Grotesk + IBM Plex
  type scale, 4px spacing grid, warm-tinted elevation, motion easings).
- `grain.css` — single entry point that `@import`s the six token layers in
  order. Linked from the hub via `<link rel="stylesheet" href="assets/grain/grain.css">`.

**Hub `index.html` restyled to Grain:**
- The page's own semantic vars (`--bg`, `--accent`, `--ink`, …) are now
  **re-pointed onto Grain tokens** — clay `#C5511F` primary, honey amber accent,
  warm stone neutrals on cream. No one-off hex values remain; both the light
  default and the dark toggle map onto Grain tokens (a dedicated Grain dark
  palette is a later token job, out of scope this pass).
- Type: Space Grotesk for display headings (hero, kit names, card titles), IBM
  Plex Sans for body/UI, IBM Plex Mono for code/metrics.
- **Emoji → Lucide line icons** everywhere (brand mark, theme toggle, Continue/
  beta/method cards, all 11 kit icons, exam badge). Lucide loaded from CDN; the
  theme toggle swaps moon/sun and re-renders.

**Unchanged on purpose:** all markup, links, and JS behavior (theme toggle,
`apk-theme` contract, per-kit progress bars, Continue card, mini-exam badges).
Zero build step; still a static GitHub-Pages site.

## [1.60.0] — 2026-06-16 — 🎮 Tableau kit "Learn by playing" callout

Added a "Learn by playing" card to the Tableau kit home view pointing at the
new **Tableau Analyst Sprint** (prep-companion-apps), mirroring the existing
Excel- and SQL-kit callouts. The reciprocal link: the sprint's lessons already
deep-link back to this kit, and now the kit funnels players to the warm-up game.
Companion to the new Part 3 Tableau sprint shipped in prep-companion-apps
(June 16, 2026 — 1:04 PM ET).

## [1.59.0] — 2026-06-13 — 🚩 Flag-for-review + "Practice this" wrong-lesson fix

Mike-reported (June 13, 2026 — 12:41 AM ET): (1) finishing the Excel XLOOKUP
lesson and clicking "Practice this →" dumped him into the COUNTIF drills;
(2) users need a zero-friction way to mark "I got it right but I'm shaky on
this" and find those items again later.

**Bug fix (Excel + Python only — the other 4 kits were already correct):**
`finishLesson` advances `currentLesson` to the NEXT lesson (for Home resume)
before re-rendering, and `renderLesson` looked the lesson up from
`currentLesson` — so the "Lesson complete" card and its "Practice this →"
button belonged to the next lesson, not the one just finished. Fixed with a
new `doneLesson` state field; the done card, its drill count, Practice-this,
and per-lesson Reset now all bind to the finished lesson. Also: lessons with
zero drills (Unit 0 concept lessons) no longer show "Practice this →" — Next
Lesson becomes the primary button with honest copy.

**New feature (all 6 lesson kits): 🚩 Flag for review.**
- One-tap "🚩 Shaky? Flag to revisit" button on every lesson header, every
  standalone drill, and every guided-practice step. Tap again to unflag.
- Flagged items appear in a "🚩 Your review list" card at the top of the
  kit's Home (hidden when empty), each row jumping straight back to that
  exact lesson/drill, with a "✓ Got it now" button to clear it.
- Persisted per kit in localStorage (`flagged:[]`); stale keys (renumbered
  content) are tolerated silently.

Verified with a new private headless harness (DOM-stubbed node run of each
kit): script evaluation, LESSON_DRILLS index integrity, the
finish-then-practice regression, and the full flag round-trip — 78 checks
green across all 6 kits. Two latent crash guards landed alongside (SQL +
Power BI `navigate()` empty-NodeList guard; Stats `drawStatChart` html-viz
early return).

## [1.58.0] — 2026-06-13 — Bare Basics mode removed everywhere

Mike-directed (June 13, 2026 — 12:07 AM ET): "remove the bare basics feature
from all prep kits, I hated it anyways and now these games are the bare
basics" — the Analyst Sprint companion games now fill that role.

Removed from the hub + all 7 kits that had it (Excel, SQL, Python, Tableau,
Stats, Power BI, Interview):

- Hub: the "Just want the bare basics?" entry card, the cross-kit toggle
  (`apk-basics` flag), the "X of N subjects" progress pill, and the now-unused
  `coreIds` in the KITS adapters. The flag is cleaned from localStorage on load.
- Per kit: the top "Turn on Bare Basics mode" bar + active-mode banner, the
  shared CSS block (amber pills/highlight/dimming), the
  apply/activate/deactivateBasics functions, the "🔖 Bare Basics: X of N"
  lesson-list chips, the ★ pills on core lessons, the lesson-complete
  "next kit's bare basics" handoff links, and Stats' Bare Basics home hero.

Kept: lesson `core:` data flags (inert), the Final Exam Kit's per-subject
study guide (content, not the mode), and each kit's normal lesson flow —
finishing a lesson now always offers Practice/Next Lesson as before the mode
was on. All 8 pages pass the inline-script syntax check.

## [1.57.0] — 2026-06-12 — Companion games rebranded to Analyst Sprint

Mike-directed: the games are now **Excel Analyst Sprint** and **SQL Analyst
Sprint** (series: Analyst Sprint) — search-optimized naming. Both kit
callouts and the README updated; URLs unchanged.

## [1.56.1] — 2026-06-12 — Sprint links follow the companion repo rename

Mike-directed: the consolidated games repo was renamed `sales-sprint` →
`prep-companion-apps`. All sprint links (Excel kit callout, SQL kit callout,
README "Learn by playing") now point at
https://michaelnocito.github.io/prep-companion-apps/. Series branding is
unchanged — the games are still the Sales Sprint.

## [1.56.0] — 2026-06-12 — SQL Sales Sprint is live; sprint links point at the consolidated repo

Mike-directed (June 12, 2026 — 10:21 PM ET): the sprint games were consolidated
into one scalable repo, `github.com/michaelnocito/sales-sprint` (one subdirectory
per skill + hub page, mirroring this repo's structure). Old URLs redirect.

- **SQL kit home:** the "🎮 Learn by playing" card now links the live **SQL Sales
  Sprint** (https://michaelnocito.github.io/sales-sprint/sql/) — queries run
  against an in-browser database, matched unit-for-unit to this kit — with a
  pointer to the Excel sprint as the start of the story. (This closes the
  v1.55.0 "swap this link when the SQL game ships" note.)
- **Excel kit home:** the "🎮 Excel Sales Sprint" callout now points at the new
  home, https://michaelnocito.github.io/sales-sprint/excel/.
- **README:** new "Learn by playing" section linking the Sales Sprint hub and
  both games.

## [1.55.0] — 2026-06-12 — Excel Sales Sprint cross-promo callouts (Excel + SQL kits)

Mike-directed (June 12, 2026 — 9:52 PM ET): the Excel Sales Sprint game
(https://michaelnocito.github.io/excel-sales-sprint/) is revived with a 14-lesson
curriculum matched unit-for-unit to the Excel Kit. Added cross-promo:

- **Excel kit home:** new "🎮 Excel Sales Sprint" callout card (below Pivot Lab,
  same card pattern) — "Practice with real analyst examples… ten minutes, matched
  unit-for-unit to this kit." Opens the game in a new tab.
- **SQL kit home:** new "🎮 Learn by playing" card (above Other Kits) linking the
  Excel game, noting a SQL edition of the sprint is coming next. Swap this link to
  the SQL game when it ships.

## [1.54.1] — 2026-06-12 — GR-H fix: half-visible completion toast (Tableau/Excel/Python) + render-blocking Chart.js (Tableau/Stats)

From Mike's playtest (June 12, 2026 — 7:06 PM ET), after passing all ten v1.54.0 checks:

**GR-H — green completion toast persists across screens, half visible.** Root cause
found and it's kit-specific exactly as the roadmap entry suspected: Tableau, Excel and
Python use a top-anchored toast whose hidden state was only `translateY(-80px)` with
**no fade** — the pill is ~40px tall and anchored at `top:64px`, so after the hide
animation its bottom half stayed parked over the sticky nav (with the last message's
text) until a reload emptied it. The other kits hide with `opacity:0`, which is why
they never showed the artifact. Fix in all three kits: hidden state now
`translateY(-110px)` + `opacity:0` + `visibility:hidden` (matching transition), shown
state restores them. GR-H closed.

**Intermittent page-load delay (Tableau + Stats).** Chart.js was loaded from the CDN
in `<head>` without `defer`, blocking the entire page from painting until the CDN
responded — instant when cached, visibly slow when not ("sometimes delays, sometimes
not"). Both kits now load it with `defer` (neither draws a chart at boot; first chart
happens on user navigation, long after the deferred script runs). Tableau `buildChart`
gained the same `typeof Chart` guard the lesson charts already had. SQL kit already
loads sql.js at the end of `<body>` — not affected.

Headless-verified: all script blocks in the 4 touched kits parse.

**v1.54.0 playtest: ✅ ALL TEN PASS (Mike, June 12, 2026 — steps 054a–054j).**

## [1.54.0] — 2026-06-12 — Tableau kit: 10-improvement sweep (orientation, home rebuild, working Filter shelf, touch support)

One bundled pass over the Tableau kit (Mike's direct ask: "implement 10 improvements").
All verified headless: 3 script blocks parse, all 7 nav routes resolve, all 49 inline
event handlers reference defined functions.

1. **Nav highlight finally moves** — `show()` toggled `.nav-link` but every nav button
   is `.nav-btn`, so "Home" stayed underlined forever. You now always see which tab you're on.
2. **Home rebuilt on the Excel "polished" pattern** (the roadmap's "roll the Lessons home
   section to other kits" item): big resume card (lesson position + title + first-sentence
   teaser + Start/Continue/Review verb), Learn/Practice/Cards path tiles with progress
   bars, **Progress by unit** (6 real units replacing the stale 5-skill map that only
   counted old lesson ids 1–10), and a **Next up** card with the next 3 unfinished lessons.
   Also purged the dead two-generations-old static home markup (incl. an undefined
   `resumeLesson()` handler and a hardcoded "0/28").
3. **Lesson numbers shown by position everywhere** — completion toast said "Lesson 27
   complete!" for the lesson displayed as Lesson 16; Continue button labeled raw ids
   ("Lesson 101"). Both now use `lessonPos()+1`, and Continue targets the last-visited
   lesson only if unfinished, else the first incomplete one (`resumeTarget()`).
4. **Viz Builder months in calendar order** — dragging Month to Columns sorted
   alphabetically (Apr, Aug, Dec…); now uses MONTH_ORDER like the lesson charts. Also
   fixed the scatter x-axis spread that wiped tick colors.
5. **Filter shelf actually filters** — it was a no-op (the old comment admitted it).
   Dropping a dimension now shows its values as tap-to-toggle pills (all on by default);
   unticked values drop out of the chart. A measure shows a teaching note about range
   filters instead.
6. **Touch support for the two drag-only surfaces** — Parsons pieces move on tap
   (drag still works), and Viz Builder fields place by tap-field-then-tap-shelf.
   Phone users were locked out of both before (HTML5 drag needs a mouse).
7. **Lesson list upgrade** — page header survives re-render and counts dynamically
   ("32 lessons", was hardcoded "28"), per-unit done counts (x/y), **▶ Next up** badge on
   the first unfinished lesson, L-number on every card, and a real description line
   (first sentence of the intro — the old `subtitle` field no longer exists, so that
   line had rendered empty).
8. **Practice resumes where you left off** — each drill-type card opens at the first
   unfinished exercise with a "continue at #N" cue (was always #1).
9. **"Reset all kits" resets ALL kits** — it only cleared the original 5 keys; now also
   Power BI, Interview, Simulator, Final, Chart Literacy, Forecasting + the hub's
   last-kit pointer. Settings copy updated ("all 5 kits" → "every kit in the suite").
10. **Celebration + theme polish** — back-to-back toasts no longer get cut short by the
    previous toast's timer; one shared AudioContext instead of a new one per celebration;
    and the workspace-tour highlight dropped the last old-teal `rgba(88,170,162,…)`
    leftover for the accent blue.

## [1.53.1] — 2026-06-12 — Fix SQL-a1 + Excel fill-in scaffold (test feedback)

**SQL-a1 fix (blocker from v1.53.0):** when a query had a SQL syntax error
(e.g. typing `sdfsf`), the catch block returned early and the attempt counter
never incremented — so progressive help never fired. Syntax errors now count
as a miss the same way wrong rows do: miss 1 auto-opens the hint, miss 2 fills
the first half of the answer, miss 3 fills the full answer. Error message still
shown above the scaffold prompt.

**Excel fill-in-the-blank (XL-b partial):** matched the SQL Lab pattern.
- **Progressive scaffold on miss:** miss 1 = show hint, miss 2 = auto-fill the
  **first half** of the answer into the input, miss 3 = fill the **full answer**.
  Per-drill attempt counter (`_fillAttempts`) resets on a correct answer.
- **Sized blank lines:** the `___` placeholder in `partial` now renders as a
  monospace underscore run sized to the actual missing text length, so the
  learner sees visually how much is missing. Falls back to `___` literal when
  the partial/answer shape doesn't match.

Headless-verified: all 11 kits' scripts parse; every top-level nav route in
the 9 unchanged kits resolves to a renderer (FC-a smoke + 5–9 smoke
coverage check).

## [1.53.0] — 2026-06-12 — SQL Lab: progressive answer scaffold on miss (JOIN + Aggregation)

Fixes a testing blocker (SQL-a partial, June 12, 2026 — 12:11 AM ET): the JOIN and
Aggregation labs only had a manual "Show Answer" button and a loose row-count check —
no graduated help when a learner keeps missing, unlike the Parsons drill. Now both labs
escalate help the same way Parsons does, driven by a real correctness check:

- **Correctness check** — the user's result rows are compared against the model answer's
  rows (not just the row count), so a wrong query actually registers as a miss. A match
  shows **"✓ Correct"** + celebrate.
- **Miss 1:** the 💡 Hint auto-opens. *"Hint opened below — adjust and Run again."*
- **Miss 2:** the **first half** of the answer is filled into the editor. *"Finish it and Run again."*
- **Miss 3:** the **full answer** is filled in. *"Run it to see the target result."*

Shared `_runLabQuery(kind, idx)` + `_labAttempts` counter; `runJoinQuery`/`runAggQuery` are
now thin wrappers. Manual "📋 Show Answer" button kept as the explicit last resort.
Headless-verified (script parses). Free Lab (freeform) and the two stub labs unaffected.

## [1.50.0] — 2026-06-09 — Two new standalone kits: Chart Literacy + Forecasting & Trend Modeling

Added two tool-agnostic concept kits that teach the *thinking* the tool kits assume, plus Tableau visualization additions. Built on the shared single-file pattern (calm-analyst design system, guided path, tap-the-choice drills, flashcards, glossary). New non-colliding kit folders — no existing kit, id, or saved progress touched.

**New — Chart Literacy Kit (`chart-literacy/`)** — 13 lessons, 43 drills, 20 flashcards, 23 glossary terms.
- Unit 0: what a chart encodes · the visual-encoding accuracy ranking · reading any axis.
- Unit 1 (the 6 you'll use most): bar, line, scatter, pie/donut, treemap/heatmap, waterfall.
- Unit 2: how charts lie (truncated axes, cherry-picking) · misleading comparisons (bases, normalizing).
- Unit 3: choosing the right chart (question→chart path) · explaining a chart to stakeholders.

**New — Forecasting & Trend Modeling Kit (`forecasting/`)** — 13 lessons, 42 drills, 20 flashcards, 25 glossary terms.
- Foundations: what forecasting is (and isn't) · time-series anatomy (trend/season/cycle/noise) · signal vs noise.
- Trend & smoothing: moving averages · exponential smoothing (α) · linear trend (slope/R²) · seasonality & seasonal indices.
- Models: regression on drivers · Holt-Winters (level/trend/season) · ARIMA in Everyday words.
- Evaluating & communicating: MAE/MAPE/RMSE + train/test split · prediction intervals (the fan chart) · common mistakes + presenting a forecast.

**Tableau kit additions (shipped earlier this session, ids 29–32):**
- L29 Trend Lines & Reference Lines (Analytics pane, R²) + 4 drills.
- L30 Build a Scatter Plot, L31 Build a Treemap, L32 Build a Map — each with drills.
- (Dual-axis bar+line was already covered by L20 Dual-Axis & Combined-Axis Charts.)

**Cross-linking:** hub homepage gets "New" cards for both kits. New kits link to Tableau/Power BI/Stats/each other; SQL, Power BI, Tableau, and Stats kits gained links to the two new kits. Fixed a stale `../statistics/` link (→ `../stats/`) in Chart Literacy.

**Headless-verified:** every kit's inline script parses; all guided-path drill references resolve; every drill is covered by a lesson; every quiz/answer index is valid.

**Playtest (June 9, 2026):** ✅ Tableau Trend Lines (29a–c), ✅ Tableau Build Scatter/Treemap/Map (T1a–e), ✅ Chart Literacy (CL-a–d) all PASSED. Forecasting kit + cross-links awaiting playtest. Personal site (`michaelnocito.github.io`) feature card updated with both new kits (shipped same day — blocker).

## [1.49.1] — 2026-06-08 — SQL Parsons: scaffold layout fix (Task 1 ✅)

After hint fires, layout restacks to Answer-on-top / Available-Lines-below — reads top→bottom naturally. Reset restores original side-by-side.

## [1.49.0] — 2026-06-08 — SQL Parsons: progressive scaffold on wrong answer (Task 1)

Put in Order drill now gives progressive help when wrong:
- **1st wrong attempt:** first half of lines snap into the answer zone in correct order (locked/dimmed). Message: "first N lines placed for you — drag the rest."
- **2nd wrong attempt:** full correct answer shown locked. "Full answer shown — study the order." Next → button appears.
- Reset and correct answer both clear the attempt counter.

---

## [1.48.0] — 2026-06-05 — Excel expanded to 28 lessons (Units 4–6)

Excel is now the deepest kit, matching Tableau's lesson count. Added 3 new units, 12 new lessons:

- **Unit 4: Deeper Formulas** — Excel Tables (Ctrl+T), Nested IF/IFS, INDEX+MATCH, SUMPRODUCT
- **Unit 5: Charts & Formatting** — Your First Chart, Conditional Formatting, Data Validation, Named Ranges
- **Unit 6: Power Tools** — Power Query Basics, Dynamic Arrays (FILTER/UNIQUE/SORT), Keyboard Shortcuts & Speed, Protecting Your Work

Drill arrays expanded: FILLS/BUGS/WRONG/ESQL now 24 entries each; PARSONS 22 (shortcuts+protecting skip — no formula to order). LESSON_DRILLS entries added for all 12 new ids. 6 new CARDS, 4 new GLOSSARY terms.

---

## [1.47.0] — 2026-06-05 — Excel polish: home lessons section + nav flow fixes (all kits)

**Excel kit — polished example:**
- **Home screen lessons section:** new "Lessons" card shows unit-by-unit progress bars + up to 3 next-up lessons with direct links. Home now answers "where are the lessons?" without hunting the nav.
- **Fixed: `finishLesson` ID bug** — was using `lid+1` (breaks for Unit 0 ids 101–104); now uses `nextLessonId()` (array-position based). After L104, correctly advances to L1 instead of a nonexistent id=105.
- **Fixed: `gotoNextLesson` ID bug** — was `lid < DATA.LESSONS.length` + `lid+1` (after L104 the condition `104 < 16` fired "you finished everything!"). Now uses `nextLessonId()`.
- **Fixed: invisible "Next Lesson" button** — was `btn-ghost` (white text = invisible in light mode). Changed to `btn-outline`, renamed from "Skip to next lesson" to "Next Lesson →".
- **Unit completion celebrations** — completing the last lesson in a unit now fires a 🎊 toast.
- **Mobile nav** — nav now scrolls horizontally on ≤600px instead of wrapping into multiple rows.
- **Stale lesson count** — lessons view header updated from "12 lessons" to "16 lessons across four units".

**All kits (Excel, SQL, Python, Stats, Power BI) — same nav fixes:**
- `gotoNextLesson` rewritten to use `nextLessonId()` in all 5 affected kits.
- Python: `finishLesson` currentLesson advancement also fixed.
- Next-lesson buttons changed from `btn-ghost` to `btn-outline` where applicable.
- Tableau was already correct (pilot kit); no changes needed.

---

## [1.46.0] — 2026-06-04 — Curriculum rollout complete: all 5 remaining kits

Full 6-month curriculum pattern rolled to Excel, SQL, Python, Stats, and Power BI.
Each kit received: Unit 0 Foundations (4 new lessons, ids 101–104), 📖 story bridges on
all 12 existing lessons, position-based nav (lessonPos/nextLessonId), and lesson number
display fixed to use array position instead of raw id.

- **v1.42.0 Excel:** Unit 0 "Before You Type a Formula" (grid, cell refs, types, formulas)
- **v1.43.0 SQL:** Unit 0 "Before You Query" (DB structure, grain, keys, NULL/query shape)
- **v1.44.0 Python:** Unit 0 "Before You Code" (values/vars, types, libraries, DataFrame)
- **v1.45.0 Stats:** Unit 0 "Before You Calculate" (stats purpose, variables, pop/sample, describe vs infer); renderLessonList updated to include unit 0
- **v1.46.0 Power BI:** Unit 0 "Before You Build" (table/grain, types, aggregation, Load→Shape→Analyze loop)

Total new lessons added: 20 (4 per kit × 5 kits). Story bridges added: 60 (12 per kit × 5 kits).
All kits: 16 lessons each (was 12). Interview kit: intentionally skipped (meta-skills, no tool grain).
All syntax-clean (headless verified). Pushed live.

---

## [1.41.0] — 2026-06-04 — Tableau story bridges complete: all 28 lessons threaded

Story bridges added to L11–L20 (Tooltips, Chart Choice, Telling a Story, Live/Extract,
Joins/Unions/Relationships, Data Properties, Sets, Hierarchies, Parameters, Dual-Axis).
Every Tableau lesson now opens with a 📖 narrative bridge that recalls the prior lesson
and introduces exactly one new idea — the coffee-company scenario runs end-to-end through
all 28 lessons. Tableau pilot is now fully narrative-complete.

---

## [1.40.0] — 2026-06-03 — Curriculum pilot v4: finest-granularity Tableau beginner→mid path

Mike chose "fill every big jump + split bundles." June 3, 2026 — 9:17 PM ET.

- **3 new intermediate micro-lessons:** *Sorting Your View* (before Filtering), *Your
  First Calculation* (Profit = Rev − Cost, before Calculated Fields), *From One Sheet
  to a Workbook* (before Building a Dashboard).
- **Split the bundle:** "Filters & Sorting" → **Sorting Your View** + **Filtering Your
  Data** (two lessons, smaller steps).
- **Story bridges threaded through the whole beginner→mid path** (Unit 0 → Unit 1 →
  Unit 2 → into Unit 3): 18 lessons now each recall the prior lesson and add one idea.
- Tableau now **28 lessons**. Order: Unit 0 → Interface → Your First Drag → Dim/Measures
  → Bar → Line → Sorting → Filtering → Marks → Your First Calculation → Calc Fields →
  Aggregation → Grouping → Sheets-to-Workbook → Dashboard → …

Remaining: bridges on L11–L20 (Tooltips/Chart Choice/Story + cert units), then roll the
whole pattern (Unit 0 + prereqs + depth + story bridges + intermediate lessons) to the
other 5 kits. Headless-verified: 3 scripts clean; 28 lessons; position-nav intact.

## [1.39.0] — 2026-06-03 — Curriculum pilot v3: first intermediate micro-lesson

Mike: bridges help but the biggest gaps need NEW smaller lessons inserted. June 3,
2026 — 9:12 PM ET.

- **New intermediate micro-lesson "Your First Drag"** inserted between "The Interface"
  (where things live) and "Dimensions vs. Measures" (a concept) — the missing
  *"just do one simple thing"* step. Teaches the single core gesture: drag a field
  onto a shelf, watch the canvas redraw, drag it off to undo. Pure confidence-builder.
- Placed by **array position** (id 25, between lessons 1 and 2) — position-based nav
  flows Interface → Your First Drag → Dimensions vs. Measures with no renumbering.
- Tightened Lesson 2's story bridge to build on the drag lesson.

Tableau now 25 lessons. Demonstrates the "intermediate micro-lesson" approach; scanning
for the other large jumps next (see chat / `CURRICULUM_PLAN.md`). Headless-verified: clean.

## [1.38.0] — 2026-06-03 — Curriculum pilot v2: story thread + lesson layering

Mike's feedback on v1.37.0: good start, but the jumps between lessons are still too
big and there's no narrative pulling it together. June 3, 2026 — 9:08 PM ET.

- **Story thread:** a running scenario now threads the kit — *you're a new junior
  analyst at the coffee company; your manager's questions drive each lesson* (reuses
  the existing reps/regions/products). Rendered as a 📖 "story bridge" at the top of
  each lesson.
- **Lesson-to-lesson layering:** every bridge **recalls the previous lesson and adds
  exactly one new idea** ("you can split by region; now total the sales → dimensions
  vs. measures"), so the sequence reads as one continuous build, not a topic list.
- New `story` field (rendered in place of the bare prereq callout; prereq kept as
  fallback). Piloted on **Tableau Unit 0 + Unit 1 (8 lessons)**; rolls to all lessons/kits.

Headless-verified: 3 scripts clean; 8 story bridges; render wired.

## [1.37.0] — 2026-06-03 — Curriculum rebuild PILOT: Tableau "Unit 0 — Foundations"

First build toward the 6-Month Analyst Standard (`CURRICULUM_STANDARD.md` /
`CURRICULUM_PLAN.md`). Tableau is the pilot. June 3, 2026 — 8:51 PM ET.

- **New "Unit 0 — Before You Build" (4 foundation lessons), rendered FIRST:**
  - 0.1 **How Tableau Sees Your Data** — rows/fields and the **grain**.
  - 0.2 **Field Types & Why Tableau Colors Them** — data type → blue/green.
  - 0.3 **What "Aggregate" Means** — many rows → one number, before any SUM button.
  - 0.4 **The Analyst's Loop** — question → field → shelf → chart → insight ("so what").
- **Per-lesson PREREQUISITE line** — new `prereq` field rendered as a "📎 Before this:"
  callout. Added to Unit 0 + Unit 1 (L1–L4); rolls to the rest next.
- **Depth beats** on the flagged beginner lessons: L2 (a number can be a category —
  Year/ZIP/Store ID), L3 (lead a deck with one sorted bar — applied beat).
- **Position-based navigation** (`lessonPos` / `nextLessonId`) so Unit 0 sits at the
  front WITHOUT renumbering the existing 20 lessons — **saved progress + LESSON_DRILLS
  untouched**, ships as MINOR (not a v2.0.0 progress-wipe). "Lesson X of N", "next
  lesson", and the complete-card now follow display order; foundation lessons (no
  drills) show a clean "Next lesson →".
- Updated stale home copy (24 lessons).

Tableau now 24 lessons. Pattern proven here; rolls to Excel/SQL/Python/Power BI/Stats
next (each gets its own Unit 0 + prereqs — see `CURRICULUM_PLAN.md`). Headless-verified:
3 scripts clean; 24 lessons, Unit 0 first, existing ids 1–20 intact.

## [1.36.0] — 2026-06-03 — Finishing wave: borderline visuals closed + handoff refreshed

"Big push to finished." June 3, 2026 — 8:31 PM ET.

- **Closed the 3 remaining borderline visual-parity cases** (sweep now 100%, no asterisks):
  - **SQL L10 Window Functions:** table now shows ROW_NUMBER / RANK / DENSE_RANK / LAG together.
  - **Power BI L6 Basic DAX Aggregations:** four cards — SUM / AVERAGE / COUNTROWS / DISTINCTCOUNT.
  - **Stats L9 Hypothesis Testing:** both **H₀ and H₁** claim cards (via the new `html` viz support).
- **Health check:** all 9 kits' inline scripts syntax-clean; Tableau structural integrity verified
  (84 LESSON_DRILLS references all in range; drill arrays + 20 sequential lessons intact).
- **`CLAUDE.md` handoff refreshed** to v1.36.0 with a top-of-file summary of the whole June-3
  session (was stale at v1.22.0).

## [1.35.0] — 2026-06-03 — Visual-parity sweep COMPLETE (SQL, Python, Power BI, Stats)

Finished the all-kits sweep ("do them all"). Every "See it" visual now shows
every co-equal concept its lesson names. June 3, 2026 — 6:48 PM ET.

- **SQL (4):** L5 aggregates (COUNT/SUM/AVG/MAX/MIN columns), L7 HAVING+DISTINCT
  comparison, L8 CASE+COALESCE columns, L12 three recon patterns (gaps/dupes/mismatch).
- **Python (7):** L1 int/float/str/bool, L3 function+loop, L5 describe/select/value_counts,
  L6 ==/&/isin, L7 sort_values/nlargest/value_counts, L10 isnull/fillna/dropna,
  L11 strip/lower/replace/contains — multi-statement code + output.
- **Power BI (4):** L5 calc-column table + measure card, L8 TOTALYTD/SAMEPERIODLASTYEAR/
  DIVIDE table, L9 slicer + filter-pane (3 levels), L10 drill-through + cross-filtering.
- **Stats (2):** L1 mean/median/mode 3-bar chart; L4 symmetric/right/left skew sparklines
  (added optional `html` support to `lessonStatHTML` since `drawStatChart` is single-series).

**All 6 kits swept** (Tableau, Excel, SQL, Python, Power BI, Stats). Borderline
"menu-style" cases (SQL L10, PBI L6, Stats L9) intentionally left as single worked
examples. Headless-verified: all kits' inline scripts syntax-clean.

## [1.34.0] — 2026-06-03 — Visual-parity sweep, Excel kit complete

Kit 2 of 6 in the sweep. June 3, 2026 — 6:28 PM ET.

- **L1 Your First Formula:** grid now shows **SUM (500) / AVERAGE (125) / COUNT (4)**
  result rows (was SUM only).
- **L5 Count & Sum with Conditions:** shows **COUNTIF (3) + SUMIF (260)** (was SUMIF only).
- **L10 Text Functions:** a 4-row table — **TRIM / PROPER / LEFT / LEN** (was PROPER only).
- **L11 Dates and Numbers:** **YEAR (2026) / MONTH (3) / TEXT ('Mar 2026')** rows (was MONTH only).
- **L8 Slicers, Sorting & Grouping:** grid now shows a **slicer chip + sorted rows + grouped
  months** — all three tools (was a single filtered pivot).

Sweep progress: Tableau ✅, Excel ✅. Next: SQL → Python → Power BI → Stats.
Headless-verified: 2 scripts clean.

## [1.33.0] — 2026-06-03 — Visual-parity sweep, Tableau kit complete

Per Mike's "sweep all kits" — audited every kit's "See it" visuals (found ~26
gaps total; tracked in `VISUAL_PARITY_SWEEP.md`). This cycle fixes the remaining
Tableau gaps. June 3, 2026 — 6:20 PM ET.

- **L8 Aggregation:** now a table showing **SUM / AVG / COUNT / COUNTD** with each
  one's result + "what it answers" (was a single SUM bar).
- **L5 Filters & Sorting:** now shows the **three filter types** (dimension /
  measure / Top N) as chips plus a sorted result (was a sorted bar, no filter).
- **L12 Chart Choice:** now a **5-chart-type grid** (bar / line / scatter / pie /
  map), scatter highlighted as the example (was scatter only).
- **L6 Color, Size & Labels:** now one mark showing **all three encodings**
  (Color + Size + Label) (was a color-only bar).

Tableau kit fully swept (L5, L6, L8, L12, L15, L20). Next kits: Excel → SQL →
Python → Power BI → Stats. Headless-verified: 3 scripts clean.

## [1.32.0] — 2026-06-03 — Visual parity sweep: show every concept the text names

Mike (playtest): L15's "See it on screen" showed a nice JOIN but the text names
JOIN + UNION + RELATIONSHIP — "if we call it out in text we need visuals."
Principle: when a lesson names co-equal concepts, the visual must show all of
them. June 3, 2026 — 6:13 PM ET.

- **L15 "Joins, Unions & Relationships":** replaced the join-only visual with a
  **three-part visual** — JOIN (glue columns on a key), UNION (stack same-shape
  rows into one taller table), RELATIONSHIP (link on a key without flattening).
- **L20 "Dual-Axis & Combined-Axis":** added a **combined-axis mini-visual** beside
  the dual-axis one (two scales vs. one shared scale) on the "Dual vs Combined
  axis" breakdown block — the title names both, so both are now shown.

Sweep finding (not yet changed — pending Mike's call): a weaker, "menu-style"
pattern exists in a few older Tableau lessons where the text lists several
*options* but the visual shows one worked example — L5 Filters & Sorting
(filter types), L6 Color/Size/Labels, L8 Aggregation (SUM/AVG/COUNT/COUNTD),
L12 Chart Choice (chart-type menu). These are arguably fine as one example; flagged
for a decision rather than auto-rewritten.

Headless-verified: 3 scripts clean; L15 three-part + L20 combined-axis present.

## [1.31.0] — 2026-06-03 — Final Exam study guide: per-section "See it" visuals

The Final Exam Kit's bare-basics study guide was text-only (it was never part of
the earlier visuals sweep). Added a compact "📺 See it" diagram at the top of each
of the 7 subject sections — making the definitions visual without bloating the
40+ bullets. June 3, 2026 — 1:30 PM ET.

- **Excel:** `$A$1` 🔒 stays put vs `A1` ↘ shifts (absolute vs relative refs).
- **SQL:** the clause-order chain (SELECT → FROM → WHERE → GROUP BY → HAVING →
  ORDER BY) + WHERE-before / HAVING-after note.
- **Python:** the `df → .groupby('region') → ['revenue'].sum()` flow.
- **Tableau:** blue dimension vs green measure pills.
- **Statistics:** a right-skew bar sparkline with median (middle) vs mean (pulled
  right) markers.
- **Power BI:** a star-schema diagram (Sales fact in the center, dimensions around).
- **Interview:** the STAR chips (Situation → Task → Action → Result).

Implementation: a new `studyViz(key)` helper (pure HTML/CSS, no Chart.js) rendered
at the top of each `study-body`, plus `.study-viz` styles. Headless-verified: inline
script syntax-clean; helper + render hook present.

## [1.30.0] — 2026-06-03 — Tableau cert beef-up, Cycles 5–7: Hierarchies, Parameters, Dual-Axis (L18–L20)

Final wave of the cert-critical subset (Mike: "keep going"). Completes Unit 5 and
the whole cert-critical plan in `TABLEAU_CERT_PLAN.md`. June 3, 2026 — 1:15 PM ET.

- **L18 — "Hierarchies"** (Domain 2.2): file-folder +/− analogy; build-a-hierarchy
  block + when-to-use; html collapsed↔drilled-down visual (Category ▸ Product);
  misconception bust (a hierarchy nests, it doesn't merge — that's a group).
- **L19 — "Parameters"** (Domain 2.3): thermostat-dial analogy; create-and-wire
  block + when-to-use; html parameter-control mock; misconception bust (a
  parameter does nothing until a calc/filter references it).
- **L20 — "Dual-Axis & Combined-Axis"** (Domain 2.1): duet analogy; build-a-combo
  block + dual-vs-combined; **real Chart.js dual-axis visual** (Revenue bars on a
  left axis, Units line on a right axis) — added a `dualaxis` branch with a
  second `y1` scale to `drawLessonChart`; misconception bust (only synchronize
  axes when units match).
- **9 new guided tap-the-choice drills** across FILLS/ESQL/WRONG/BUGS/PARSONS;
  `LESSON_DRILLS[18..20]` wired.

**Cert-critical subset COMPLETE** — Tableau now 20 lessons covering exam Domain 1
(connections/data model/data properties) and the key Domain 2 organizers
(groups, sets, hierarchies, parameters, dual-axis).

Headless-verified: 3 scripts clean; 20 sequential lesson ids; FILLS=19, ESQL=20,
WRONG=17, BUGS=15, PARSONS=13; LESSON_DRILLS keys 1–20; dualaxis branch present.
(Dual-axis chart renders live via Chart.js — confirm visually on the live URL.)

## [1.29.0] — 2026-06-03 — Tableau cert beef-up, Cycle 4: Sets (L17)

Cycle 4/7 (exam Domain 2.2). Opens the new Unit 5. June 3, 2026 — 1:09 PM ET.

- **New Lesson 17 — "Sets"** (Unit 5: Sets, Hierarchies, Parameters & Dual-Axis).
  "VIP list that updates itself" analogy; introduces IN/OUT as the core idea
  (kept light per Mike — the deeper IN/OUT-in-filters explainer stays parked);
  create-a-set block (General / Condition / Top tabs) + what-you-do-with-a-set.
- **Visual:** an html IN / OUT two-column split ("revenue over $200" → IN vs OUT).
- **Misconception bust:** "a set is just a fancy filter" → it's a reusable,
  dynamic IN/OUT membership that recomputes as data changes (vs a static group).
- **3 guided tap-the-choice drills:** ESQL "dynamic IN/OUT = Set" (idx 16),
  WRONG "Top-10 group went stale → use a Top-N Set" (idx 14), FILLS "drag set to
  Filters to keep IN members" (idx 16). `LESSON_DRILLS[17]` added.

Headless-verified: 3 scripts clean; 17 sequential lesson ids; FILLS/ESQL=17,
WRONG=15; LESSON_DRILLS keys 1–17.

## [1.28.0] — 2026-06-03 — Tableau cert beef-up, Cycle 3: Managing Data Properties (L16)

Cycle 3/7 of the Desktop Specialist push (exam Domain 1.3). Completes the Unit 4
"Connecting & Preparing Data" mini-unit. June 3, 2026 — 1:06 PM ET.

- **New Lesson 16 — "Managing Data Properties"** (Unit 4). Moving-boxes-labels
  analogy; a "five properties" block (rename, alias, data type, geographic role,
  default properties) + a "which one do I need?" decision aid.
- **Visual:** a before/after `table` (raw field/value → cleaned display) showing
  rename / alias / data type / geographic role as display-layer fixes.
- **Misconception bust:** rename/alias are display-only (source untouched), and
  rename ≠ alias; plus a text geo column won't map until given a Geographic Role.
- **3 guided tap-the-choice drills:** ESQL "rename a VALUE = Alias" (idx 15),
  FILLS "map needs Geographic Role" (idx 15), BUGS "state won't map → assign
  geographic role" (idx 13). `LESSON_DRILLS[16]` added.

Headless-verified: 3 scripts clean; 16 sequential lesson ids; FILLS/ESQL=16,
BUGS=14; LESSON_DRILLS keys 1–16.

Also: parked a Tableau **IN/OUT explanation** request (filters/categories → Sets)
to the Parking Lot per Mike — revisit at L17 Sets once the Workspace feature is done.

## [1.27.0] — 2026-06-03 — "Know Your Workspace" UI module (Tableau, Power BI, Excel)

New feature addressing the UI-learning wall (separate from the knowledge wall):
learners struggle with "where is that button," not just concepts. Researched the
best fit for our setup (labeled-graphic + hotspot quiz win for UI learning at low
cognitive load) and built it across the three GUI-tool kits. June 3, 2026 —
12:54 PM ET.

- **New 🧭 Workspace module** (nav entry in Tableau, Power BI, Excel) with two
  phases on one interface mockup: **① Tour** (tap a panel → it explains itself)
  and **② Find it** (a hotspot drill — prompt asks "where would you…", you tap
  the correct region; green/right, red/wrong, same feedback as tap-the-choice).
- **Accessible from anywhere** via the nav, AND woven into the lesson flow:
  a "🧭 New here? Tour the workspace" CTA on each kit's interface/first lesson
  (Tableau L1 & Power BI L1 "Interface"; Excel L1, since Excel has no interface
  lesson — built a fresh Excel mockup: ribbon, name box, formula bar, column
  headers, grid, sheet tabs).
- Per-kit wiring respected: Tableau/Excel use `show()` + `#view-workspace`;
  Power BI uses `navigate('workspace')` into `#main` (+ nav active-map entry).
  New `.ws-spot` hotspot CSS (hover/lit/good/bad) in each kit.

Headless-verified: all three kits' inline scripts syntax-clean; module + nav +
hotspot styles present in each.

## [1.26.0] — 2026-06-03 — Tableau cert beef-up, Cycle 2: Joins/Unions/Relationships (L15)

Cycle 2/7 of the Desktop Specialist push (exam Domain 1.2). June 3, 2026 — 12:33 PM ET.

- **New Lesson 15 — "Joins, Unions & Relationships"** (Unit 4). Tape-side-by-side
  (join) vs stack-rows (union) vs flexible-link (relationship) analogy; a "three
  ways to combine data" block, join-types block (inner/left/right/full), and a
  "when to use which" decision aid.
- **Visual:** an html three-mini-table diagram (Orders + Products lookup → joined
  on ProdID) using the lesson `viz` html path — no dataset change.
- **Misconception bust (the exam's favorite trap):** relationship vs join — a
  join flattens immediately and can double-count on grain mismatch; a
  relationship preserves each table's grain and joins per worksheet.
- **3 guided tap-the-choice drills:** ESQL "stacking rows = Union" (idx 14),
  WRONG "SUM doubled = join grain mismatch, use relationship" (idx 13), FILLS
  "side-by-side on a key = Join" (idx 14). `LESSON_DRILLS[15]` added.

Headless-verified: 3 scripts clean; 15 sequential lesson ids; FILLS/ESQL=15,
WRONG=14; LESSON_DRILLS keys 1–15.

## [1.25.0] — 2026-06-03 — Grouping lesson: visuals for the new sections

Mike (playtest): the Grouping lesson's added breakdown blocks were text-only and
"need visuals, especially the where-did-it-go part." June 3, 2026 — 12:30 PM ET.

- **Engine:** `renderLesson` now renders an optional `html` per breakdown (RAL)
  block, so any block can carry its own inline visual (not just the one top-of-
  lesson `viz`). Small, reusable addition.
- **"Where did my group go?"** now shows a **mock Data pane** — Dimensions list
  with the new **📎 Product (group)** field highlighted at the BOTTOM and an
  "⬅ lands here" callout. Directly answers the question visually.
- **"3 ways to group"** gets a 3-method → one-field flow diagram (in the view /
  headers / Data pane → 📎 one grouped field).
- **"Group vs. Set vs. Hierarchy"** gets a 3-up icon comparison
  (📎 Group · ◐ Set IN/OUT · ▸ Hierarchy).

Headless-verified: 3 scripts clean; block.html path live.

## [1.24.0] — 2026-06-03 — Tableau cert beef-up, Cycle 1: Live vs. Extract (L14) ✅ playtested PASS (June 3)

First lesson of the Tableau Desktop Specialist cert push (see `TABLEAU_CERT_PLAN.md`).
Targets exam Domain 1 (Connecting & Preparing Data, 25% — previously almost
entirely missing). June 3, 2026 — 12:23 PM ET.

- **New Lesson 14 — "Live vs. Extract Connections"** in a new **Unit 4:
  Connecting & Preparing Data (Cert Domain 1)**. Phone-line-vs-photocopy analogy,
  a Live/Extract trade-off breakdown, a "when to use which" decision aid, an
  html two-panel visual, and the misconception bust ("publishing keeps data
  current" → no, an extract is a frozen snapshot until refreshed).
- **3 guided tap-the-choice drills** wired in: ESQL "where do you create an
  extract" (idx 13), WRONG "stale dashboard = un-refreshed extract" (idx 12),
  FILLS ".hyper snapshot = Extract" (idx 13). `LESSON_DRILLS[14]` added.
- **Appended** (ids stay sequential, no renumbering of L1–13). Side effect: the
  "finish line" moved — L13 no longer ends the kit, L14 does.

Headless-verified: 3 scripts clean; 14 sequential lesson ids; FILLS/ESQL=14,
WRONG=13; LESSON_DRILLS keys 1–14.

## [1.23.2] — 2026-06-03 — Grouping lesson: deeper basics for struggling learners

Mike's class is struggling with grouping-method decisions; he asked for more
basics — how the methods are the same/different, use cases, how-to, and the
specific "why don't view-created groups show in the Data pane?" question
(June 3, 2026 — 12:10 PM ET). Verified the actual Tableau behavior against the
official docs before writing (Tableau Help: Group Your Data; Organize Fields in
the Data Pane). Rebuilt the lesson body into four breakdown blocks:

- **"3 ways to group — same result, different starting point"** — in the view
  (marks), in the view (headers), and from the Data pane (Create ▸ Group), with
  the key point that **all three produce the same single grouped field**.
- **"Where did my group go? (the Data-pane gotcha)"** — corrects the common
  misconception: view-created groups **are** saved as a reusable `[Field]
  (group)` paperclip field — they just land at the **bottom of the Dimensions
  list** (not next to the original), and the view swaps the shelf pill, which is
  why they look like they vanished. Data-pane method = surest path to reuse.
- **"Group vs. Set vs. Hierarchy — when to use which"** + a quick decision cue.
- Note rewritten to explain *why* the three get confused (static merge vs.
  dynamic in/out vs. drill-down nesting).

## [1.23.1] — 2026-06-03 — Grouping lesson: methods + Group/Set/Hierarchy

Mike asked to make sure the new Grouping lesson covers **how to choose the best
grouping method** (June 3, 2026 — 11:48 AM ET):

- Added a second breakdown block, **"Ways to make a group — pick the method that
  fits"**: Visual (select marks → paperclip), Header select, Data-pane dialog
  (best for long lists), Group-by-another-field, and Hierarchy (noted as a
  separate drill-down tool, not a merge).
- Expanded the note to **"Choosing the method"** + a clear **Group vs. Set vs.
  Hierarchy** distinction with a quick decision cue (Electronics-as-one-bar →
  Group; top performers that update → Set; expand Category into products →
  Hierarchy).

## [1.23.0] — 2026-06-03 — Tableau: new Grouping lesson

Mike's class is covering Tableau **Groups**, and the kit had no section on it
(the word "group" only appeared incidentally). Added a dedicated lesson
(June 3, 2026 — 11:33 AM ET):

- **New Lesson 9 — "Grouping"** (Unit 2: Building Better Vizzes). Teaches
  combining several dimension members into one named member, using the kit's
  coffee dataset: group **Espresso Shot + Latte + Cappuccino + Mocha → "Espresso
  Drinks"** and **"Group Other"** to roll the rest into a single "Other" bar —
  i.e. the group-vs-everything-else comparison Mike described (electronics-aisle
  analogy in the opener).
- **"See it on screen" visual** — an HTML two-bar comparison (Espresso Drinks vs
  Other), no Chart.js needed.
- **Group vs. Set note** — clarifies group (static buckets) vs. set (dynamic
  in/out, Top N, conditions).
- **Quick check** + **3 new tap-the-choice drills** wired into the guided path:
  a Fill-in-the-Blank (`Group`), a Describe→Tableau (`Group Other`), and a
  Fix-the-Config bug (check "Group Other"). All at index 12 of FILLS/ESQL/BUGS.
- Unit 3 lessons renumbered 9→10 … 12→13 (ids stay sequential for next-lesson
  nav); `LESSON_DRILLS` rewired accordingly. Now **13 Tableau lessons**.

Headless-verified: 3 inline scripts syntax-clean; 13 sequential lesson ids;
FILLS/BUGS/ESQL at 13 items; LESSON_DRILLS keys 1–13.

## [1.22.0] — 2026-06-03 — Tap-the-choice drills rolled to all kits

Following the Tableau conversion, Mike asked to roll the same tap-the-choice
treatment to the rest. Converted every remaining free-text drill (June 3, 2026 —
11:04 AM ET):

- **Bug Hunt / Fix-the-Code / Fix-the-Formula** — SQL, Power BI, Python, Stats,
  and Excel were all "type the fix." Now each shows the broken code/formula and
  **3 tappable fix options** (one correct + two distractors); tap the right fix,
  wrong taps mark red and disable, hint/answer still available.
- **Describe → X** — Stats and Excel had free textareas. Now **tap-the-phrase**:
  the prompt plus short method/formula chips (e.g. `.mean(), .median(), .mode()`
  for Stats; `=SUM(D2:D100)` vs `=SUM(D2,D100)` for Excel).

Added a `choices` array (correct first, shuffled on render) to all converted
drills — 36 each for Stats/Excel (bugs + describe), 12 each for SQL/Python/Power
BI bugs. Replaced every `<textarea>`/`<input>` + answer-matching with a
data-correct tap handler. Applies to both the Practice tab and the guided
"Practice this" flow. **No free-text answer boxes remain in any kit's drills.**

Verified live across the three render architectures: navigate-based (SQL/Power
BI), item-state (Stats), and indexed (Excel/Python) — correct chip → ✓, wrong →
"try another," no input fields. Headless parse of all five kits is green.

---

## [1.21.0] — 2026-06-03 — Tableau drills: tap-the-choice, no more free typing

Mike: the Tableau practice/"Practice this" drills still had too much free-fill
text — should be minimal tap-the-word/phrase choice. Converted the two free-text
Tableau drill types (June 3, 2026 — 10:35 AM ET):

- **Bug Hunt** — was a "type the corrected code" textbox. Now shows the broken
  config and **3 tappable fix options** (one correct + two distractors); tap the
  right fix, wrong taps mark red and disable, the hint/answer still available.
- **Describe → Tableau** — was a free textarea. Now a **tap-the-word/phrase**
  question (like the fill-in drills): the prompt plus 3–4 code/term chips, tap the
  correct one (e.g. `COUNTD([Product])` vs `COUNT([Product])`, or the right IF
  expression).

Added a `choices` array (correct first) to all 12 Bug and 12 Describe items;
choices are shuffled on render. Applies to both the standalone Practice tab and
the guided "Practice this" flow (shared renderers). Verified live: no input
fields remain, correct/wrong tap feedback works, long code chips render cleanly.

---

## [1.20.1] — 2026-06-03 — Fix: land on the action buttons after finishing a lesson

Mike: answering a lesson's Quick Check correctly bounced the page to the top (or
left you scrolled at the now-gone quiz), so you had to hunt/scroll for the
"Practice this / Next" buttons. Fixed across all 6 lesson kits — on completion
the lesson-complete card's action buttons are now smoothly scrolled into view
(Stats/Tableau scroll to the top where the short complete card sits; Excel/Python
center the complete card in the re-rendered lesson; SQL/Power BI scroll the
newly-appended button row into view). Verified live: buttons land within the
viewport in every kit (June 3, 2026 — 12:08 AM ET).

---

## [1.20.0] — 2026-06-02 — Hub follow-ons: mini-exam badge + Bare Basics progress

Two hub (root `index.html`) features Mike greenlit (June 2, 2026 — 11:56 PM ET):

- **Mini-exam score on each kit card.** The Final Exam now persists per-section
  scores (`apk-final.sectionScores`); the hub reads them and shows a badge on
  each kit card — **"✓ Exam 4/4"** (green) once a subject's mini-exam is passed
  (≥75%), or **"📝 Exam 2/4"** (grey) if taken but not yet passed.
- **Bare Basics cross-kit progress.** The hub's Bare Basics card shows
  **"🔖 Bare basics: X of 6 subjects complete"** — computed by checking each
  lesson kit's core (must-know) lessons against its saved progress. Hidden until
  at least one subject's basics are done.

Also (GR-D extended, **proof slice**): added tasteful parenthetical analogies to
4 Excel quiz explanations (e.g. "A number stored as text is a price tag written
in crayon — looks right, won't scan"). Pending Mike's read on whether to roll the
quiz/glossary analogy treatment across all kits — recommendation is to keep it
sparing (intros already carry the analogy load; over-applying risks repetition).

Verified: headless parse of hub + final; live check with injected state — SQL
card showed "✓ Exam 4/4", Excel "📝 Exam 2/4", basics pill "1 of 6 subjects".

---

## [1.19.0] — 2026-06-02 — Per-kit mini exam + Excel/Python nav overflow fix

Closing out the active backlog (June 2, 2026 — 11:44 PM ET):

- **Per-kit mini exam.** Every lesson kit (Excel, SQL, Python, Tableau, Stats,
  Power BI) gets a **"📝 Exam"** entry in its nav that deep-links to that
  subject's section of the Final Exam (`final/#exam-<subject>` — new hash route
  that opens the exam and scrolls to the section). The learner answers that
  subject's questions and submits just that section (reusing the GR-C per-section
  logic), getting an immediate score. **No content duplication** — the Final
  Exam's question pool stays the single source of truth. _(Deferred: marking the
  kit "complete" on the hub when the mini exam is passed — that's cross-kit hub
  state for a later cycle.)_
- **GR-G — home/Excel makeover:** investigated. Excel's home is already
  hero-led and modern (leads with the resume/Continue card, Pivot Lab prominent,
  no 3-tile grid), so no redesign was warranted. The one real defect was a
  **horizontal-scroll bug**: Excel's and Python's nav bars had `flex-wrap:nowrap`,
  so on narrower windows the buttons pushed the page ~190px wide and created a
  sideways scrollbar. Fixed (added `flex-wrap:wrap` + `min-height`); the other 5
  kits already wrapped. Mike confirmed the home is otherwise fine as-is.

With this, every active roadmap bucket is clear (parking lot excluded). Verified:
headless parse of all touched kits + live check that the Exam deep-link opens the
right Final Exam section with its submit button.

---

## [1.18.0] — 2026-06-02 — GR-D: every lesson opens with a real-world analogy

Mike's GR-D (and his own "VLOOKUP is like a phone book" rule): lead each lesson
with a concrete non-tech analogy before the technical detail, so beginners get a
mental hook first. Done across **all 6 lesson kits — 72 lessons** (June 2, 2026 —
11:22 PM ET). Examples:

- Excel: IF = "a bouncer at a door"; PivotTable = "a junk drawer sorted into bins";
  dates = "a number wearing a costume"; IFERROR = "a safety net under a trapeze."
- SQL: WHERE = "a guest list at the door"; LEFT JOIN = "taking class attendance";
  CTE = "prepping ingredients before you cook"; window fn = "ranking runners
  without pulling anyone off the track."
- Python: DataFrame = "a spreadsheet that lives inside Python"; GroupBy =
  "split-apply-combine of a bake sale"; merge = "a coat check."
- Tableau: dashboard = "a car's dashboard"; Story = "a slideshow that's still
  plugged in"; aggregation = "what a town's 'income' means."
- Power BI: star schema = "a hub airport"; CALCULATE = "changing the channel
  before you read the guide"; publish = "moving a doc to a shared drive."
- Stats: spread = "two pools both '4 ft deep on average'"; hypothesis test = "a
  courtroom"; A/B test = "a taste test with two cups"; CI = "a forecast's range."

The analogy is the first sentence; the existing technical explanation follows
unchanged. (Excel/SQL/Python/Tableau/Power BI lead the lesson `intro`; Stats has
no intro field, so the lead goes on the first section body.) Verified: headless
parse of all 6 kits + live check that the analogy renders first in both lesson
structures. Remaining GR-D scope (quiz explanations, glossary, every `say` line)
not yet swept — intros were the highest-leverage pass.

---

## [1.17.0] — 2026-06-02 — Backlog sweep: GR-C, GR-E, GR-A (Mike: "go for all")

Three High-priority roadmap items, shipped together at Mike's request and each
smoke-tested live (June 2, 2026 — 11:05 PM ET):

- **GR-C — Final Exam per-section submit + cumulative grade.** Each subject now
  has its own "Submit this section" button; submitting locks + grades just that
  section. The top bar offers "Submit all & finish" once everything's answered.
  Results show your score across only the submitted sections (partial, "in
  progress") with a "finish the rest" prompt, and the full grade once all 7 are in.
- **GR-E — Bug Hunt "Check My Fix" input** on **SQL & Power BI** (they were
  Reveal-Fix-only). A textarea + "Check My Fix" validates the attempt against the
  fix (whitespace/case-tolerant, 80% token match) before Reveal stays as fallback.
  Works inside the guided flow too.
- **GR-A — Bare Basics cross-kit handoff.** Finishing a kit's last must-know
  lesson with Bare Basics on now shows "🔖 [Kit] bare basics done — Next: [next
  kit] bare basics →" (Excel→SQL→Python→Tableau→Stats→Power BI→Interview→Final),
  instead of dead-ending at the Final Exam. Hidden when Bare Basics is off.

Verified: headless parse (all touched kits green) + live browser smoke
(per-section lock/partial-score; fix-checker pass/fail incl. loose whitespace;
handoff shows only with basics-on + all-core-done and links to the right kit).

_Still open (large / needs design input): per-kit mini exams, GR-D analogy
sweep, and the GR-G home-simplify + Excel-makeover threads._

---

## [1.16.0] — 2026-06-02 — Lesson visuals now on EVERY lesson (full coverage)

Mike asked to fill the ~15 concept lessons skipped in v1.15.0. Done — all **72
lessons across all 6 kits** now have a "See it on screen" visual (June 2, 2026 —
10:21 PM ET). New this round:

- **Tableau** (5 added → 12/12) — a labeled **interface mockup** (Data pane /
  shelves / Marks / canvas) for the interface lesson, a **calculated-field result
  table** (new Avg Price column highlighted), a **tiled dashboard mockup**, a
  **reference-line chart** (dashed line auto-drawn at the real average), and a
  **Story Points** sequence mockup. Renderer extended with `html` (mockups),
  `table`, and `refline` support.
- **Stats** (5 added → 12/12) — probability bars, biased-vs-true-population
  comparison, a null-distribution bell curve, a p-value-vs-α bar, and a
  **confidence-interval floating bar** (new `ci` chart type).
- **Power BI** (5 added → 12/12) — hand-built mockups: the **Desktop interface**
  (canvas / Visualizations / Fields panes), **Power Query** Applied Steps, a
  **star-schema** diagram (fact + dimension tables), a **report-hierarchy**
  layout, and a **publish→workspace→share** flow. Renderer gained an `html` branch.

**Verification:** headless parse of all 6 kits (green) + live browser smoke test.
The smoke test caught + fixed a correctness bug: Tableau's reference line was
hardcoded at 320, but the real Contoso region totals are ~10× that, so the dashed
line sat at the floor — changed it to auto-compute the actual average (now 1,133,
correctly between the West bar and the rest). Friction check: every visual sits
after the explanation and before the gotcha/quick-check, so the order still guides.

---

## [1.15.0] — 2026-06-02 — Lesson visuals rolled out to every kit ("See it on screen")

Mike approved the prototype style and asked to roll it out across all kits, then
headless-test, smoke-test, and check for UI friction. Done (June 2, 2026 — 9:54 PM
ET). **57 lessons** now show what the concept/output actually looks like, each
placed right where it anchors the mental model (after the explanation, before the
gotcha/quick-check) — so the order still guides the learner:

- **Tableau** (7 lessons) — shelf-config pills + the live Chart.js chart they
  produce (bar/line/scatter, value-sorted where the lesson preaches sorting).
- **SQL** (12) — the result table each query returns, with NULLs styled.
- **Excel** (12) — a mini spreadsheet: fx formula bar + A/B/1-2-3 grid with the
  result cell highlighted.
- **Python** (12) — the code's real output: a console block and/or a dataframe
  table with the pandas index.
- **Stats** (7) — a Chart.js visual of the concept (outlier bar, spread
  comparison, IQR, right-skew histogram, bell curve, correlation scatter, A/B bars).
- **Power BI** (7) — a KPI card (DAX measure result) + proportional HTML bars.

All driven by a reusable per-kit `viz` lesson field. Dependency-light: pure HTML
where possible; Chart.js only in the two kits that already loaded it.

**Verification:** headless parse of every kit's inline JS (all green) + a coverage
script confirming each `viz` is wired. **Smoke-tested live** in a local browser —
all six distinct renderers confirmed rendering (Tableau/Stats charts, SQL table,
Excel grid, Python output, Power BI card+bars). **Friction check** caught + fixed a
real bug: Stats opened the lesson view *after* rendering, so its Chart.js canvas
drew at 0×0 (blank) — reordered so the view is visible before the chart draws.

---

## [1.14.0] — 2026-06-02 — Lesson visuals: "See it on screen" (Tableau prototype)

Mike's note: lessons describe a config (shelves, pills, mark type) and ask the
learner to picture the result before they have any mental image of it. Fix:
show the thing. Added a **"📺 See it on screen"** block to a lesson that renders
the shelf config as colored pills (blue dimensions / green measures) **next to
the actual chart those shelves produce** (Chart.js over the kit's Contoso data).

Prototype scope — **two Tableau lessons** so the style can be judged before
rollout:
- **Lesson 3 "Your First Bar Chart"** → Columns: Region · Rows: SUM(Revenue) →
  renders the sorted bar chart.
- **Lesson 4 "Line Charts & Time"** → Columns: MONTH(Order Date) · Rows:
  SUM(Revenue) · Color: Category · Mark: Line → renders the multi-line trend.

Driven by a reusable `viz` lesson field, so rolling out to more lessons/kits is
mostly data, not code. Theme-aware (dark/light). Parse-verified.

**Pending Mike's sign-off on the style** before rolling out across Tableau and
the other kits — where the right visual differs by kit (SQL → result table,
Excel → cell grid, Python → output/df, Stats → distribution chart, Power BI →
visual + DAX result).

---

## [1.13.0] — 2026-06-02 — Guided Path built on SQL, Stats & Power BI

The Guided Path (finish a lesson → practice that lesson's own drills → next
lesson) now exists on **SQL, Stats, and Power BI** — previously only Excel,
Python, and Tableau had it. Each lesson-complete screen leads with a
**"Practice this →"** button that walks the drills tied to that lesson, with a
progress dot bar, a "← Back to lesson" exit, and a "Skip →" per step; finishing
the last drill rolls into the next lesson (added June 2, 2026 — 7:59 PM ET).

- **Every drill is linked to the first lesson it applies to** — full coverage,
  each drill walked exactly once:
  - SQL — all 36 (FILLS/BUGS/PARSONS ×12).
  - Power BI — all 36 (FILLS/BUGS/PARSONS ×12); concept lessons 1/3/11/12 have
    no DAX drills, so the flow advances past them.
  - Stats — all 60 (FILLS/BUGS/WRONG/PARSONS/ESQL ×12); L5 (Probability Basics)
    has no matching drills and is skipped.
- Stats reused the Tableau-style guided code (same render signatures). SQL and
  Power BI use a flag-based guided mode layered over their existing
  `navigate()`/`#main` drill renderers — normal Practice browsing is unchanged
  (any top-nav click exits the guided flow).

Verified headlessly: every inline script parses, and a coverage script confirms
each drill index 0–11 of every array is linked exactly once. **Interview kit
intentionally excluded** (its rate-the-answer / multiple-choice structure needs
its own design — Mike's call). Mike playtests the three on the live URLs.

---

## [1.12.0] — 2026-06-02 — Guided Path now links EVERY drill (Tableau, Excel, Python)

Mike's note: in the Guided Path kits, every practice drill should be reachable
from the first lesson it applies to — but the `LESSON_DRILLS` maps had gaps, so
some drills were orphaned (never walked by the guided flow). Rebuilt the maps for
**full coverage** (verified June 2, 2026 — 7:46 PM ET):

- **Tableau** — was leaving 7 drills unlinked (fills4, esql2/4/8, bugs11,
  parsons6/11). Now all 60 (FILLS/ESQL/PARSONS/BUGS/WRONG ×12) appear exactly once.
- **Excel** — added the 6 orphaned drills (AVERAGE-range bug → L1; COUNTIF/COUNTIFS
  fill/what's-wrong/Parsons → L5; LEFT Parsons + TRIM describe→Excel → L10) and
  de-duplicated the SUMIF "what's wrong" that was double-linked. Pivot Lab pseudo-
  steps for the concept lessons (6/7/8) preserved. All 60 covered once.
- **Python** — added the one orphan (export-to-CSV Parsons → L12). All 60 covered.

Each drill assigned to the FIRST lesson whose topic it matches. Verified by a
coverage script (every index 0–11 of every drill array linked exactly once, no
dupes, no out-of-bounds) and a JS parse check on all three files.

Still to roll out (separate cycle): the Guided Path itself is **not yet present**
on SQL, Stats, Power BI, or Interview.

---

## [1.11.0] — 2026-06-02 — Tableau: tap-the-word fills + feedback that persists

Two Tableau-kit fixes (reported June 2, 2026 — 7:36 PM ET):

- **Fill-in drills are now Duolingo-style tap-the-word.** The old free-type
  answer box (which used an undefined `.inp` class, so it fell back to raw,
  "old-looking" browser styling) is gone. Each fill now shows the sentence with
  an inline blank and a row of word tiles styled to match Check / Show Hint —
  tap the word that belongs in the blank. Wrong tiles mark red and disable;
  the right tile fills the blank green. Removes the "I don't know the exact
  syntax/spelling" guesswork. All 12 fills rewritten with curated distractors.
- **Quick Check feedback persists.** Lesson quizzes no longer auto-advance after
  ~1.2s (correct) or hide the explanation after ~1.8s (wrong). Correct answers
  now show the explanation with a **Continue →** button (read at your own pace);
  wrong answers keep the explanation on screen and just re-enable the options.
- Also defined the previously-undefined `.inp`, `.code-block`, `.pars-piece`
  classes and `--txt2` / `--bord` vars the JS renderers reference, so other
  Practice inputs stop looking unstyled too.

Verified headlessly (all inline scripts parse; new `pickFill`/`fillChoices`
wired; old `checkFill`/`item.partial` removed). Mike playtests on the live URL.

---

## [1.10.0] — 2026-06-01 — Guided Path rolled out to Tableau

Guided Path now on the **Tableau** kit. After a lesson's Quick Check a complete
card offers **"Practice this →"** which walks that lesson's own drills (fill /
fix / Parsons / describe→Tableau / what's-wrong) then advances to the next
lesson. Topical `LESSON_DRILLS` map. Home gains a prominent **"Start/Continue
learning"** CTA + **"Open Viz Builder"**. Bare Basics banner toned to a quiet
link. Free jumping preserved (Lessons/Practice nav + Skip/All-lessons).

Verified headlessly (lesson → its drills → next lesson; fill/Parsons/what's-wrong
render & check inside the flow), zero console errors. Rollout remaining: SQL,
Power BI, Stats, Interview.

---

## [1.9.0] — 2026-06-01 — Guided Path rolled out to Python

Same Guided Path pattern from v1.8.0 (Excel), now on the **Python** kit. After a
lesson's Quick Check the CTA is **"Practice this →"** and walks that lesson's own
drills (fill / fix-the-code / Parsons / describe→Python / what's-wrong, plus a
Terminal step) before advancing to the next lesson. Topical `LESSON_DRILLS` map.
Home simplified (3-tile grid → prominent Python Terminal card + Resume hero).
Bare Basics banner toned down to a quiet link. Free jumping preserved.

Verified the full loop headlessly (lesson → its drills → next lesson; drill
checks work inside the flow), zero console errors. Rollout continues next:
SQL, Power BI, Tableau, Stats, Interview.

---

## [1.8.0] — 2026-06-01 — Guided Path on Excel (lessons flow into their drills)

Excel prototype for the GR-G "Guided Path" epic. Each lesson now flows straight
into its OWN practice drills before moving on — guided-primary, but free jumping
is preserved.

### Added / Changed (Excel kit only)
- **Merged guided flow:** after a lesson's Quick Check the CTA is now
  **"Practice this →"** (not "Next lesson"). It walks that lesson's relevant
  drills one at a time — fill-in-the-blank, Fix the Formula, Parsons,
  Describe→Excel, What's Wrong, plus a Pivot Lab step for the pivot lessons —
  then advances to the next lesson. New `LESSON_DRILLS` map ties each lesson to
  its drills by topic.
- **Free exploration preserved:** Lessons / Practice / Cards nav still works; the
  complete card also offers "Skip to next lesson" and "All lessons."
- **Simplified home:** dropped the 3-tile Learn/Practice/Cards grid; leads with
  the Resume card + a prominent Pivot Lab card; Skill Readiness stays.
- **Bare Basics toned down:** the full-width banner is now a quiet link; toggle
  still works.

### Notes
- Verified the full loop headlessly (lesson → its drills → next lesson; fill &
  Parsons checks work inside the flow; home renders clean), zero console errors.
  No saved-progress keys or drill data changed.
- Excel-only prototype — once approved, the pattern rolls to the other kits.
- GR-G thread 4 (deeper visual reskin to "match the newer kits") still open: the
  home restructure modernizes it, but a full layout reskin wants Mike's eye.

---

## [1.7.0] — 2026-06-01 — Per-lesson reset across every lesson kit

Adds a **"↺ Reset this lesson"** control to the individual lesson view in every
lesson-based kit, so a learner can clear just one lesson's completion (and reopen
its Quick Check) without wiping the whole kit. Complements the kit-wide reset
that already exists in every kit.

Mike: "i need a lesson and a global reset for each kit."

### Added
- **Per-lesson reset**, shown on the lesson header only once that lesson is done:
  - **SQL, Power BI** — clears the lesson id from `doneLessons`, reopens the lesson.
  - **Excel, Python** — clears the lesson id from `lessonsDone`, reopens its Quick Check.
  - **Tableau, Stats** — clears `done['lesson'+id]`, re-renders the lesson.
  - **Interview** — marks that lesson incomplete again (`lessonsComplete[i]`).

### Notes
- **No global-reset change needed** — every kit already had a reachable kit-wide
  reset (SQL/Power BI: ⚙️ Settings → Reset Progress; Excel/Python/Tableau/Stats/
  Interview: ⚙️ Settings → Reset this kit; Simulator/Final: nav ↺ Reset).
- **Simulator & Final intentionally excluded** from per-unit reset: the Simulator
  is a continuous narrative week and the Final is an atomic exam — both already
  have the correct whole-unit reset ("Reset" / "Retake exam").
- Verified all 7 lesson kits headlessly (button appears when done → clears the
  lesson → button disappears), zero console errors. No saved-progress keys,
  lesson/quiz data, or URLs changed.

---

## [1.6.0] — 2026-05-31 — Calm-analyst re-skin rolled out to all 9 module kits

Extends the v1.5.0 hub re-skin to every module page (excel, sql, python,
tableau, stats, powerbi, interview, simulator, final). The whole suite now
shares one look: the light calm-analyst theme, system fonts, blue accent
(`#2f6df0`). Mike: "lets do each kit to look the same as this now, i love it."

**Look-and-feel only.** No saved-progress keys, lesson/quiz/drill data, kit
URLs, or JS behavior changed. The kits already supported light mode, so this
is a recolor of the light palette + a default flip, not a rebuild.

### Changed (every kit)

- **Light default** with the calm-analyst palette (soft cool-gray bg, white
  cards, blue accent). The old teal `:root` became a restrained dark variant,
  so the per-kit theme toggle still works and still honors the cross-kit
  `apk-theme` flag.
- **System-font stack** everywhere — dropped the Google Fonts (`Hanken
  Grotesk` / `JetBrains Mono`) from the 6 kits that loaded them; now instant
  and offline-capable. Mono is Consolas/ui-monospace.
- **Top-bar logo chip** (▦) added to each kit's nav to echo the hub.
- All hard-coded teal (`#58aaa2`, `rgba(88,170,162,…)`, light `#116d69`) and
  dark-text-on-accent buttons recolored; contrast fixed to white-on-blue.

### Per-kit notes

- **Tableau / Stats** — recolored the teal chart/curve series (Viz Builder
  palette, Distribution Lab histogram + mean line) to the blue accent family.
  No chart/stats logic touched.
- **Power BI** — uses a class-based (`.light`) theme rather than the
  `data-theme` attribute; handled accordingly. Prereq banner amber preserved.
- **Final** — per-subject color block (`--c-excel`, `--c-sql`, …) left intact;
  added light-mode `--good/--warn/--bad` so semantics stay correct.
- **Amber Bare Basics** highlight (`#e0b84a`) preserved across all kits.

Verified: zero teal in any rendering path, zero Google Fonts, light default +
nav chip present in all 9, file integrity intact (no truncation, all JS
preserved).

---

## [1.5.0] — 2026-05-31 — Hub re-skin to the Nocito calm-analyst design system

Applies the shared **Nocito Web Design System**
(`spreadsheet-archaeology/DESIGN_SYSTEM.md`) to the hub page only
(`index.html`). The nine module apps keep their teal aesthetic for now —
this was a deliberate scope call (Mike: "hub page only, now") to avoid a
big-bang change across the complex interactive kits and to respect the
strict one-item-at-a-time workflow. Accent switched from teal to the
system's blue (`#2f6df0`) for cross-portfolio consistency with the
landing page (Mike: "switch to system blue").

This is look-and-feel only. No saved-progress keys, kit URLs, or JS
behavior changed — all progress adapters, the Continue card, Bare Basics
cross-kit mode, and the theme toggle work exactly as before.

### Changed

- **Light calm-analyst theme** is now the hub default: soft cool-gray
  background, white cards, system-font stack (drops the Google Fonts
  Hanken Grotesk + JetBrains Mono — instant, offline-capable),
  Consolas/ui-monospace for code + progress readouts.
- **Top orientation bar** — logo + brand ("Analyst Prep Kit" /
  "Break into data analytics") + a "Free · No login" phase chip + the
  theme toggle, styled as the system's sticky top bar.
- **Welcome card hero**, **Say It Out Loud** restyled as the system's
  voice/card, **Continue** + **Bare Basics** + **beta banner** restyled
  as accent-rail cards. Kit cards adopt the generic-card look with calm,
  semantic per-kit left rails (green/blue/warm/purple).
- **Theme toggle preserved.** The toggle still writes the cross-kit
  `apk-theme` flag; the hub now ships a restrained dark variant of the
  same design tokens (not the old teal), so dark mode still works and
  still carries into the kits. Default flipped dark → light to showcase
  the calm-analyst look.

### Note

The 9 module pages (excel / sql / python / tableau / stats / powerbi /
interview / simulator / final) are unchanged and still use the teal
theme. Re-skinning them is a separate, larger cycle — they're complex
interactive apps and the design system's own rule is "never assume the
same render fix works in every kit."

---

## [1.4.1] — 2026-05-28 — Pedagogy fixes (SQL HAVING, Power BI prerequisites, Python types/imports)

Closes GR-F-1, GR-F-2, and GR-F-3 from the May 28 10:46 PM ET pedagogy
audit. All three are content-only fixes that close knowledge-building
gaps where lessons/drills referenced concepts before they were
formally introduced.

### Fixed

**SQL (GR-F-1)** — Bug-hunt drill #4 ("HAVING used instead of WHERE")
forced users to engage with HAVING before Lesson 7 formally teaches
it. Replaced with a NULL-handling bug ("Using = with NULL") which
fits the WHERE territory that's already been covered. Also removed
the `HAVING` mention from drill #3's clause-order hint. Lesson 7's
intro updated to acknowledge "you've already used WHERE" so the
transition to HAVING feels like a build-on rather than a cold-start.

**Power BI (GR-F-2)** — Added a prominent amber prerequisite banner on
the Power BI home view: "Heads up — Power BI assumes some background.
The DAX unit (Lessons 5–8) borrows syntax from Excel formulas and
concepts from SQL filtering and aggregation. New to both? Work through
the Excel Kit or SQL Kit first." Banner links to both kits directly.
Lesson 5's intro updated with a soft prerequisite reminder.

**Python (GR-F-3)** — Lesson 1's intro previously listed the four types
by abbreviation only (int / float / str / bool). Quiz asked about
"string" — a word the user hadn't seen yet. Intro now bolds each type
and gives its full name in parens: int (whole number), float (decimal),
**str (string — text in quotes)**, bool (boolean — True or False).
Lesson 4 now explains what `import` is on its first appearance:
"Think of it like clicking 'Open' on a toolbox before you can use the
tools inside."

### Audit grades (May 28, 2026 — 10:46 PM ET)
- Excel A−, Tableau A, Stats A, Interview A
- Python B+ (now fixed)
- Power BI B (now fixed)
- SQL C+ (now fixed)

Patch release (1.4.1) — content edits only, no UX or render changes.

---

## [1.4.0] — 2026-05-28 — Bare Basics mode now visually unambiguous (amber)

Closes the oldest open High item (May 27, 4:52 PM ET): Bare Basics
highlight used the same teal accent as the rest of the site, so users
couldn't tell that the highlight had meaning — it just looked like
default styling.

### Changed
- **Highlight color swapped from teal to amber** (`#e0b84a`) across
  every part of the Bare Basics visual language. Teal is the site's
  default accent and was reading as "just design." Amber is clearly
  not the default — it signals **"this is intentional, mode is on."**
- **Pill restyled as a sticker, not a chip.** The `★ BARE BASICS`
  pill next to highlighted lessons now has a solid amber background,
  dark text, a subtle drop shadow, and a 4px (sticker-style) radius
  instead of the previous 20px (pill-style). Looks like a label
  someone stuck on the item, not a design accent.
- **Active banner under the kit nav** (the `🔖 BARE BASICS MODE` row)
  is now amber-tinted with an amber 2px bottom border. Same on the
  Exit Mode button — amber border, amber text.
- **Card highlight ring** (the glow around must-know lessons) is now
  amber with an amber-tinted box-shadow. Non-basics lessons keep the
  existing dim treatment.
- **Hub "● Bare Basics is ON" pill** also flipped to amber + sticker
  shape, matching what users see inside each kit.

### Touched files
All 7 tool kits (excel, sql, python, tableau, stats, powerbi,
interview) — same 4-rule CSS swap in each — plus the hub
(`index.html`).

### Why amber
Teal is the site's accent everywhere — buttons, links, headings,
icons. Using it for the basics highlight made the highlight invisible
as a special state. Amber is in the palette already (`--warn` in
several kits used a similar value), so it doesn't introduce a new
brand color, but it contrasts strongly enough that a user in Bare
Basics mode instantly sees what's marked and what's dimmed.

Minor version (1.4.0) — visible UX change, no breaking behavior.

---

## [1.3.0] — 2026-05-28 — "Say It Out Loud" everyday-words sentence rolls out to SQL, Python, Power BI, and the hub demo

Closes the Medium-bucket follow-up to v1.2.2. Mike hit the gap in the
wild (May 28, 12:08 AM ET) — opened the SQL kit, saw the line-by-line
breakdown was still missing the everyday-words leader sentence. Promoted
from Medium to High and shipped same-cycle.

### Added
- **SQL Kit** — every Read-Aloud block in all 12 lessons now leads with
  a conversational sentence above the chunk-by-chunk breakdown.
  Examples:
  - `SELECT name FROM customers WHERE status = 'active';` → *"Give me
    the names of customers whose status is 'active'."*
  - `SELECT a.id FROM customers_old a LEFT JOIN customers b ON a.id =
    b.id WHERE b.id IS NULL;` → *"Find the IDs from customers_old that
    don't exist in the customers table — useful for spotting rows
    that were dropped between versions."*
- **Python Kit** — every formula RAL block across all 12 lessons gets
  the same treatment (30+ formulas authored). Tone matches the
  conversational style established in v1.2.2's Excel pass.
- **Power BI Kit** — every Read-Aloud block in all 12 lessons gets the
  leader sentence (interface tour, Power Query, DAX measures, time
  intelligence, dashboard design, publishing).
- **Hub Say-It-Out-Loud demo card** — the SQL example on the home
  page now leads with *"Give me the names of customers whose status
  is 'active'."* before the chunk breakdown, matching what users will
  see inside every kit.

All four updates use the same `.ral-say` / `.method-say` CSS pattern
established in v1.2.2: italic body text, faint accent tint, left
accent border, 🗣️ prefix. Visually distinct from both the formula
above and the breakdown lines below.

### Render changes
- SQL render: injects `${l.ral.say}` between `ral-sql` and the chunk
  lines.
- Python render: injects `${r.say}` per RAL block, inside the same
  `forEach` that renders the formula and lines.
- Power BI render: injects `${l.ral.say}` between `ral-code` and the
  chunk lines.
- Hub demo: static `<div class="method-say">` between the `<code>`
  block and the method-line breakdown.

Minor version (1.3.0) — visible content addition across multiple kits.

---

## [1.2.3] — 2026-05-27 — Final Exam: cold entry lands on Home (GR-1)

Closes GR-1 from feedback batch #3 (May 27, 5:43 PM ET).

### Fixed
- Clicking the Final Exam kit card from the hub previously dropped
  the user wherever they had last navigated inside the Final Exam —
  often the Study Guide if they had ever followed a `#study` deep
  link. That made the "Take the Exam" CTA invisible on entry.
- Now: any cold entry to `/final/` (URL has no hash) always lands on
  Home with the two big CTAs. Saved `state.view` is still honored
  within a session for back-button behavior, but does not carry over
  across cold visits. URL deep links (`#study`, `#study-sql`, `#exam`,
  etc.) still work as before.

Single-line state-hydration change. Patch release.

---

## [1.2.2] — 2026-05-27 — Excel RAL everyday-words leading sentence

_Verified pass on all three checks at May 27, 2026 — 8:03 PM ET._

Closes the second half of the RAL feedback (May 27, 4:52 PM ET → 6:25 PM
ET refinement → 7:42 PM ET re-clarification). v1.2.1 fixed the line
order; this ships the everyday-words sentence that should have been
included in the same cycle.

### Added
- A `say` field on every formula RAL block in Excel — a conversational
  sentence that reads the formula's intent in Everyday words, using the
  actual cell refs from the formula. Examples:
  - `=SUM(B2:B10)` → "Give me the sum of everything in B2 to B10."
  - `=VLOOKUP(A2, products!A:D, 3, FALSE)` → "Find A2 in the products
    table and return the value from column 3 — exact match only."
  - `=IFERROR(D2/E2, 0)` → "Divide D2 by E2; if that errors (like
    dividing by zero), return 0 instead."
- Rendered as a new `.ral-say` block between the formula and the
  chunk-by-chunk breakdown. Italic body text on a faint accent tint,
  prefixed with 🗣️ to tie back to the Say-It-Out-Loud methodology
  card on the hub.

### Not touched (yet)
- SQL, Python, Power BI, and the hub's SIOL demo card: same pattern
  applies but content authoring is its own cycle. Tracked as the
  Medium-bucket follow-up item.
- Excel conceptual RAL blocks (PivotTable zones, build steps, slicer
  workflow, dirty-data checklist): not formulas, so no sentence added.

### Cycle history
v1.2.2's content was originally split off into a future Medium item.
Should have shipped with v1.2.1 — Mike flagged it both at 4:52 PM ET
("partial 2" with the leading-sentence request) and again at 7:42 PM
ET ("you did not put it in"). Process improvement: when a partial
test result references a known roadmap item, ask whether that item
is the current-cycle blocker before deferring it.

---

## [1.2.1] — 2026-05-27 — Excel "Say It Out Loud" lines in reading order

Closes the High-bucket RAL order item from feedback batch #2
(May 27, 2026 — 4:52 PM ET). Direct response to Mike's screenshot
showing the Excel L1 breakdown reading argument-first, function-last.

### Fixed
- Excel single-argument lessons (`=SUM`, `=AVERAGE`, `=COUNT`, `=TRIM`,
  `=PROPER`, `=LEN`, `=YEAR`, `=MONTH`) had their RAL `lines` arrays
  authored inside-out — argument explained first, function name last.
  Reordered each to match reading order: function name → arguments.
- Two lessons that didn't have a function-name line (`=LEFT`, `=TEXT`)
  now do, so the reading-order is consistent across the kit.

### Not touched
- SQL, Python, Power BI: data was already authored in reading order.
- Tableau, Stats: use a different render path (sections-based, not
  the RAL chunk breakdown).
- Excel multi-argument lessons (`=IF`, `=VLOOKUP`, `=XLOOKUP`,
  `=COUNTIF`, `=SUMIF`, `=COUNTIFS`, `=IFERROR`): already in
  param-order, no change.

### Cycle history note
First attempt at this fix (May 27, 7:00–7:35 PM ET) tried a
render-side reverse and was aborted before shipping when investigation
revealed the data was mixed across kits and within Excel. Re-spec'd
as Excel-only data edits; this is that ship.

---

## [1.2.0] — 2026-05-27 — Hub deduplicated: one entry point per kit

_Verified pass on all three checks at May 27, 2026 — 2:31 PM ET
(retroactively logged 7:42 PM ET during v1.2.1 testing)._

Closes GR-2 from feedback batch #2 (May 27, 2026 — 5:43 PM ET). Serves
the "simplicity beats completeness" sub-rule of the Vision Principles.

### Changed
- **Removed the duplicate "What's here" tool grid** that sat above the
  kit cards. Two clickable rows for the same kits was a cognitive-load
  problem and the bottom row (with progress bars from v1.1.0) was
  always going to be the right entry point.
- **Merged the deleted grid's "why it matters" copy into the kit cards
  as a small accent-colored subtitle line** below each kit name.
  Each card now carries both the sales pitch (why this kit matters)
  and the feature list (what's inside) without forcing the user to
  scan two sections.

### Why this shipped
Hub is now one column: kit name → why it matters → what's in it →
your progress. Single entry point per kit, all the information
preserved, less scrolling.

---

## [1.1.0] — 2026-05-27 — Hub progress + Continue card

Feedback batch #1 (May 27, 2026 — 4:05 PM ET) High-bucket items shipped.
Serves Vision Principles #1 (see your progress) and #2 (always know
what to do next).

### Added
- **Per-kit progress on every hub kit card.** Each card now shows
  "X of Y lessons" (or tasks / questions, depending on the kit) plus a
  thin teal progress bar that reads from the kit's existing localStorage
  state. Completed kits get a ✓ marker. Brand-new visitors see
  "Not started" placeholders so the layout doesn't shift. No new state
  storage — adapters read each kit's existing shape (epk, sqlkit-v1,
  ppk, tpk, spk, pbikt-v1, ipk, sim2, apk-final).
- **"Continue where you left off" hero card** at the top of the hub.
  Shows the kit name + which lesson/task you're on. Picks based on
  (1) the most recently clicked kit if it still has work to do,
  (2) otherwise the first incomplete kit with any progress,
  (3) hidden entirely if nothing has been started yet (no friction for
  first-time visitors). Click-stamps the chosen kit so the suggestion
  follows the user.

### Why this shipped
Returning users used to land on a hub that looked identical to a
first-time visitor's hub — no progress, no "what's next" cue. v1.1.0
makes those answers visible without an extra click, which was the
biggest cognitive-load gap in v1.0.

---

## [1.0.0] — 2026-05-27 — First stable release

Tentative stable: structure locked, content complete, no known blockers.
Entering test-and-iterate mode. See `ROADMAP.md` for in-flight items.

### What ships in 1.0.0

**Nine self-contained kits, sequenced in learning order:**
1. **Excel** — formulas, PivotTables, drag-and-drop Pivot Lab
2. **SQL** — live SQLite via sql.js, 12 lessons
3. **Python** — live Pyodide terminal, pandas focus
4. **Tableau** — drag-and-drop Viz Builder (Chart.js)
5. **Stats** — interactive Distribution Lab
6. **Power BI** — optional, DAX + Power Query, 12 lessons
7. **Interview** — STAR, Answer Builder, behavioral drills
8. **Associate Data Analyst Simulator** — 5-day, 10-task week-1 sim with
   live Claude API manager review (user-supplied API key)
9. **Final Exam Kit** — 28-question cross-subject test + bare-basics
   study guide, per-section score breakdown that points back to weak kits

**Cross-cutting features:**
- **Bare Basics mode** — global toggle on the hub. When ON, every kit
  highlights must-know lessons with a clearly labeled `★ Bare Basics`
  pill and dims the rest. Replaces the old Interview Sprint mode.
- **"Say It Out Loud" methodology** — every query, formula, and chart
  broken into plain-language chunks. Inclusive of non-native English
  speakers.
- **Consistent ecosystem nav** — every kit links to every other kit +
  the Simulator + Final Exam. `← All Kits` always top-left in every nav.
- **Theme toggle** — dark/light, persisted in localStorage across kits.
- **No install, no login, no telemetry.** Progress saved locally.

**Personal landing page** (michaelnocito.github.io) updated to feature
all 9 modules in learning order.

### Removed in 1.0.0
- **Interview Sprint mode** — confusing visual signal, replaced by Bare
  Basics with explicit `BARE BASICS MODE` labeling.
- **Games / Arcade prototype** — pulled from the repo until it has a
  defined role in the curriculum.

### Known orphans (cosmetic only, no user impact)
- Sprint-era CSS rules (`#sprint-bar`, `body.sprint-on`, `.sb-*`,
  `.st-*`) remain in each kit's stylesheet. They target DOM elements
  that no longer exist, so they render nothing. Slated for cleanup in
  a future patch when other CSS work is being done.

---

## Versioning shorthand for this project

Because this is a static-site solo project, I'm using:
- `v1.0.x` (1.0.1, 1.0.2, …) for bug-fix patches that come out of
  testing
- `v1.x.0` (1.1.0, 1.2.0, …) for new features or visible UX waves
- `v2.0.0` only if we re-architect the kits, change URL structure,
  or break saved progress
