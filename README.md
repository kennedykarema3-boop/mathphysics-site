# MathPhysics Hub — Maths & Physics learning website

Plain HTML, CSS and JavaScript. No server or database is needed to run the site: open `index.html`
in a browser, or in VS Code right-click `index.html` → "Open with Live Server".
Optional cloud sync uses Supabase (see "Other features"); the rest of the site works without it.

## Pages

| Page | What it does |
|------|--------------|
| `index.html` | Home: Mathematics and Physics buttons, Topic Library, progress and quick access |
| `mathematics.html` | Mathematics topics by grade and form, with that subject's papers at the top |
| `physics.html` | Physics topics by grade and form, with that subject's papers and practicals at the top |
| `topic.html` | Key formulas, notes, worked examples, diagrams, previous/next topic |
| `quiz.html` | Shuffled quiz, instant marking, explanations, answer review |
| `quiz.html?id=mixed` | Mixed Practice: 10 random questions from all topics |
| `formulas.html` | Every formula from every topic, printable |
| `simulation.html` | Interactive projectile-motion simulation |
| `sim-lab.html` | Interactive 3D physics practical lab. The 3D view loads Three.js from a CDN, so it needs an internet connection; a non-3D fallback is used where 3D is not supported |
| `progress.html` | Scores, attempts and mastery for every topic |
| `account.html` | Account and sync: optional sign-in by one-time email link, so progress can follow the learner across devices |
| `kcse.html` | KCSE-style Mathematics and Physics objective practice: 15 questions per subject |
| `past-papers.html` | Year-by-year timed past-paper quizzes for Mathematics and Physics, 2009–2026 |
| `past-quiz.html` | Runs one timed past-paper quiz (opened from `past-papers.html`) |
| `exam-room.html` | Timed KCSE exam room with countdown, answer booklet, auto-submit and self-marking |
| `structured-papers.html` | Four timed structured papers with working space and self-marking schemes |
| `question-bank-exam.html` | Timed exam built from the question bank |
| `pdf-library.html` | PDF sections for Mathematics and Physics; each PDF has its own Answers section |
| `about.html` | Your story and contact details (edit this!) |
| `privacy.html`, `terms.html` | Privacy Notice and Terms of Use, linked from the footer |
| `offline.html` | Shown if a student opens a page offline that was never saved |
| `404.html` | Shown for an address that does not exist |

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
The current cache is `mathphysics-shell-v89`; for the next release, increment the
version suffix (for example, `mathphysics-shell-v89` → `mathphysics-shell-v90`).
Installed apps then receive a waiting update and show the
"New lessons and fixes are ready — Update" prompt. Keep the `SHELL_FILES` list
in `sw.js` aligned with every page and JavaScript file students must be able to
open on a first visit while offline. The list includes the KCSE practice, past-paper
quiz, structured-paper and exam-room pages and their data and runner scripts, and the
progress page and timed-exam history dashboard, so saved exam attempts can be reviewed offline.

## Other features

- **Study streak and week chart** on the home page (opening a topic or finishing a quiz counts).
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
topic.html ──loads──> the notes and diagram files listed in topic.html (see "Notes and diagrams")
exam-room.html ──loads──> js/past-papers-data.js + js/exam-room.js
past-papers.html ──loads──> js/past-paper-quizzes.js + js/past-papers.js
past-quiz.html ──loads──> js/past-paper-quizzes.js + js/structured-exam.js
structured-papers.html ──loads──> js/structured-papers.js + js/structured-exam.js
           ──loads──> js/layout.js    (shared header, menu, footer, dark mode)
           ──loads──> its own script  (home.js, topic.js, quiz.js, ...)
           ──uses───> css/style.css   (all the styling)
```

- **Menu:** edit `NAV_LINKS` at the top of `js/layout.js` once, and it changes on every page.
- **Content:** edit `js/data.js`, `js/extra-topics.js` and `js/new-topics.js` for lesson content; edit `js/past-papers-data.js` for year-labelled external archives; `js/exam-room.js` controls official-time timed sittings, `js/kcse-data.js` holds the objective practice bank, and `js/structured-papers.js` holds the timed structured papers. The home page, topic pages, quizzes, formula sheet and progress page all update automatically.
- **Colours:** edit `:root` (light) and `[data-theme="dark"]` at the top of `css/style.css`.

## Subject pages and grade labels

- `mathematics.html` and `physics.html` are the pages the **Mathematics** and **Physics** buttons on the home page open. Each starts with that subject's papers (past-paper archive, exam room, structured papers), then lists its topics with search.
- The Mathematics and Physics pages open on a grade chooser. Choosing a grade (Grade 9, Grade 10, Grade 11, Form 4, KCSE practice or Senior school) shows only that grade's topics, and the page address changes to that grade (for example `#grade-10`), so Back and refresh keep the choice. Grades are set by `SECTIONS` at the top of `js/subject-page.js`: Form 1 → Grade 9, Form 2 → Grade 10, Form 3 → Grade 11, and Form 4 keeps its name. Searching looks across every grade and ignores the chooser; clearing the search returns to the grade that was chosen.
- The topic data still uses the level names (`Form 1` to `Form 4`, `KCSE extension`, and so on). To change a label, edit the `title` of its section in `SECTIONS`. To move topics to another section, change that section's `levels`.

## Notes and diagrams

The goal is that every Mathematics and Physics topic has notes of at least 1,000 words. Topic notes
come from `js/data.js` and from the extra notes files below. Each extra file adds notes to the
topics it lists and skips any note whose heading already exists in that topic, so loading a file
twice does not duplicate anything.

Rules for writing notes:

- Note bodies are rendered as HTML. Write `<` and `>` as `&lt;` and `&gt;`, and avoid a bare `&`.
- Do not use straight double quotes inside a note body, and avoid backslashes.
- Headings must be unique within each topic. Unicode maths symbols (×, ÷, √, ², ≤, ≥, π, θ and so on) are fine.

Extra notes files:

- Mathematics Grade 9 notes: `js/maths-grade9-notes.js` adds notes to the eight Grade 9 (Form 1) topics.
- Mathematics Grade 10 notes: `js/maths-grade10-notes.js` adds notes to the 35 Grade 10 (Form 2) Mathematics topics. It loads after the Grade 9 file in `topic.html`.
- Mathematics Grade 11 notes: `js/maths-grade11-notes.js` adds notes to the 33 Grade 11 (Form 3) Mathematics topics. It loads after the Grade 10 file.
- Mathematics Form 4 notes: `js/maths-form4-extra-notes.js` adds notes to the 22 Form 4 Mathematics topics. It loads after the Grade 11 file.
- Physics Grade 9 notes: `js/physics-grade9-notes.js` adds notes to the seven Grade 9 (Form 1) Physics topics.
- Physics Grade 10 notes: `js/physics-grade10-notes.js` adds notes to the 33 Grade 10 (Form 2) Physics topics. It loads after the Physics Grade 9 file.
- Physics Grade 11 notes: `js/physics-grade11-notes.js` adds notes to the 30 Grade 11 (Form 3) Physics topics. It loads after the Physics Grade 10 file.
- Physics Form 4 notes: `js/physics-form4-extra-notes.js`, `js/physics-form4-extra-notes-2.js` and `js/physics-form4-extra-notes-3.js` add notes to the 29 Form 4 Physics topics. They load after the Physics Grade 11 file, in that order.
- Physics Form 4 revision notes: `js/physics-form4-revision-notes.js`, `js/physics-form4-revision-notes-2.js` and `js/physics-form4-revision-notes-3.js` add common-mistake notes, exam-style questions with model answers, revision checklists and extended worked examples to the same topics. Every Physics Form 4 topic now has at least 1,000 words of notes.
- Older subtopic notes for the form topics: `js/maths-form-notes-1.js` to `js/maths-form-notes-4.js` and `js/physics-form-notes-1.js` to `js/physics-form-notes-4.js`.
- Senior secondary extension Mathematics notes: `js/senior-extension-maths-notes-1.js` to `js/senior-extension-maths-notes-4.js` add notes to the 24 extension Mathematics topics (`extension-m-1` to `extension-m-24`). Each topic has at least 1,000 words of notes.
- Senior secondary extension Physics notes: `js/senior-extension-physics-notes-1.js` to `js/senior-extension-physics-notes-6.js` add notes to the 23 extension Physics topics (`extension-p-1` to `extension-p-23`). Each topic has at least 1,000 words of notes. They load after the Physics Form 4 files, in numbered order.
- Senior School Mathematics notes: `js/senior-school-maths-notes-1.js` to `js/senior-school-maths-notes-4.js` add notes to the 15 Senior School (Grades 10–12) Mathematics topics. They load after the extension files, in numbered order.
- Senior School Physics notes: `js/senior-school-physics-notes-1.js` to `js/senior-school-physics-notes-4.js` add notes to the 15 Senior School (Grades 10–12) Physics topics. They load after the Senior School Mathematics files, in numbered order.
- KCSE extension Mathematics notes: `js/kcse-extension-maths-notes-1.js` to `js/kcse-extension-maths-notes-11.js` add notes to the 54 KCSE extension Mathematics topics. They load after the Senior School Physics files, in numbered order.
- KCSE extension Physics notes: `js/kcse-extension-physics-notes-1.js` to `js/kcse-extension-physics-notes-16.js` add notes to the 79 KCSE extension Physics topics. They load after the Mathematics files, in numbered order. Each topic has at least 1,000 words of notes.
- KCSE additional practice notes: `js/kcse-additional-maths-notes-1.js`, `js/kcse-additional-maths-notes-2.js`, `js/kcse-additional-physics-notes-1.js` and `js/kcse-additional-physics-notes-2.js` add notes to the 18 KCSE additional practice topics from `js/question-expansion-pack-2.js`. They load after the KCSE extension files. The 96 KCSE supplementary topics in `js/topic-expansion-120.js` are tagged with the level `KCSE supplementary`, so they appear in the KCSE practice section. Their notes come from the grade files.

Form 4 diagrams and sketches: `js/maths-form4-diagrams-1.js`, `js/maths-form4-diagrams-2.js`, and `js/physics-form4-diagrams-1.js` to `js/physics-form4-diagrams-3.js`. Each file adds SVG diagrams to a topic's `diagrams` list, with a title and a caption. `js/topic.js` shows them below the notes under "Diagrams and sketches". Diagrams are merged by title, so loading a file twice does not duplicate them.

To add a new notes or diagram file:

1. Copy an existing file, such as `js/maths-form4-extra-notes.js`, and replace its topic entries.
2. Add a `<script defer src="...">` line to `topic.html`, after the file it should follow and before `js/topic.js`.
3. Add the file to `SHELL_FILES` in `sw.js`.
4. Bump `CACHE_NAME` in `sw.js`.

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

## Practice papers and timed exams

- **KCSE 2025-format practice papers:** the structured examination page loads 20 original practice papers from `js/kcse-2025-practice-papers.js`: 10 Mathematics papers (five Paper 1 and five Paper 2) and 10 Physics papers (five Paper 1 and five Paper 2). Mathematics uses 16 compulsory Section I questions and eight Section II questions, with any five to be answered. Physics theory uses 14 compulsory Section A short-answer questions (25 marks) and five compulsory Section B structured questions (55 marks). The structured Physics questions include labelled SVG diagrams where the question requires a visual. These are original KCSE-style practice questions, not official KNEC papers or reproductions of the 2025 examination.
- **2024-format practice papers:** the structured examination page also loads 33 original 2024 KCSE-reference practice papers from `js/kcse-2024-practice-papers.js`: 17 Mathematics papers and 16 Physics theory papers, split between Paper 1 and Paper 2. Mathematics uses 16 compulsory Section I questions (50 marks) and eight Section II questions (10 marks each), of which candidates answer any five (100 marks, 2½ hours). Physics theory uses 13 compulsory Section A questions (25 marks) and five compulsory structured Section B questions (55 marks), all answered (80 marks, 2 hours). Model marking points and answers are included; diagrams are provided for relevant geometry, optics, waves, circuits, magnetic fields and transformers. These are independently written KCSE-style practice papers, not official KNEC past papers or verified KNEC marking schemes. The pack is cached for offline use after it has been loaded once online.
- **Timed exam workflow:** the structured examination workflow includes per-question navigation, live answer progress, session-based draft recovery, a deadline-based countdown that continues across reloads, self-assessed exam results recorded through the existing browser progress store, and print styling that isolates the marking scheme.
- **Exam library:** the timed examination library provides live search plus subject and paper-number filters for the full paper collection. The filter controls are cached for offline use.
- **Structured question scenarios:** the KCSE-style scenarios are shown above their parts in both the timed paper and the marking review, so numerical values and context are not lost.

## PDF Library — 283 practice papers

The PDF Library includes 33 existing 2024-format practice papers, the restored original 50-paper collection, and 200 additional expanded papers: 50 Mathematics Paper 1, 50 Mathematics Paper 2, 34 Physics Paper 1, 33 Physics Paper 2 and 33 Physics Paper 3 practical papers in the expanded collection. The restored 50-paper pack contains 10 papers in each of those five categories. This gives 137 Mathematics papers and 146 Physics papers, 283 in total. Every paper has separate question-paper and worked-solutions/marking-scheme print exports branded MathPhysics Hub. Physics practical papers contain two 20-mark investigations with procedures, observation tables and marking points. The export opens the browser print window; the student selects **Save as PDF**. All generated materials are original KCSE-style practice resources, not official KNEC examination papers or verified KNEC marking schemes.

## Launch readiness and automated checks

The GitHub Pages deployment workflow runs `node scripts/validate-site.mjs` before publishing. A failed check stops deployment rather than publishing a broken release. The validator checks:

- JavaScript syntax and local HTML/CSS references;
- the web-app manifest and the service-worker shell files;
- the KCSE 2025-reference practice-paper structures, question parts, diagrams and mark totals. The pack uses 25-mark Physics Section A allocations and validated regular-polygon exterior angles in Mathematics;
- the PDF Library collection counts, unique IDs, paper structures, marking data and integration;
- that every new Mathematics Section II and Physics Section B question includes its scenario context.

The full set of local pages, scripts, styles and app icons is included in the offline shell cache, so the site works offline after first use. The 3D laboratory (`sim-lab.html`) still needs an internet connection for its 3D view.

Study progress, quiz results and exam drafts are saved in the browser on the device. A learner who signs in on `account.html` also has a cloud copy, as described under "Other features". See `privacy.html` for details.

## Ideas for the next version

- Expand the question bank and add more fully worked topic quizzes.
- KaTeX library for textbook-style formulas.
- Account features beyond the current progress sync.
- M-Pesa payments for premium content.
