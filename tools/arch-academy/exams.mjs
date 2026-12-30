// Level 1 exam sections (cp106). Own file. Read by tools/build-arch-academy.mjs for Level 1 only.
// Exam facts were read from the published exam guide and body pages on 2026-12-17; they change, so every section says to check the body's current rules.
// Public copy: no competitor or vendor names, no claims of approval or endorsement, no real exam questions, no learner counts or outcome claims.
import { bankStats } from './data.mjs';

const B = '/training/architecture-academy/';
const COURSE = '/training/software-architecture-foundations/';

export async function examSections({ sect, esc, table, lessons }) {
  const S = await bankStats();
  const byChapter = {};
  for (const l of lessons) for (const c of String(l.chapters).split(',').map((x) => x.trim()).filter((x) => /^\d/.test(x))) (byChapter[c] = byChapter[c] || []).push(l.n);
  const CH = [['1', 'Basic concepts of software architecture'], ['2', 'Requirements and constraints'], ['3', 'Design and development'], ['4', 'Specification and communication'], ['5', 'Use and risks of artificial intelligence'], ['6', 'Examples']];
  const range = (a) => (a && a.length ? a.map((n) => 'Lesson ' + n).join(', ') : 'Cross-cutting');
  const chapterRows = CH.map(([c, t]) => [`${c}. ${t}`, range(byChapter[c])]);

  const intro = sect('exams', 'Exams this level prepares you for', 'What Level 1 is built for, what it is not, and how to use it well. Exam rules change, so always check the body that runs the exam.',
    `<p>Level 1 prepares you for the <strong>foundation level of the iSAQB software architecture curriculum</strong>. Lessons 1 to 12 and 14 follow its six chapters and its learning goals, and lesson 14 is about the exam itself: how the questions are built, how to read them and how to manage the time. Lesson 13 covers the use and risks of AI and is Intellica extension content. Lessons 15 to 28 are software engineering in practice and go beyond that syllabus on purpose.</p>
<p>The people who define that curriculum do not set the exam themselves. They publish the syllabus and work with independent certification bodies that run the exam, so you book the exam with one of those bodies. This course does not sell the exam, does not run it and has no tie to the bodies that do. It is a way to learn the material and to find out, before you pay for the exam, how ready you are.</p>`);

  const how = sect('exam-how', 'How the foundation exam works', 'From the published examination guide. That guide is dated, so check the current rules with the certification body you choose.',
    table(['Topic', 'What the published guide says'], [
      ['Format', 'A written multiple-choice exam of roughly 40 questions, the exact number depending on the question sheet.'],
      ['Time', '75 minutes, with 15 extra minutes for candidates who sit it in a language that is not their first.'],
      ['Question types', 'Single choice (one answer is right), pick several (more than one answer is right) and choose a category (sort each statement into a group).'],
      ['Points', 'Questions carry one or two points each, and a wrong pick can cost points on the questions that ask for several.'],
      ['Pass mark', 'At least 60 per cent of the points that can be earned.'],
      ['Syllabus', 'The curriculum version in force on the day. The 2025 version is current at the time of writing, and a newer one is published to take effect on 1 April 2027.'],
    ]) + `<div class="ac-note"><p>Ask the certification body three things before you book: which curriculum version the exam follows on your date, how many questions and how much time, and whether the paper is in your language.</p></div>`);

  const map = sect('exam-map', 'Where each exam topic is taught', 'Each chapter of the syllabus and the lessons that cover it.',
    table(['Syllabus chapter', 'Where you learn it'], chapterRows) + `<p>The full list of learning goals, with the lesson and the slide for each, is on the <a href="${B}cpsa/">curriculum mapping page</a>.</p>`);

  const kit = sect('exam-kit', 'What you practise with', 'Every tool below is original to this course. None of it reproduces real exam questions.',
    `<ul class="ac-list">
<li><strong>Five questions after every lesson</strong>, each with a reason for every option, so a wrong answer teaches you why.</li>
<li><strong>A question bank of ${S.bank} items</strong> to drill by chapter, in the three question types the exam uses.</li>
<li><strong>${S.mocks} timed mock papers of 40 questions</strong> at the pace of the real thing, with a score by chapter when you finish.</li>
<li><strong>A readiness report</strong> that shows which chapters are strong, which need another pass and which lessons to reread.</li>
<li><strong>Lesson 14, exam technique</strong>: reading a question for what it really asks, removing options, using the clock and handling questions you cannot answer.</li>
<li><strong>The exam practice area</strong> for the longer written tasks used in the advanced levels. See <a href="${B}exam-practice/">exam practice</a>.</li>
</ul>`);

  const plan = sect('exam-plan', 'A study plan that works', 'A pattern, not a promise. Adjust it to the time you have.',
    table(['Step', 'What to do', 'Why'], [
      ['1. Learn', 'Work lessons 1 to 12 in order, doing the lab step and the do-it-now task for each.', 'Writing your own answers builds understanding that recognition alone does not.'],
      ['2. Drill', 'After each lesson, answer its five questions and read every explanation, including those for options you got right.', 'The reasons are where the learning is.'],
      ['3. Check the gaps', 'Take one mock paper cold and read the score by chapter.', 'It shows where your time is best spent.'],
      ['4. Repair', 'Go back to the lessons for your weakest chapter, then drill that chapter in the bank.', 'Short, targeted work beats rereading everything.'],
      ['5. Rehearse', 'Take a second and third mock under exam conditions: one sitting, the clock running, no notes.', 'Pace is a skill, and it needs practice.'],
      ['6. Rest', 'Stop new material two days before. Read lesson 14 and your own notes only.', 'A rested head reads questions more carefully.'],
    ]));

  const beyond = sect('exam-beyond', 'Beyond the syllabus: lessons 15 to 30', 'Software engineering in practice. These lessons are not on the foundation syllabus and are not needed to pass it.',
    `<p>The foundation exam asks about architecture. A team that works with AI agents also needs the rest of software engineering, and the later lessons teach it: lifecycle and process, requirements you can test, testing and verification, secure software basics, version control and change records, maintenance and debt, working with AI agents, code review, delivery pipelines and safe releases, estimation and planning, observability and incidents, interfaces and data that last, professional practice, construction basics, a computing foundations self-check, and a capstone that plans a staged build from a signed-off design.</p>
<p>Several of these topics appear in the published syllabuses of other professional bodies, for example for software testing and for requirements engineering. Those bodies have their own syllabuses, their own exams and their own rules. These lessons give you a grounding in the same subjects and the same habits of mind, and they do <strong>not</strong> prepare you for those exams. If you plan to sit one, use the body’s own syllabus and sample material as your main study source and treat our lessons as background.</p>
<p>The same note applies to the foundation exam itself. This course teaches the topics the syllabus names, in our own words and our own examples. Use the published curriculum as the authority on what can be asked.</p>`);

  const faq = sect('exam-faq', 'Questions about the exam', '',
    `<div class="sc-faq">
<details><summary>Do I have to take an exam to benefit from Level 1?</summary><p>No. The exam is optional. Level 1 gives you a working knowledge of software engineering and architecture, and the evidence you produce in the labs stands on its own as a record of what you can do.</p></details>
<details><summary>Does finishing Level 1 qualify me for the certificate?</summary><p>No. Finishing the course gives you this academy’s own record of completion, and nothing else. A professional certificate comes only from the body that sets and marks the exam.</p></details>
<details><summary>Are the practice questions the same as the real ones?</summary><p>No. Every question here was written for this course from the published syllabus. They are built to be the same shape and difficulty of thinking, and they are not copies. Be wary of any material that claims to hold the real questions.</p></details>
<details><summary>How do I know I am ready?</summary><p>Take mock papers under exam conditions and watch the chapter scores, not just the total. When every chapter is steady across two papers taken on different days, you are likely ready to book. A single good score is not enough.</p></details>
<details><summary>What if the exam changes?</summary><p>Syllabuses are revised. When the body publishes a new version, the mapping page shows which lessons need to change, and the lessons are updated against the new text. Always read the version the exam on your date follows.</p></details>
<details><summary>Where do I sit the exam?</summary><p>With an independent certification body, online or in a room, depending on the body. Look at the body’s own page for dates, prices, languages and what to bring.</p></details>
</div>`);

  return intro + how + map + kit + plan + beyond + faq;
}
