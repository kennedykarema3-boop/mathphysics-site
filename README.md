# MathPhysics Hub — Maths & Physics learning website

Plain HTML, CSS and JavaScript. No server or database needed: open `index.html`
in a browser, or in VS Code right-click `index.html` → "Open with Live Server".

## Pages

| Page              | What it does                                                    |
|-------------------|-----------------------------------------------------------------|
| `index.html`      | Home: Mathematics and Physics buttons, Topic Library, progress and quick access |
| `mathematics.html` | Mathematics topics by grade and form, with that subject's papers at the top |
| `physics.html`    | Physics topics by grade and form, with that subject's papers and practicals at the top |
| `topic.html`      | Key formulas, notes, worked examples, previous/next topic       |
| `quiz.html`       | Shuffled quiz, instant marking, explanations, answer review     |
| `formulas.html`   | Every formula from every topic, printable                       |
| `simulation.html` | Interactive projectile-motion simulation                        |
| `progress.html`   | Scores, attempts and mastery for every topic                    |
| `about.html`      | Your story and contact details (edit this!)                     |
| `quiz.html?id=mixed` | Mixed Practice: 10 random questions from all topics          |
| `kcse.html` | KCSE-style Mathematics and Physics objective practice: 15 questions per subject |
| `past-papers.html` | Year-by-year timed past-paper quizzes for Mathematics and Physics, 2009–2026 |
| `past-quiz.html` | Runs one timed past-paper quiz in the app (opened from `past-papers.html`) |
| `exam-room.html` | Timed KCSE exam room with countdown, answer booklet, auto-submit and self-marking |
| `structured-papers.html` | Four timed structured papers with working space and self-marking schemes |
| `pdf-library.html` | PDF sections for Mathematics and Physics; each PDF has its own Answers section |
| `offline.html`    | Shown if a student opens a page offline that was never saved    |

## Install as an app (PWA)

The site is a **Progressive Web App**: students can install it on their phone
and it works **without internet** after the first visit.

- **Android (Chrome):** an orange **Install app** button appears (header on computers,
  inside the ☰ menu on phones, and a banner on the home page). Tap it → Install.
- **iPhone (Safari):** the same button shows steps: Share → Add to Home Screen.
- Files that make this work: `manifest.webmanifest` (app name, colours, icons),
  `sw.js` (pre-caches the app shell and saves visited pages for offline use), `icons/` (app icons).
- Installing only works on **https** (GitHub Pages and Netlify are fine) or localhost.

**Whenever you publish an update that changes the offline app shell, bump `CACHE_NAME` in `sw.js`.**
The current cache is `mathphysics-shell-v88`; for the next release, increment the
version suffix (for example, `mathphysics-shell-v88` → `mathphysics-shell-v89`).
Installed apps then receive a waiting update and show the
"New lessons and fixes are ready — Update" prompt. Keep the `SHELL_FILES` list
in `sw.js` aligned with every page and JavaScript file students must be able to
open on a first visit while offline. The list includes the KCSE practice, past-paper
quiz, structured-paper and exam-room pages and their data/runner scripts.

## Other features

- **Study streak & week chart** on the home page (opening a topic or finishing a quiz counts).
- **Continue where you left off** card.
- **Mixed Practice** with "topics to revise" based on wrong answers.
- **Share my score** button (phone share menu, or WhatsApp on computers).
- Dark mode follows the phone's setting until the student picks one.
- **Optional cloud sync (Supabase):** progress is always saved on the device. A learner who signs in on `account.html` (one-time email link, no password) also has it copied to the `learner_progress` table whenever they are online. The device and cloud copies are merged, so nothing is lost. The publishable key in `js/cloud-sync.js` is safe to publish; row-level security limits each learner to their own row and linked accounts. Each account can be used on up to three devices (the `learner_devices` table enforces this). Linked accounts share one progress record through the functions `request_link`, `confirm_pending_links`, `remove_link` and `save_group_progress` in `supabase/schema.sql`. Never put the service-role key in the site.
  - Supabase setup: run `supabase/schema.sql` in the project's SQL editor. Add the site's `account.html` address to the project's allowed redirect URLs under Authentication → URL Configuration, or sign-in links will not return to the site.

## How the files are connected

```
every page ──loads──> js/data.js      (all the content)
           ──loads──> js/progress.js  (saved scores)
exam-room.html ──loads──> js/past-papers-data.js + js/exam-room.js
past-papers.html ──loads──> js/past-paper-quizzes.js + js/past-papers.js
past-quiz.html ──loads──> js/past-paper-quizzes.js + js/structured-exam.js
structured-papers.html ──loads──> js/structured-papers.js + js/structured-exam.js
           ──loads──> js/layout.js    (shared header, menu, footer, dark mode)
           ──loads──> its own script  (home.js, topic.js, quiz.js, ...)
           ──uses───> css/style.css   (all the styling)
```

- **Menu:** edit `NAV_LINKS` at the top of `js/layout.js` once, and it changes on every page.
- **Content:** edit `js/data.js` and `js/extra-topics.js` and `js/new-topics.js` for lesson content; edit `js/past-papers-data.js` for year-labelled external archives; `js/exam-room.js` controls official-time timed sittings and `js/kcse-data.js` for the objective practice bank and `js/structured-papers.js` for timed structured papers. The home page, topic pages, quizzes,
  formula sheet and progress page all update automatically.
- **Colours:** edit `:root` (light) and `[data-theme="dark"]` at the top of `css/style.css`.

## Subject pages and grade labels

- `mathematics.html` and `physics.html` are the pages the **Mathematics** and **Physics** buttons on the home page open. Each starts with that subject's papers (past-paper archive, exam room, structured papers), then lists its topics with search.
- The Mathematics and Physics pages open on a grade chooser. Choosing a grade (Grade 9, Grade 10, Grade 11, Form 4, KCSE practice or Senior school) shows only that grade’s topics, and the page address changes to that grade (for example `#grade-10`), so Back and refresh keep the choice. Grades are set by `SECTIONS` at the top of `js/subject-page.js`: Form 1 → Grade 9, Form 2 → Grade 10, Form 3 → Grade 11, and Form 4 keeps its name. Searching looks across every grade and ignores the chooser; clearing the search returns to the grade that was chosen.
- The topic data still uses the level names (`Form 1` to `Form 4`, `KCSE extension`, and so on). To change a label, edit the `title` of its section in `SECTIONS`. To move topics to another section, change that section's `levels`.
- Extra subtopic notes for the Mathematics and Physics form topics (Grades 9 to 11 and Form 4) are in `js/maths-form-notes-1.js` to `js/maths-form-notes-4.js` and `js/physics-form-notes-1.js` to `js/physics-form-notes-4.js`. Each file adds notes to the topics it lists, and skips any note whose heading already exists, so it is safe to load more than once. Add the new files to `topic.html` and `SHELL_FILES` in `sw.js` if you create more.
- Form 4 diagrams and sketches: `js/maths-form4-diagrams-1.js`, `js/maths-form4-diagrams-2.js`, and `js/physics-form4-diagrams-1.js` to `js/physics-form4-diagrams-3.js`. Each file adds SVG diagrams to a topic’s `diagrams` list, with a title and a caption. `js/topic.js` shows them below the notes under “Diagrams and sketches”. Diagrams are merged by title, so loading a file twice does not duplicate them. Add any new diagram file to `topic.html` and to `SHELL_FILES` in `sw.js`.
- Mathematics Grade 9 notes: `js/maths-grade9-notes.js` adds notes to the eight Grade 9 (Form 1) topics so that each topic’s notes come to at least 1,000 words. A note is skipped if its heading already exists, so loading the file twice does not duplicate it.
- Mathematics Grade 10 notes: `js/maths-grade10-notes.js` adds notes to the 35 Grade 10 (Form 2) Mathematics topics so that each topic’s notes come to at least 1,000 words. It loads after the Grade 9 file in `topic.html` and is listed in `SHELL_FILES` in `sw.js`. A note is skipped if its heading already exists, so loading the file twice does not duplicate it.
- Mathematics Grade 11 notes: `js/maths-grade11-notes.js` adds notes to the 33 Grade 11 (Form 3) Mathematics topics so that each topic’s notes come to at least 1,000 words. It loads after the Grade 10 file in `topic.html` and is listed in `SHELL_FILES` in `sw.js`. A note is skipped if its heading already exists, so loading the file twice does not duplicate it.
- Physics Grade 9 notes: `js/physics-grade9-notes.js` adds notes to the seven Grade 9 (Form 1) Physics topics so that each topic’s notes come to at least 1,000 words. It loads after the Grade 11 Mathematics file in `topic.html` and is listed in `SHELL_FILES` in `sw.js`. A note is skipped if its heading already exists, so loading the file twice does not duplicate it.
- Physics Grade 10 notes: `js/physics-grade10-notes.js` adds notes to the 33 Grade 10 (Form 2) Physics topics so that each topic’s notes come to at least 1,000 words. It loads after the Physics Grade 9 file in `topic.html` and is listed in `SHELL_FILES` in `sw.js`. A note is skipped if its heading already exists, so loading the file twice does not duplicate it.
- Physics Grade 11 notes: `js/physics-grade11-notes.js` adds notes to the 30 Grade 11 (Form 3) Physics topics so that each topic’s notes come to at least 1,000 words. It loads after the Physics Grade 10 file in `topic.html` and is listed in `SHELL_FILES` in `sw.js`. A note is skipped if its heading already exists, so loading the file twice does not duplicate it.
- Mathematics Form 4 notes: `js/maths-form4-extra-notes.js` adds notes to the 22 Form 4 (Mathematics) topics so that each topic’s notes come to at least 1,000 words. It loads after the Mathematics Grade 11 file in `topic.html` and is listed in `SHELL_FILES` in `sw.js`. A note is skipped if its heading already exists, so loading the file twice does not duplicate it.

## How to add a new topic

1. Open `js/data.js` and copy a whole topic block, from `{` to `},`.
2. Paste it inside the `TOPICS` list, in the order you want it shown.
3. Give it a new unique `id` (lowercase with hyphens, e.g. `"newtons-laws"`).
4. Change the `title`, `formulas`, `notes`, `examples` and `quiz`.
   In each quiz question, `answer` is the position of the correct option counting
   from 0 (first = 0, second = 1, ...). Options are shuffled on screen automatically.
5. Set `level` to `"Form 1"` to `"Form 4"`, or to a KCSE or Senior School level name, so the topic appears in the right section on `mathematics.html` and `physics.html`.

## How to add a past-paper quiz

1. Open `js/past-paper-quizzes.js`.
2. Copy one whole paper block (from `{` to `}`), paste it above the closing `];`.
3. Change `id`, `year`, `subject`, `paper`, `duration` (minutes), `totalMarks`, `instructions` and `questions`.
   In each question, the part marks must add up to the question's marks, and the question marks must add up to `totalMarks`.
4. Bump `CACHE_NAME` in `sw.js`.

The paper appears on `past-papers.html` under its year and subject, with its timer and self-marking.

## How to add a PDF section with answers

1. Put the PDF in the `pdfs/` folder (create it if it does not exist yet). On GitHub, use
   **Add file → Upload files** and type `pdfs/` before the file name. Or, to link a PDF stored
   elsewhere, use its full `https://` link. Keep uploads small (well under 25 MB).
2. Open `js/pdf-library-data.js`, copy one whole entry (from `{` to `}`) and paste it inside the list.
3. Give it a new unique `id`, then set `title`, `subject` (`"Mathematics"` or `"Physics"`), `pdf`
   (for example `"pdfs/physics-2024-p1.pdf"`), and optionally `year` and `description`.
4. In `answers`, add one `{ label: "Q1", answer: "..." }` item per question. Use `\n` for a new line.
5. Bump `CACHE_NAME` in `sw.js` (increase the number by one).

The section appears on `pdf-library.html` with an **Open PDF** button and a collapsible **Answers** block.

## How to add a new page

1. Copy `about.html`, rename it (e.g. `pastpapers.html`) and set `<body data-page="pastpapers">`.
2. Add one line to `NAV_LINKS` in `js/layout.js`:
   `{ href: "pastpapers.html", label: "Past Papers", page: "pastpapers" },`

## Putting it online for free

- **Netlify:** drag and drop the folder at app.netlify.com/drop.
- **GitHub Pages:** enable Pages in repository Settings → Pages and set the build source to **GitHub Actions**. The deployment workflow validates the site before publishing.

## Ideas for the next version

- Expand the question bank and add more fully worked topic quizzes.
- KaTeX library for textbook-style formulas.
- User accounts and a database (Firebase or Supabase) so progress follows the student.
- M-Pesa payments for premium content.


### KCSE 2025-format practice papers

The structured examination page loads an additional pack of 20 original practice papers from `js/kcse-2025-practice-papers.js`: 10 Mathematics papers (five Paper 1 and five Paper 2) and 10 Physics papers (five Paper 1 and five Paper 2). Mathematics uses 16 compulsory Section I questions and eight Section II questions, with any five to be answered. Physics theory uses 14 compulsory Section A short-answer questions (25 marks) and five compulsory Section B structured questions (55 marks). The structured Physics questions include labelled SVG diagrams where the question requires a visual. These are original KCSE-style practice questions, not official KNEC papers or reproductions of the 2025 examination. The new script is included in the service-worker shell cache.


### Timed examination workflow updates

The structured examination workflow includes per-question navigation, live answer progress, session-based draft recovery, a deadline-based countdown that continues across reloads, self-assessed exam results recorded through the existing browser progress store, and print styling that isolates the marking scheme. The KCSE 2025-reference paper pack uses 25-mark Physics Section A allocations in both Physics papers and validated regular-polygon exterior angles in Mathematics. The service-worker shell cache name is set by `CACHE_NAME` in `sw.js`; increment it when changing cached shell assets.

The progress page and timed-exam history dashboard are also included in the offline shell cache, so students can review saved exam attempts when offline after the app shell has been installed/cached.


The timed examination library now provides search plus subject and paper-number filters for the full paper collection. The latest service-worker cache includes the corrected KCSE 2025-reference Physics diagrams, Mathematics Paper 2 quadratic questions, and the searchable exam-library script and styles.


### Launch readiness and automated checks

The GitHub Pages deployment workflow runs `node scripts/validate-site.mjs` before publishing. The validator checks JavaScript syntax, local HTML/CSS references, the web-app manifest, service-worker shell files, and the KCSE 2025-reference practice-paper structures, question parts, diagrams and mark totals. A failed check stops deployment rather than publishing a broken release. The service-worker shell cache is set by `CACHE_NAME` in `sw.js`; the full set of local pages, scripts, styles and app icons is included for first-use offline access. The 3D laboratory imports Three.js from a CDN, so its full 3D view still requires an internet connection; the non-3D fallback remains available where supported.

The site footer now links to the Privacy Notice and Terms of Use. Study progress, quiz results and exam drafts are browser-local; no account-based cloud synchronisation is currently provided. See `privacy.html` for details.


The timed examination library includes live search plus subject and paper-number filters, including the existing Physics Paper 3 practical entry. Filter controls are cached for offline use in the service-worker shell.


Structured KCSE-style question scenarios are now displayed above their parts in both the timed paper and marking review, so numerical values and context are not lost between generation and presentation. The deployment validator checks that every new Mathematics Section II and Physics Section B question includes this context.


### 2024-format Mathematics and Physics practice papers

The structured examination page additionally loads 33 original 2024 KCSE-reference practice papers from `js/kcse-2024-practice-papers.js`: 17 Mathematics papers and 16 Physics theory papers, split between Paper 1 and Paper 2. Mathematics uses 16 compulsory Section I questions (50 marks) and eight Section II questions (10 marks each), of which candidates answer any five (100 marks, 2½ hours). Physics theory uses 13 compulsory Section A questions (25 marks) and five compulsory structured Section B questions (55 marks), all answered (80 marks, 2 hours). Model marking points and answers are included; diagrams are provided for relevant geometry, optics, waves, circuits, magnetic fields and transformers. These are independently written KCSE-style practice papers, not official KNEC past papers or verified KNEC marking schemes. The pack is cached for offline use after it has been loaded once online.

### PDF Library — 283 practice papers

The PDF Library includes 33 existing 2024-format practice papers, the restored original 50-paper collection, and 200 additional expanded papers: 50 Mathematics Paper 1, 50 Mathematics Paper 2, 34 Physics Paper 1, 33 Physics Paper 2 and 33 Physics Paper 3 practical papers in the expanded collection. The restored 50-paper pack contains 10 papers in each of those five categories. This gives 137 Mathematics papers and 146 Physics papers, 283 in total. Every paper has separate question-paper and worked-solutions/marking-scheme print exports branded MathPhysics Hub. Physics practical papers contain two 20-mark investigations with procedures, observation tables and marking points. The export opens the browser print window; the student selects **Save as PDF**. All generated materials are original KCSE-style practice resources, not official KNEC examination papers or verified KNEC marking schemes. Automated deployment validation checks the collection counts, unique IDs, paper structures, marking data and PDF Library integration.
