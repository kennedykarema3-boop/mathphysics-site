/* PDF library data. Each entry is one section on pdf-library.html.

   TO ADD A SECTION
   1. Copy one whole entry (from "{" to "}") and paste it inside the list below.
   2. Give it a new unique id (lowercase, with hyphens, e.g. "physics-2024-p1").
   3. Change the fields:
      - title:       the heading shown on the page, e.g. "KCSE 2024 Physics Paper 1"
      - subject:     "Mathematics" or "Physics"
      - year:        optional number, e.g. 2024 (delete the line if not needed)
      - description: optional short note shown under the heading (delete the line if not needed)
      - pdf:         EITHER a file uploaded to the "pdfs" folder, e.g. "pdfs/physics-2024-p1.pdf",
                     OR a full https:// link (for example a shared Google Drive or Dropbox link)
      - answers:     optional list. One item per question: { label: "Q1", answer: "..." }.
                     Use \n inside the answer text for a new line.
   4. Keep a comma after every entry except the last one.
   5. Bump CACHE_NAME in sw.js so installed apps receive the update (see README.md).

   The example below is commented out, so nothing shows until you add a real entry.
*/
window.PDF_LIBRARY = [
  // {
  //   id: "physics-2024-p1",
  //   title: "KCSE 2024 Physics Paper 1",
  //   subject: "Physics",
  //   year: 2024,
  //   description: "Attempt the paper first, then check your working against the answers.",
  //   pdf: "pdfs/physics-2024-p1.pdf",
  //   answers: [
  //     { label: "Q1", answer: "Worked answer for question 1." },
  //     { label: "Q2", answer: "Worked answer for question 2." }
  //   ]
  // }
];
