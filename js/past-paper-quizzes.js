/* Timed KCSE-style past-paper quizzes, stored in the app itself.
   Students open them from past-papers.html. No PDFs or outside links are needed.

   HOW TO ADD A PAPER
   Copy one whole block between { and }, paste it above the closing ], then change:
   - id:        unique, lowercase, e.g. "math-2024-p1" or "phy-2024-p2"
   - year:      the year, e.g. 2024 (use null for practice samples that are not tied to a year)
   - subject:   "Mathematics" or "Physics"
   - paper:     "Paper 1", "Paper 2" or "Paper 3"
   - duration:  minutes allowed, e.g. 150 for Maths, 120 for Physics Papers 1 and 2
   - totalMarks: the marks for the whole paper
   - questions: each question has number, marks and parts.
     Each part has label, prompt, marks, scheme (marking points, one per line) and answer.

   Check the numbers: the part marks in a question must add up to the question's marks,
   and the question marks must add up to totalMarks. Each scheme point should carry its marks in brackets.

   These questions are original practice written in KCSE format. They are not official KNEC papers. */
const PAST_PAPER_QUIZZES = [
{
 id:"sample-math-p1",year:null,subject:"Mathematics",paper:"Paper 1",duration:30,totalMarks:20,
 instructions:["SAMPLE PAPER: replace with real questions before publishing.","Answer ALL questions.","Show all working clearly."],
 questions:[
 {number:1,marks:10,parts:[
  {label:"(a)",prompt:"Simplify 3/4 + 5/6, giving your answer as a fraction in its lowest terms.",marks:6,scheme:["Common denominator is 12 (2).","9/12 + 10/12 (2).","= 19/12 (2)."],answer:"19/12."},
  {label:"(b)",prompt:"Solve the equation 2x − 5 = 11.",marks:4,scheme:["2x = 16 (2).","x = 8 (2)."],answer:"x = 8."}
 ]},
 {number:2,marks:10,parts:[
  {label:"(a)",prompt:"Find the area of a circle of radius 7 cm. Use π = 22/7.",marks:5,scheme:["Area = πr² (2).","22/7 × 7² (2).","= 154 cm² (1)."],answer:"154 cm²."},
  {label:"(b)",prompt:"Calculate 25% of KSh 480.",marks:5,scheme:["25/100 × 480 (3).","= KSh 120 (2)."],answer:"KSh 120."}
 ]}
]}
];
