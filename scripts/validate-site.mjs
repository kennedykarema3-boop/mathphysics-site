import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const failures = [];
const warnings = [];
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name === ".git" || entry.name === "node_modules") return [];
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}
const files = walk(root);
const relative = (file) => path.relative(root, file).split(path.sep).join("/");
const existsLocal = (fromFile, ref) => {
  let clean;
  try { clean = decodeURIComponent(ref.split(/[?#]/)[0]); } catch { clean = ref.split(/[?#]/)[0]; }
  if (!clean) return true;
  const target = clean.startsWith("/")
    ? path.resolve(root, "." + clean)
    : path.resolve(path.dirname(fromFile), clean);
  if (target !== root && !target.startsWith(root + path.sep)) return false;
  if (fs.existsSync(target) && fs.statSync(target).isFile()) return true;
  if ((clean.endsWith("/") || !path.extname(clean)) && fs.existsSync(path.join(target, "index.html"))) return true;
  return false;
};

for (const file of files.filter((f) => f.endsWith(".js"))) {
  const source = fs.readFileSync(file, "utf8");
  const check = spawnSync(process.execPath, ["--input-type=module", "--check"], {
    input: source, encoding: "utf8"
  });
  if (check.status !== 0) failures.push(relative(file) + " syntax: " + (check.stderr || check.stdout).trim());
}

for (const file of files.filter((f) => f.endsWith(".html"))) {
  const html = fs.readFileSync(file, "utf8");
  for (const match of html.matchAll(/\b(?:src|href)=["']([^"']+)["']/gi)) {
    const ref = match[1].trim();
    if (!ref || /^(https?:|mailto:|tel:|data:|javascript:|#|\/\/)/i.test(ref)) continue;
    if (!existsLocal(file, ref)) failures.push(relative(file) + " has missing local reference: " + ref);
  }
}
for (const file of files.filter((f) => f.endsWith(".css"))) {
  const css = fs.readFileSync(file, "utf8");
  for (const match of css.matchAll(/url\((?:["']?)([^)"']+)(?:["']?)\)/gi)) {
    const ref = match[1].trim();
    if (!ref || /^(https?:|data:|\/\/)/i.test(ref)) continue;
    if (!existsLocal(file, ref)) failures.push(relative(file) + " has missing CSS asset: " + ref);
  }
}

const manifestPath = path.join(root, "manifest.webmanifest");
try { JSON.parse(fs.readFileSync(manifestPath, "utf8")); }
catch (error) { failures.push("manifest.webmanifest is invalid JSON: " + error.message); }

const swPath = path.join(root, "sw.js");
const sw = fs.readFileSync(swPath, "utf8");
const shellBlock = sw.match(/const SHELL_FILES\s*=\s*\[([\s\S]*?)\];/);
if (!shellBlock) failures.push("sw.js does not define SHELL_FILES.");
else {
  const shellPaths = [...shellBlock[1].matchAll(/["']([^"']+)["']/g)].map((m) => m[1]);
  for (const item of shellPaths) {
    const target = item === "./" ? "index.html" : item.replace(/^\.\//, "");
    if (!fs.existsSync(path.join(root, target))) failures.push("Missing service-worker shell asset: " + item);
  }
  if (!shellPaths.includes("./js/kcse-2025-practice-papers.js")) failures.push("The KCSE 2025 practice pack is not in the offline shell.");
  if (!shellPaths.includes("./js/kcse-2024-practice-papers.js")) failures.push("The KCSE 2024 practice pack is not in the offline shell.");
  if (!shellPaths.includes("./js/kcse-new-question-papers.js")) failures.push("The 250-paper additional practice pack is not in the offline shell.");
  if (!shellPaths.includes("./js/exam-library-filters.js")) failures.push("The exam library filters are not in the offline shell.");
}

const context = vm.createContext({
  window: {},
  document: { querySelector: () => null },
  console
});
for (const file of ["js/structured-papers.js", "js/additional-exams.js", "js/kcse-2025-practice-papers.js", "js/kcse-2024-practice-papers.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
}
vm.runInContext(fs.readFileSync(path.join(root, "js/kcse-new-question-papers.js"), "utf8"), context, { filename: "js/kcse-new-question-papers.js" });

const papers = vm.runInContext("window.EXAM_PAPERS", context) || [];
const previousPapers = vm.runInContext("window.MPH_PREVIOUS_QUESTION_PAPERS", context) || [];
const newQuestionPapers = vm.runInContext("window.MPH_EXPANDED_QUESTION_PAPERS", context) || [];
if (previousPapers.length !== 50) failures.push("Expected 50 restored previous practice papers; found " + previousPapers.length + ".");
if (newQuestionPapers.length !== 200) failures.push("Expected 200 expanded practice papers; found " + newQuestionPapers.length + ".");
const allAdditionalPapers = previousPapers.concat(newQuestionPapers);
if (new Set(allAdditionalPapers.map(p => p.id)).size !== 250) failures.push("The 250 additional practice papers contain duplicate IDs.");
for (const [label, group, expected] of [
  ["previous Mathematics Paper 1", previousPapers.filter(p => p.subject === "Mathematics" && p.paperNumber === 1), 10],
  ["previous Mathematics Paper 2", previousPapers.filter(p => p.subject === "Mathematics" && p.paperNumber === 2), 10],
  ["previous Physics Paper 1", previousPapers.filter(p => p.subject === "Physics" && p.paperNumber === 1), 10],
  ["previous Physics Paper 2", previousPapers.filter(p => p.subject === "Physics" && p.paperNumber === 2), 10],
  ["previous Physics Paper 3", previousPapers.filter(p => p.subject === "Physics" && p.paperNumber === 3), 10]
]) if (group.length !== expected) failures.push("Expected " + expected + " " + label + " papers; found " + group.length + ".");
for (const subject of ["Mathematics", "Physics"]) {
  for (const paperNo of (subject === "Mathematics" ? [1,2] : [1,2])) {
    const set = newQuestionPapers.filter(p => p.subject === subject && p.paperNumber === paperNo);
    const expectedCount = subject === "Mathematics" ? 50 : (paperNo === 1 ? 34 : 33);
    if (set.length !== expectedCount) failures.push("Expected " + expectedCount + " new " + subject + " Paper " + paperNo + " papers; found " + set.length + ".");
    for (const p of set) {
      const a = p.questions.filter(q => q.section === (subject === "Mathematics" ? "I" : "A"));
      const b = p.questions.filter(q => q.section === (subject === "Mathematics" ? "II" : "B"));
      const ma = a.reduce((sum,q) => sum + q.marks, 0), mb = b.reduce((sum,q) => sum + q.marks, 0);
      if (subject === "Mathematics" && (a.length !== 16 || b.length !== 8 || ma !== 50 || mb !== 80 || p.choiceCount !== 5 || p.totalMarks !== 100 || p.duration !== 150)) failures.push(p.id + " has invalid Mathematics structure.");
      if (subject === "Physics" && (a.length !== 13 || b.length !== 5 || ma !== 25 || mb !== 55 || p.totalMarks !== 80 || p.duration !== 120)) failures.push(p.id + " has invalid Physics theory structure.");
      if (p.questions.some(q => !q.parts?.length || q.parts.reduce((sum,part) => sum + part.marks,0) !== q.marks || q.parts.some(part => !part.scheme?.length || !part.answer))) failures.push(p.id + " has incomplete questions or marking schemes.");
      if (subject === "Physics" && paperNo === 2 && !b.some(q => q.parts.some(part => part.diagram))) failures.push(p.id + " is missing Physics Paper 2 diagrams.");
    }
  }
}
const practicalSets = newQuestionPapers.filter(p => p.subject === "Physics" && p.paperNumber === 3);
if (practicalSets.length !== 33) failures.push("Expected 33 Physics Paper 3 practical papers; found " + practicalSets.length + ".");
for (const p of practicalSets) {
  if (p.duration !== 150 || p.totalMarks !== 40 || p.questions.length !== 2 || p.questions.some(q => q.marks !== 20 || !q.parts.some(part => Array.isArray(part.dataTable)))) failures.push(p.id + " has invalid practical structure or lacks observation tables.");
  if (p.questions.some(q => q.parts.some(part => !part.scheme?.length || !part.answer) || q.parts.reduce((sum,part) => sum + part.marks,0) !== 20)) failures.push(p.id + " has incomplete practical marking points.");
}
const existingPracticePapers = vm.runInContext("window.KCSE_2024_PRACTICE_PAPERS", context) || [];
const pdfContext = vm.createContext({window:{PDF_LIBRARY:[],KCSE_2024_PRACTICE_PAPERS:existingPracticePapers,MPH_PREVIOUS_QUESTION_PAPERS:previousPapers,MPH_EXPANDED_QUESTION_PAPERS:newQuestionPapers}});
vm.runInContext(fs.readFileSync(path.join(root,"js/pdf-library-practice.js"),"utf8"),pdfContext);
const pdfEntries = vm.runInContext("window.PDF_LIBRARY",pdfContext);
if (pdfEntries.filter(x => x.collection === "New Questions").length !== 50) failures.push("PDF Library does not receive all 50 restored New Questions entries.");
if (pdfEntries.filter(x => x.collection === "Expanded Question Bank").length !== 200) failures.push("PDF Library does not receive all 200 expanded entries.");
if (pdfEntries.length !== 283) failures.push("PDF Library should contain 283 papers in total; found " + pdfEntries.length + ".");
if (!papers.some((paper) => paper.subject === "Physics" && paper.paperNumber === 3)) failures.push("The existing Physics practical paper is missing from the examination library.");
const examPage = fs.readFileSync(path.join(root, "structured-papers.html"), "utf8");
if (!examPage.includes("exam-library-search") || !examPage.includes("js/exam-library-filters.js")) failures.push("The timed examination page is missing its search/filter controls.");
const examRenderer = fs.readFileSync(path.join(root, "js/structured-exam.js"), "utf8");
if (!examRenderer.includes("q.prompt")) failures.push("The structured examination renderer does not display question scenarios.");
const added = papers.filter((paper) => String(paper.id).startsWith("kcse25-"));
const new2024 = papers.filter((paper) => String(paper.id).startsWith("kcse24-"));
if (new2024.length !== 33) failures.push("Expected 33 new 2024-format papers; found " + new2024.length + ".");
for (const subject of ["Mathematics", "Physics"]) {
  const expected = subject === "Mathematics" ? 17 : 16;
  const subjectPapers = new2024.filter((p) => p.subject === subject);
  if (subjectPapers.length !== expected) failures.push(subject + " should have " + expected + " new 2024-format papers; found " + subjectPapers.length + ".");
  for (const p of subjectPapers) {
    const a = p.questions.filter((q) => q.section === (subject === "Mathematics" ? "I" : "A"));
    const b = p.questions.filter((q) => q.section === (subject === "Mathematics" ? "II" : "B"));
    const ma = a.reduce((sum, q) => sum + q.marks, 0), mb = b.reduce((sum, q) => sum + q.marks, 0);
    if (subject === "Mathematics" && (a.length !== 16 || b.length !== 8 || ma !== 50 || mb !== 80 || p.choiceCount !== 5 || p.totalMarks !== 100 || p.duration !== 150)) failures.push(p.id + " has invalid 2024 Mathematics format.");
    if (subject === "Physics" && (a.length !== 13 || b.length !== 5 || ma !== 25 || mb !== 55 || p.totalMarks !== 80 || p.duration !== 120)) failures.push(p.id + " has invalid 2024 Physics format.");
    if (p.questions.some(q => q.parts.reduce((sum, part) => sum + part.marks, 0) !== q.marks || q.parts.some(part => !part.scheme?.length || !part.answer))) failures.push(p.id + " has incomplete marking data.");
    if (subject === "Physics" && p.paperNumber === 2 && !p.questions.filter(q => q.section === "B").some(q => q.parts.some(part => part.diagram))) failures.push(p.id + " is missing Physics Paper 2 diagrams.");
  }
}
if (added.length !== 20) failures.push("Expected 20 KCSE 2025-reference papers; found " + added.length + ".");
for (const subject of ["Mathematics", "Physics"]) {
  for (const paperNo of [1, 2]) {
    const set = added.filter((p) => p.subject === subject && p.paperNumber === paperNo);
    if (set.length !== 5) failures.push(subject + " Paper " + paperNo + " should contain five new sets; found " + set.length + ".");
    for (const paper of set) {
      if (subject === "Mathematics") {
        const sectionI = paper.questions.filter((q) => q.section === "I");
        const sectionII = paper.questions.filter((q) => q.section === "II");
        const marksI = sectionI.reduce((sum, q) => sum + q.marks, 0);
        const marksII = sectionII.reduce((sum, q) => sum + q.marks, 0);
        if (sectionI.length !== 16 || sectionII.length !== 8 || marksI !== 50 || marksII !== 80 || paper.choiceCount !== 5 || paper.totalMarks !== 100) failures.push(paper.id + " has an invalid Mathematics structure or mark allocation.");
        if (sectionII.some((q) => q.parts.map((part) => part.label).join(",") !== "(a),(b),(c),(d)")) failures.push(paper.id + " has an incomplete Mathematics structured question.");
        if (sectionII.some((q) => !q.prompt)) failures.push(paper.id + " is missing a structured-question scenario.");
        if (paper.paperNumber === 2) {
          const quadraticPrompt = sectionII[1]?.prompt || "";
          const quadratic = quadraticPrompt.match(/x²−(\d+)x\+(\d+)/);
          if (!quadratic || !Number.isInteger(Math.sqrt(Number(quadratic[1]) ** 2 - 4 * Number(quadratic[2])))) failures.push(paper.id + " has a Mathematics quadratic that does not factorise cleanly.");
        }
      } else {
        const sectionA = paper.questions.filter((q) => q.section === "A");
        const sectionB = paper.questions.filter((q) => q.section === "B");
        const marksA = sectionA.reduce((sum, q) => sum + q.marks, 0);
        const marksB = sectionB.reduce((sum, q) => sum + q.marks, 0);
        if (sectionA.length !== 14 || sectionB.length !== 5 || marksA !== 25 || marksB !== 55 || paper.totalMarks !== 80) failures.push(paper.id + " has an invalid Physics structure or mark allocation.");
        if (sectionB.some((q) => q.parts.map((part) => part.label).join(",") !== "(a),(b),(c),(d)")) failures.push(paper.id + " has an incomplete Physics Section B question.");
        if (sectionB.some((q) => !q.prompt)) failures.push(paper.id + " is missing a Physics Section B question heading or scenario.");
        if (paperNo === 2 && sectionB.some((q) => !q.parts.some((part) => part.diagram))) failures.push(paper.id + " is missing a required Physics Paper 2 diagram.");
      }
      for (const q of paper.questions) {
        if (!q.parts.length || q.parts.some((part) => !Array.isArray(part.scheme) || !part.answer || !Number.isFinite(part.marks))) failures.push(paper.id + " Question " + q.number + " has incomplete marking data.");
        if (q.parts.reduce((sum, part) => sum + part.marks, 0) !== q.marks) failures.push(paper.id + " Question " + q.number + " part marks do not add up.");
      }
    }
  }
}
if (failures.length) {
  console.error("MathPhysics Hub validation failed:");
  failures.forEach((failure) => console.error(" - " + failure));
  process.exit(1);
}
console.log("MathPhysics Hub validation passed.");
console.log("Checked " + files.length + " repository files, local HTML/CSS references, JavaScript syntax, manifest, offline shell, " + added.length + " KCSE 2025-reference papers, " + new2024.length + " KCSE 2024-format papers and " + previousPapers.length + " restored and " + newQuestionPapers.length + " expanded PDF Library papers (283 total including the 33 existing papers).");
