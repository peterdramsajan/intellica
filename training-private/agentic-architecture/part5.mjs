// Level 4, lessons 17-24: building with agents (delegation, briefs, bounds, review evidence, change control, coordination, what stays human) and repair when the agent is wrong.
// Appended after lesson 16 so lessons 1 to 16 keep their numbers. Original text. Methods are described as this course's working practice or as long-established
// engineering practice; no study results are claimed. Sources are background reading, not a claim that a source proves a method.
export default [
{
  n: 17, title: 'The Delegation Loop: Plan, Run, Review, Correct, Update',
  lead: 'Working with a coding agent is a loop, not a single instruction. You will run the five steps, correct the cause of a fault and not only the fault, and keep the instructions true.',
  slides: [
    ['Five steps, repeated', 'Name the five steps of the delegation loop.',
      'Plan, run, review, correct, update: each pass should leave the next pass easier.',
      'A coding agent given a big request and left alone tends to return a big result that is hard to judge. Short passes work better: agree a plan, run one small piece, review it against the checks, correct what is wrong, and update the written instructions so the same fault is less likely next time. The loop is this course\u2019s working practice, not a standard.',
      'Write the five steps on one line for the next piece of work you will delegate.',
      'Which of the five steps is most often skipped in your own work, and why?'],
    ['Plan before you run', 'Ask for a plan and approve it first.',
      'A plan costs little to read and catches a wrong direction before any code exists.',
      'Ask the agent for a short plan: the files it expects to change, the order, and how it will know it is done. Read it against your brief and your rules. Reject plans that touch files you did not expect or skip a check. Many tools have a planning mode; the habit matters more than the feature.',
      'Write three things you will look for in every plan before you approve it.',
      'What in a plan should make you stop and ask a question?'],
    ['Correct the cause', 'Fix the fault, then fix what allowed it.',
      'When the agent gets something wrong, repair the output and then change the brief, the rule or the check that let it through.',
      'If an agent imports the database client into a screen, revert it, and then add the rule and the import check so the next run cannot. If the fault was an unclear brief, rewrite the brief template. A fix that changes only the output will be needed again on the next task.',
      'For the last fault an agent made, write the rule, check or brief change that would have prevented it.',
      'Which fault keeps coming back in your work, and which single change would stop it?'],
    ['Keep the instructions true', 'Update the written instructions as part of each pass.',
      'Instructions that are not updated after a lesson learned will teach the next run the old mistake.',
      'After each pass, spend two minutes on the agent\u2019s instruction files and rules (lessons 7 to 9): add the rule that would have helped, remove any that are no longer true. Keep a changelog line with the date and the reason. Short, accurate instructions beat long, stale ones.',
      'Add one dated line to your instruction file after the next task, and remove one line that is no longer true.',
      'How would you notice that an instruction has gone stale?']
  ],
  guide: [
    'The loop matters because the work is mostly review and correction, not typing. A team that plans small, reviews against checks and feeds lessons back into its rules gets steadier results from the same agent. A team that only re-prompts gets the same faults in new places.',
    'Start with one loop on one small task and write down what you changed in the instructions afterwards. The next six lessons give you the parts: the brief, the bounds, the review record, change control, coordination and the decisions that stay with people.'
  ],
  case: 'Illustrative case. The Doubles-to-Go team asks a coding agent to add a refund button to the order-issue assistant. The plan lists nine files; the reviewer notices one is the payments contract and stops the run. After a smaller plan is approved, the agent finishes, and review finds the refund amount is taken from the request and not from the order. The team reverts it, adds the rule "amounts come from the order record only" with a test, and adds a line to the brief template: "state where every amount comes from".',
  lab: {
    title: 'Run one delegation loop and update the instructions',
    intro: 'Run the five steps on a small task and write down what you changed so the fault cannot return.',
    tasks: [
      'Write the plan you would approve for a small task: files expected, order and how done is known.',
      'Describe one fault the agent could make and how your review would catch it.',
      'Write the correction in two parts: the fix to the output and the change to the brief, rule or check.',
      'Write the dated line you would add to the instruction file, and one line you would remove.'
    ],
    evidence: 'The approved plan, the fault and its catch, the two-part correction, and the dated instruction change.',
    model: '**Task.** Add a refund button for a single order line.\n**Plan approved.** Files: refund screen, refund handler, one test. Order: handler, test, screen. Done when: a refund of more than the paid amount is rejected and the audit entry is written.\n**Fault and catch.** The amount is read from the request. Review compares every amount to its source; a test sends 999 and expects rejection.\n**Correction.** Output: read the amount from the order record. Cause: rule R-12 "amounts come only from the order record", checked by test; brief template gains "state the source of every amount".\n**Instruction file.** Add "2027-01-05 R-12 amounts come only from the order record (refund fault)". Remove "keep code tidy" (cannot be checked).'
  },
  rubric: [
    ['Plan', 'No plan', 'Plan without a done-when', 'Files, order and done-when, approved before running'],
    ['Review', 'Not described', 'Generic review', 'A specific fault and the check that catches it'],
    ['Correction', 'Output only', 'Cause named, no change', 'Output fixed and a rule, check or brief changed'],
    ['Instructions', 'Not updated', 'One line added', 'Dated line added and a stale line removed']
  ],
  quiz: [
    ['What should happen after you repair an agent\u2019s fault?', ['Fix the cause in the brief, rule or check as well', 'Ask the same question again until it passes', 'Switch to a different agent for that task', 'Delete the test that found the fault'], 0, 'A fix of only the output leaves the same fault open for the next run.'],
    ['Why ask for a plan before a run?', ['Plans make the code run faster at the end', 'The agent cannot start without a written plan', 'A wrong direction is cheap to catch in a plan', 'Plans are needed for the certificate later'], 2, 'A plan is cheap to read and shows a wrong direction before code exists.'],
    ['What is a sign that an instruction file has gone stale?', ['It is shorter than it was at the start', 'It contains a rule nobody can link to a reason', 'It is stored in the repository with the code', 'It was edited by more than one person'], 1, 'A rule with no reason or check may be out of date and can mislead.'],
  ],
  sources: [
    'Anthropic, Building effective agents (December 2024): workflows and agents, and starting with the simplest design (background reading).',
    'Anthropic, Claude Code best practices for agentic coding (2025): planning before coding and keeping instruction files short; vendor guidance for one tool (background reading).',
    'Level 2 lesson 18, Agent instruction files, tested (this academy).'
  ]
},
{
  n: 18, title: 'Writing a Brief an Agent Can Execute',
  lead: 'A good brief lets an agent do the right work and stop at the right time. You will write one with scope, the files it may change, a done-when check and stop conditions.',
  slides: [
    ['Four parts of a brief', 'List the four parts every agent brief needs.',
      'A brief states the scope, the files that may change, how done is checked, and when to stop.',
      'Scope says what the task is and what it is not. Files say where changes may go. Done-when is a check anyone can run. Stop conditions say when the agent must stop and ask a person. Without the last part, an agent that is stuck will often keep trying, or will make a wider change than you wanted.',
      'Write the four headings and fill in one line for each for your next task.',
      'Which of the four parts do your current task descriptions usually leave out?'],
    ['Done-when is a check', 'Write done-when as something that can be run.',
      'If the agent cannot run the check, it can only guess that it has finished.',
      'Use commands and examples: "the test in orders/refund.test passes, and a refund over the paid amount is rejected". Avoid "works well" and "clean code". The check belongs to you, not the agent (lesson 21 of Level 3): if the agent also writes the check, the two can share the same mistake.',
      'Rewrite one vague done-when in your own tasks as a command or example.',
      'Who writes the done-when check, and why not the agent?'],
    ['Stop conditions', 'Say when the agent must stop and ask.',
      'A stop condition turns a surprise into a question instead of a wide change.',
      'Useful stops: the same check fails three times; the change needs a file outside the declared list; the brief is unclear or contradicts a rule; a new dependency seems needed; the cost or time budget is reached. Write the stops in the brief and ask the agent to report which one was hit.',
      'Write four stop conditions for your next task, including a number.',
      'What does the agent do when it hits a stop condition?'],
    ['Test the brief', 'Try the brief on a cold reader before you delegate.',
      'A brief is ready when a stranger could start from it without asking you anything.',
      'This is the cold-start test from the handover lesson in Level 2: give the brief and the repository to someone who has not seen the task and ask what they would do first, and what they would change. Their questions show what the brief leaves out. An agent has the same problem as the stranger.',
      'Give one brief to a colleague and note the first question they ask.',
      'What did the first question show that was missing from the brief?']
  ],
  guide: [
    'Most disappointing agent results trace back to a brief that said what was wanted in general and left the limits to chance. The four parts above are not a form to fill in for its own sake; each one answers a question the agent would otherwise guess.',
    'Keep a template and improve it every time a fault traces to a missing part (lesson 17). Over a few months the template becomes the record of what your team has learned about delegating.'
  ],
  case: 'Illustrative case. The Doubles-to-Go brief for "refund button" says: add a button that refunds an order line. The agent changes the payment adapter too. The revised brief lists scope (one order line, one screen), files that may change (three named files), done-when (a test that a refund above the paid amount is rejected, and one audit entry per refund) and stops (three failures, any change to the payment adapter, any new dependency). The next run finishes in one pass and reports no stop conditions hit.',
  lab: {
    title: 'Write and test a brief',
    intro: 'Write a four-part brief, then test it on a cold reader.',
    tasks: [
      'Write the scope in two sentences, including one thing the task does not include.',
      'List the files that may change and the files that must not.',
      'Write the done-when as a command or an example, and say who owns the check.',
      'Write four stop conditions, including one number, and record the first question a cold reader asks.'
    ],
    evidence: 'The four-part brief and the first question from the cold reader with the change you made to the brief.',
    model: '**Scope.** Let staff refund one order line from the order screen. Not included: partial refunds, refunds to a different card, any change to the payment adapter.\n**Files.** May change: refund screen, refund handler, refund test. Must not change: payments contract, audit library, migrations.\n**Done when.** `npm test refund` passes including "refund above paid amount is rejected"; one audit entry exists per refund. The test is written by the tech lead before the run.\n**Stops.** The same check fails 3 times; a file outside the list is needed; a new dependency seems needed; the brief contradicts a rule.\n**Cold reader.** First question: "Which currency?" Added: all amounts are in TTD cents.'
  },
  rubric: [
    ['Scope', 'Not stated', 'Scope without limits', 'Scope and what is not included'],
    ['Files', 'Not listed', 'May change only', 'May change and must not change'],
    ['Done-when', 'Opinion', 'A check the agent writes', 'A command or example, with a named owner'],
    ['Stops', 'None', 'Stops without numbers', 'Four stops with a number, and a cold-reader test']
  ],
  quiz: [
    ['Which is a good done-when for an agent brief?', ['A named test passes and a boundary example is rejected', 'The code looks clean and is easy to read later', 'The agent says the work is finished and correct', 'The change is shorter than the code it replaces'], 0, 'A check that can be run decides done without guessing.'],
    ['Why include stop conditions?', ['They make the brief longer and more formal', 'They turn a surprise into a question for a person', 'They let the agent choose its own budget of time', 'They replace the need for a done-when check'], 1, 'When the agent hits a stop, it asks instead of widening the change.'],
    ['What does the cold-start test show about a brief?', ['How fast the agent can type the answer', 'Whether the tests take long enough to run', 'What the brief leaves out that a stranger would need', 'Which of the team members wrote the brief'], 2, 'A stranger\u2019s first question shows what is missing.'],
  ],
  sources: [
    'Level 2 lesson 19, Handover documents, and the cold-start test (this academy).',
    'Level 3 lesson 21, Test Strategy for Agent-Built Code (this academy).',
    'Anthropic, Claude Code best practices for agentic coding (2025): giving specific instructions and a way to verify; vendor guidance for one tool (background reading).'
  ]
},
{
  n: 19, title: 'Bounded Delegation: Ownership, Declared Files, Protected Files',
  lead: 'An agent should change only what the task needs. You will give every path an owner, declare the files a task may touch, protect the files it must not, and check the result against the declaration.',
  slides: [
    ['Every path has an owner', 'Assign an owner to each part of the repository.',
      'When every folder has a named owner, a change outside the declared area has someone to ask.',
      'Keep a short ownership list: the order screens belong to the web team, the payments adapter to the payments owner, the rules file to the tech lead. It can be a plain file. An agent working for one owner is allowed in that owner\u2019s paths only; anything else needs a request to the other owner.',
      'Write a five-line ownership list for your system, with a named person for each.',
      'Which folder in your system has no clear owner?'],
    ['Declare the files', 'Declare the files a task may change, before it starts.',
      'A declared list is both an instruction to the agent and a test for the reviewer.',
      'The brief names the files or folders that may change. After the run, compare the list of changed files with the declaration. Anything outside it is either a reason to reject the change or a reason to update the brief, but never silently accepted. Tools can do this comparison for you in seconds.',
      'Write the declared files for your next task and the command that lists the changed files.',
      'What should happen if the agent changes one file that was not declared?'],
    ['Protect what must not move', 'Mark the files an agent must never change on its own.',
      'Protected files are enforced by a check, not by a request in the brief.',
      'Good candidates: contracts between blocks, the rules and their checks, migrations, security settings, secrets and the ownership list itself. A line in the brief can be ignored; a check that fails the build when a protected file changes cannot. Changes to protected files go through a person and a request.',
      'List five protected files and say how a change to each would be caught.',
      'Why should the ownership list itself be protected?'],
    ['Check the diff against the declaration', 'Automate the comparison of changes, declared files and owners.',
      'A small check that compares changed paths to the declaration and the owners catches most out-of-bounds changes.',
      'The check reads the list of changed files and fails if any is protected, outside the declared list, or owned by someone other than the delegator. It reports which rule was broken. It does not judge whether the change is good; it checks that the change stayed inside its bounds, which is a smaller and more reliable question.',
      'Write the three rules your bounds check would enforce, in plain words.',
      'What can a bounds check tell you, and what can it not tell you?']
  ],
  guide: [
    'Bounded delegation does for agents what a narrow scope does for a contractor: the work can go fast because the limits are clear. It also keeps review cheap, since a change inside its bounds needs a smaller review than one that wandered.',
    'Bounds work best as a small system: an ownership list, a declaration in each brief, a list of protected files and a check that compares them. Each part is easy to write. What matters is that the check runs every time, and that a broken bound is treated as a finding, not a nuisance.'
  ],
  case: 'Illustrative case. An agent asked to add a refund button also updates a shared date helper, which two other screens use. The bounds check reports "shared/date.js is outside the declared files and owned by the platform owner". The delegator sees that the helper had a genuine bug, and raises a request to the platform owner instead of accepting the change. The bug is fixed by its owner two days later, with a test; the refund change merges without it.',
  lab: {
    title: 'Set the bounds for one task',
    intro: 'Write the ownership list, declare files, protect files and describe the check.',
    tasks: [
      'Write the ownership list for five paths, with a named owner for each.',
      'Write the declared files for one task and the command that lists the changed files.',
      'List five protected files and how a change to each would be caught.',
      'Write three rules for a bounds check and what it reports when one fails.'
    ],
    evidence: 'The ownership list, declaration, protected list with catches, and three check rules.',
    model: '| Path | Owner |\n|---|---|\n| /web/orders | Web lead |\n| /payments | Payments owner |\n| /rules | Tech lead |\n| /shared | Platform owner |\n| /migrations | Data owner |\n**Declared.** /web/orders/refund.*, /tests/refund.*. Command: `git diff --name-only main`.\n**Protected.** Payments contract (contract test), rules and checks (owners check), migrations (path rule), ownership list (path rule), secrets (secret scanner).\n**Bounds check.** (1) Fail if any changed path is protected. (2) Fail if any changed path is outside the declaration. (3) Fail if a path is owned by someone other than the delegator. Report: the path, the rule and the owner to ask.'
  },
  rubric: [
    ['Ownership', 'None', 'Owners for some paths', 'Every listed path has a named person'],
    ['Declaration', 'Not stated', 'Folders only', 'Files and a command that lists changes'],
    ['Protected files', 'Asked for in the brief', 'Listed without a catch', 'Listed, each with a check that fails'],
    ['Bounds check', 'None', 'One rule', 'Three rules and a report that names the owner']
  ],
  quiz: [
    ['Why enforce protected files with a check instead of a line in the brief?', ['A check cannot be ignored, a line can', 'Briefs are not allowed to contain file names', 'Checks are easier for agents to read than briefs', 'It saves space in the brief for other parts'], 0, 'Enforcement by a failing check does not depend on the agent following a request.'],
    ['An agent changes one file outside the declared list. What should you do?', ['Accept it because the tests all pass now', 'Reject or update the brief; never accept it silently', 'Delete the file from the list of declared files', 'Ask the agent to hide the change from review'], 1, 'An undeclared change is a finding, handled on purpose.'],
    ['What can a bounds check not tell you?', ['Which path broke a rule of the bounds', 'Who owns the path that was changed', 'Whether the change itself is a good one', 'Whether a protected file was touched'], 2, 'It checks bounds only; quality still needs review and tests.'],
  ],
  sources: [
    'Level 3 lesson 20, Decisions Your Coding Agents Can Follow (this academy).',
    'Saltzer, J. and Schroeder, M. The Protection of Information in Computer Systems (1975): least privilege (background reading).',
    'Humble, J. and Farley, D. Continuous Delivery (2010): version control and the build as the single route to release (background reading).'
  ]
},
{
  n: 20, title: 'Review as Evidence: The Merge-Readiness Record',
  lead: 'A review should leave something a later reader can trust. You will write a merge-readiness record that links each claim to evidence and says plainly what was not checked.',
  slides: [
    ['What the record holds', 'List the parts of a merge-readiness record.',
      'The record states the intent, the changed files, the checks run and their results, what was not checked, and who approved.',
      'It fits on one page and lives with the change. Intent: what the change was meant to do. Files: the list and whether it matches the declaration. Checks: which were run, with output. Not checked: what you know you did not verify. Decision: approve, change or reject, with a name and a date.',
      'Draft the six headings of the record for your next change.',
      'Which of the six would your current reviews most often leave blank?'],
    ['Claims need evidence', 'Link every claim to its evidence.',
      '"Tests pass" is a claim; the command and its output are the evidence.',
      'Agents and people both write confident summaries. The record replaces "looks good" with links: the test run, the bounds check result, the diff. If a claim has no evidence, it is a hope. A reviewer who only reads the summary has reviewed the summary.',
      'Rewrite three claims from a recent review so each points at a command, an output or a file.',
      'Which claim in your last review had no evidence at all?'],
    ['Say what you did not check', 'Write the gaps down.',
      'A review that lists what it did not check is more trustworthy than one that implies it checked everything.',
      'Write the untested parts plainly: the refund flow was tested with one currency; load was not tested; the audit export was not opened. The next reader can then decide whether that is acceptable, and your own later self can see which bets were taken.',
      'List three things you did not check in your last change, and who accepted that.',
      'Who decides whether an unchecked item is acceptable for release?'],
    ['Separate author and approver', 'Keep the person who delegated distinct from the person who approves, where you can.',
      'Approval by a second person catches what the delegator stopped seeing.',
      'On a small team this may not always be possible; when it is not, the record says so and adds a check, such as waiting until the next day or running an extra test. Record the delegator and the approver by name. An agent is never the approver.',
      'Write the approval rule for your team, including what happens when only one person is available.',
      'Why is an agent never the approver in your record?']
  ],
  guide: [
    'The record is short on purpose. It replaces a chat thread in which the work was done and a summary that only the author understood. A reader six months later can tell what was intended, what was checked, what was not, and who took the decision.',
    'It is also the evidence you will want when someone asks how agent-written code reaches production. The record, stored with the change, answers that without a meeting.'
  ],
  case: 'Illustrative case. The refund change\u2019s record says: intent, refund one order line; files, 3 of 3 declared; checks, refund tests 11 of 11 with the output attached, bounds check passed, secret scan clean; not checked, refunds in a second currency, load at lunchtime; decision, approved by Ana on 2027-01-12, delegated by Sam. Two weeks later, a refund in a second currency fails. The record shows it was named as unchecked and accepted, and the team adds the test.',
  lab: {
    title: 'Write a merge-readiness record',
    intro: 'Record intent, files, evidence, gaps and approval for one change.',
    tasks: [
      'Write the intent and the list of changed files, and say whether they match the declaration.',
      'List the checks you ran with a link or the command for each result.',
      'Write what you did not check, with an owner who accepted each gap.',
      'Write the decision with the delegator, the approver and the date, and the rule when only one person is available.'
    ],
    evidence: 'One page with intent, files, evidence, gaps, decision and names.',
    model: '**Intent.** Refund one order line from the order screen.\n**Files.** 3 changed, 3 declared (refund screen, handler, test).\n**Evidence.** `npm test refund`: 11 of 11 passed (log in the change). Bounds check: passed. Secret scan: clean.\n**Not checked.** Second currency (accepted by Ana until March); load at peak (nightly test will cover, owner Sam).\n**Decision.** Approved by Ana, delegated by Sam, 2027-01-12. If only one person is available: wait a day and run the extra test `npm test audit`.'
  },
  rubric: [
    ['Intent and files', 'Missing', 'Intent without files', 'Intent, files and a match to the declaration'],
    ['Evidence', 'Claims only', 'Some outputs', 'Every claim has a command or output'],
    ['Gaps', 'None listed', 'Listed without owners', 'Listed with an accepting owner'],
    ['Decision', 'Not recorded', 'Approver only', 'Delegator, approver, date and a single-person rule']
  ],
  quiz: [
    ['What turns "tests pass" from a claim into evidence?', ['The command and its output, linked in the record', 'A longer summary written by the author', 'A note from the agent that it checked it', 'A green badge on the page of the project'], 0, 'Evidence is what a reader can open and verify.'],
    ['Why list what was not checked?', ['It lets the reader decide if the gaps are acceptable', 'It shortens the review time for the next change', 'It replaces the need for an approver later on', 'It raises the coverage figure for the release'], 0, 'Stated gaps are an honest basis for a release decision.'],
    ['Who is never the approver in a merge-readiness record?', ['The person who owns the paths changed', 'The agent that wrote the change', 'A colleague from another team', 'The delegator on a very small team'], 1, 'Approval is a human act of accountability.'],
  ],
  sources: [
    'Level 3 lesson 24, Reviewing Generated Code (this academy).',
    'Winters, T., Manshreck, T., Wright, H. Software Engineering at Google (2020), chapter on code review (background reading).',
    'Level 2 lesson 20, Briefs and decision records (this academy).'
  ]
},
{
  n: 21, title: 'Change Control for Agent Work: Small, Reversible, Safe to Run Twice',
  lead: 'Agent work is safest in small steps that can be undone. You will size changes, make each one reversible, and write scripts that give the same result when run twice.',
  slides: [
    ['Small changes', 'Size agent changes so one person can review them in one sitting.',
      'A small change is easy to review, easy to revert and easy to explain.',
      'Set a limit, for example 200 changed lines or one purpose per change. If a task is bigger, split it in the plan. A large agent change hides its faults among the parts that are fine, and reviewers tire and approve. Small changes also let you find which change broke something.',
      'Write the size limit for your team and the rule for splitting a larger task.',
      'What is the largest change you would accept today, and who could explain it?'],
    ['Reversible', 'Make each change easy to undo.',
      'Before a change ships, know how to undo it and how long that would take.',
      'Use version control so a change can be reverted in one step. Use flags for behaviour that can be switched off without a release. Write database changes so they can be undone, or split them: add first, use later, remove last. Say in the record how each change is reversed.',
      'For your next change, write the step that reverses it and the time it takes.',
      'Which kind of change in your system cannot be undone easily?'],
    ['Safe to run twice', 'Write scripts and migrations so a second run changes nothing.',
      'An idempotent step gives the same result whether it runs once or twice.',
      'Agents and pipelines retry, and people rerun things after a failure. Write scripts that check before they change: create if missing, update to a target value, skip if already done. An idempotent script also makes a recovery easier, since you can simply run it again.',
      'Take one script of yours and describe what happens when you run it twice.',
      'What would go wrong if your deploy script ran twice by accident?'],
    ['Leave a trail', 'Keep one change, one purpose and one record.',
      'A clear trail lets you answer what changed, why, and who approved it.',
      'Use one commit or one pull request per purpose, a message that says why, and a link to the brief and the record. Do not squash unrelated work into one change to save time. When an incident happens, the trail is how you find the change and the reason quickly.',
      'Write the commit message rule for your team, including the links to include.',
      'How quickly could you find the change that caused yesterday\u2019s fault?']
  ],
  guide: [
    'These are old practices of continuous delivery, and they matter more with agents because agents can produce a great deal of change quickly. Small, reversible, repeatable steps keep the speed and limit the harm from a wrong step.',
    'Treat each of the four as a rule with a check: a size limit the pipeline reports, a revert step you have practised, a test that runs the script twice, and a message template. Rules with checks survive busy weeks; reminders do not.'
  ],
  case: 'Illustrative case. An agent writes a migration that adds a refunds table and fills it from old data. It fails halfway on a duplicate key. Because the script was written to skip rows that already exist, the team fixes the data and reruns it with no harm. The change is behind a flag, so refunds stay off until the run completes. The whole change is 140 lines in one commit with a message that links the brief and the record.',
  lab: {
    title: 'Make a change small, reversible and safe to rerun',
    intro: 'Apply the four rules to one change you plan to delegate.',
    tasks: [
      'Write your size limit and how you would split the task if it were larger.',
      'Write the step that reverses the change and the time it would take.',
      'Describe what happens if the script or migration runs twice, and how you make the result the same.',
      'Write the commit message with the links it should contain.'
    ],
    evidence: 'The size limit and split, the reversal step and time, the rerun behaviour, and the commit message.',
    model: '**Size.** 200 changed lines or one purpose; larger tasks split into migration, handler, screen.\n**Reverse.** Switch off flag refunds_enabled (1 minute); revert commit (10 minutes); table dropped only in a later, separate change.\n**Run twice.** The migration uses "create table if not exists" and "insert where not exists"; a test runs it twice and compares row counts.\n**Commit.** "Add refund handler (brief B-41, record R-41). Flag off by default. Reverse with flag or revert."'
  },
  rubric: [
    ['Size', 'No limit', 'Limit without a splitting rule', 'Limit and a rule for splitting'],
    ['Reversal', 'Not considered', 'Revert only', 'A reversal step with a time, and a flag where suitable'],
    ['Run twice', 'Not considered', 'Described, not tested', 'Described and tested by a run-twice check'],
    ['Trail', 'Message says "update"', 'Message says why', 'Message links the brief and the record']
  ],
  quiz: [
    ['Why limit the size of agent changes?', ['Small changes are easier to review, revert and explain', 'Agents cannot produce more than a few lines', 'The version control tool refuses large changes', 'Large changes use more of the monthly budget'], 0, 'Small changes keep review real and faults easy to find.'],
    ['What does it mean that a script is safe to run twice?', ['It must be run twice for it to work', 'A second run gives the same result as one run', 'It runs faster the second time it is run', 'It asks for approval before the second run'], 1, 'Idempotent steps make retries and recovery safe.'],
    ['What is a good way to make risky behaviour reversible without a release?', ['Write a note in the brief to be careful', 'Remove the tests until the behaviour is stable', 'Put it behind a flag that can be switched off', 'Ask the agent to promise it will not fail'], 2, 'A flag turns behaviour off quickly.'],
  ],
  sources: [
    'Humble, J. and Farley, D. Continuous Delivery (2010): small batches, rollback and repeatable release (background reading).',
    'Nygard, M. Release It! (2nd edition, 2018): stability patterns and safe change in production (background reading).',
    'Level 1 lesson 23, Delivery Pipelines, Environments and Safe Releases (this academy).'
  ]
},
{
  n: 22, title: 'Coordinating Several Agents or Teams: Interfaces, Requests, Collisions',
  lead: 'More than one agent or team working at once creates collisions. You will give each its own area, route cross-area changes as written requests, and detect collisions early.',
  slides: [
    ['Coordination is the hard part', 'Explain why adding agents adds coordination work.',
      'Each added worker adds a route for conflict: the same file, the same number, the same decision.',
      'Fred Brooks noted in 1975 that adding people to a project adds communication cost. Agents reduce typing time, not coordination time. Two agents can finish quickly and produce two incompatible changes. Plan the boundaries first, and the speed is useful; skip them, and the merge takes longer than the work.',
      'List the places where two workers in your system could collide.',
      'Which collision have you already had, and what did it cost?'],
    ['Own an area, send requests', 'Give each worker an area and route outside changes as requests.',
      'A change to someone else\u2019s area is a written request, not an edit.',
      'Each agent or team works only in its owned paths (lesson 19). When it needs a change elsewhere, it writes a request: what is needed, why, what it blocks, and by when. The owner accepts, changes or declines. The request is recorded, so both sides can see the history. Conway\u2019s 1968 observation that a system mirrors the structure of the organization that builds it explains why clear areas give clear interfaces.',
      'Write the five fields of a request and one example for your system.',
      'Where does a request go in your team, and how long may it wait?'],
    ['Detect collisions early', 'Find collisions before merge, not during it.',
      'Numbers, names and files that two workers can both claim need one place where they are reserved.',
      'Examples: two changes using the same migration number, two branches editing one file, two records with the same decision number. Reserve ranges per worker, keep a shared list of claims, and run a check on the main branch that fails on duplicates. The cost of an early collision is a message; the cost of a late one is a repair.',
      'Choose two things that can collide in your system and write the rule that prevents each.',
      'What check on the main branch would fail on a duplicate?'],
    ['One merge gate', 'Use one route into the main branch, and let it check everything.',
      'All work joins through the same gate, so the rules apply to every worker the same way.',
      'The gate runs the tests, the bounds check, the protected-file check and the duplicate check on every change, whoever or whatever wrote it. Team Topologies (2019) describes interaction modes between teams, such as collaboration, facilitation and X-as-a-service; pick one per boundary and write it down, so that people know how to ask.',
      'Write the list of checks your gate runs and the interaction mode for your main boundary.',
      'What would you remove from the gate if it took too long, and what would that risk?']
  ],
  guide: [
    'Coordination is where multi-agent and multi-team work often goes wrong, and it is an architecture problem: who owns what, how they ask each other for things, and how the system finds out early when they collide. The answers are written rules and automatic checks, not goodwill.',
    'Keep the request small and the record visible. A request that sits in a chat will be forgotten; a request in a file with an owner and a date gets answered. The same is true between two agents, two teams, or one of each.'
  ],
  case: 'Illustrative case. Two agents work in parallel on Doubles-to-Go: one on refunds, one on delivery slots. Both create a migration numbered 0042. The main-branch check fails on the duplicate before merge, and the reserved ranges rule (refunds 0040 to 0049, slots 0050 to 0059) is added. Separately, the slots agent needs a field added to the order record; it writes a request to the orders owner with the field, the reason and the date needed, and the field is added two days later by its owner.',
  lab: {
    title: 'Design the coordination rules for two workers',
    intro: 'Give each worker an area, write the request format and set up the collision checks.',
    tasks: [
      'Give two workers (agents or teams) their owned areas and the paths each may change.',
      'Write the request format and one real example of a request from one to the other.',
      'List two things that can collide and the rule and check that prevent each.',
      'List the checks on your merge gate and the interaction mode for the boundary between the two workers.'
    ],
    evidence: 'Two areas, a request example, two collision rules with checks, and the gate list with the interaction mode.',
    model: '**Areas.** Refunds agent: /web/refunds, /handlers/refund. Slots agent: /web/slots, /handlers/slot. Shared /orders belongs to the orders owner.\n**Request.** Need: add field slot_id to order record. Why: slots must be linked to orders. Blocks: slot confirmation. By: 15 Jan. Owner replies accept, change or decline.\n**Collisions.** Migration numbers: reserved ranges, duplicate check fails the build. Decision numbers: each worker has a range in the decisions file, duplicate check on main.\n**Gate.** Tests, bounds, protected files, duplicates, secret scan. **Mode.** Slots and Orders: X-as-a-service (a documented order API).'
  },
  rubric: [
    ['Areas', 'Overlapping', 'Areas without paths', 'Each area with owned paths'],
    ['Requests', 'Via chat', 'Free text', 'Five fields and an owner who answers'],
    ['Collisions', 'None considered', 'A rule without a check', 'Two rules, each with a failing check'],
    ['Gate', 'Tests only', 'Several checks', 'Listed checks for every worker and a stated interaction mode']
  ],
  quiz: [
    ['What should a worker do when it needs a change in someone else\u2019s area?', ['Make the change and tell the owner after', 'Write a request that the owner can accept or decline', 'Wait until the owner notices the problem', 'Copy the file into its own area instead'], 1, 'A request keeps ownership and a visible record.'],
    ['How do you stop two workers using the same migration number?', ['Ask them to be careful when choosing numbers', 'Let the later one rename the earlier one', 'Reserve ranges and check for duplicates on main', 'Use the date of the change as the number'], 2, 'Reserved ranges and an automatic check find the collision early.'],
    ['What does Conway\u2019s observation suggest for agent work?', ['Clear areas of ownership give clear interfaces', 'More workers always finish the task faster', 'Interfaces matter less when agents write code', 'Documentation replaces the need for ownership'], 0, 'A system tends to mirror the structure of those who build it.'],
  ],
  sources: [
    'Conway, M. How Do Committees Invent? Datamation (1968) (background reading).',
    'Brooks, F. The Mythical Man-Month (1975): communication cost as people are added (background reading).',
    'Skelton, M. and Pais, M. Team Topologies (2019): interaction modes between teams (background reading).'
  ]
},
{
  n: 23, title: 'What Stays Human: Decisions, Approvals, Claims',
  lead: 'Some things should never be handed to an agent. You will name the decisions, approvals and public claims that stay with people, and design approval requests a person can judge properly.',
  slides: [
    ['Three things stay human', 'Name what stays with people.',
      'Decisions with consequences, approvals for actions that cannot be undone, and claims made to the outside world stay with named people.',
      'An agent can draft a decision record, prepare a deployment and write a public statement. A person decides, approves and signs. The reason is accountability: someone has to answer for the result. Where laws such as the EU AI Act apply, human oversight of higher-risk systems is also a legal duty, so check what applies to your system.',
      'Write the list of decisions, approvals and claims in your system that only a named person may make.',
      'Who answers for a decision record an agent drafted?'],
    ['Design the approval', 'Show the approver what they need to judge.',
      'An approval request should let a person decide in a minute without reading everything.',
      'Include: what will happen, what it changes, whether it can be undone, what evidence supports it and what was not checked. Put the risk first. A request that says only "approve?" invites a quick yes. One that shows the consequences and the gaps invites a considered one.',
      'Write the five fields of an approval request for the most serious action in your system.',
      'What would make you refuse an approval request?'],
    ['Guard against rubber-stamping', 'Notice when approvals have become habit.',
      'If every request is approved, the approval has stopped being a control.',
      'Count approvals and refusals each month. A refusal rate of zero over many requests may mean the requests are too easy or the approver is not looking. Sample a few approved items and check them afterwards. Limit the volume so a person can read each one, and make irreversible actions rarer than reversible ones.',
      'Decide how you will sample approved requests, and how often.',
      'What would a month of 100% approval tell you?'],
    ['Claims need evidence', 'Make no public claim without evidence and a named owner.',
      'A claim about your system, such as that it is safe or accurate, needs evidence a reader could check.',
      'Keep a list of public claims with the evidence for each, the owner and a review date. Agents can draft marketing and reports that sound confident; a person checks each claim against the evidence before it goes out. If the evidence is missing, the claim changes, not the evidence.',
      'Write three public claims you make and the evidence you would show for each.',
      'Which of your claims has no evidence today?']
  ],
  guide: [
    'This lesson closes the part of the level about building with agents. Lesson 16 asked you to name owners for artefacts. Here you name the decisions, approvals and claims that stay with people, and you design the moment of approval so that it is a real check.',
    'The risk is not that an agent acts without asking; it is that people ask too often, about too much, and stop reading. Fewer, clearer approvals, with consequences shown first, are worth more than many routine ones.'
  ],
  case: 'Illustrative case. The Doubles-to-Go assistant can refund up to TT$100 on its own and must ask a person above that. The approval screen shows the amount, the order, the reason given, whether the refund can be reversed (no) and the two checks that passed. After two months, the log shows all 61 approvals were yes, most in under 5 seconds. The owner samples ten, finds two that should have been refused, lowers the self-approval limit to TT$50 and adds the customer\u2019s refund history to the screen.',
  lab: {
    title: 'Decide what stays human and design the approval',
    intro: 'List what stays with people and design an approval request and a sampling check.',
    tasks: [
      'List three decisions, three approvals and three public claims that stay with named people, with the name for each.',
      'Write an approval request with the five fields for your most serious action.',
      'Write how you will sample approved requests, how often, and what result would make you change the limits.',
      'Write three public claims with their evidence, owner and review date.'
    ],
    evidence: 'The lists with names, the approval request, the sampling rule, and the claims table.',
    model: '**Stays human.** Decisions: refund policy (Ana), tool permissions (Sam), retention period (Ana). Approvals: refunds over TT$50 (support lead), production deploys (Sam), deleting customer data (Ana). Claims: "refunds within 24 hours" (Ana), accuracy figures (Sam), security statements (Sam).\n**Approval request.** Action: refund TT$120 on order 1042. Changes: customer balance. Reversible: no. Evidence: amount matches order; two checks passed. Not checked: refund history older than 90 days.\n**Sampling.** Ten approved requests a month reviewed by Ana; if more than one should have been refused, lower the limit.\n| Claim | Evidence | Owner | Review |\n|---|---|---|---|\n| Refunds within 24 hours | Report of last 90 days | Ana | 1 April |'
  },
  rubric: [
    ['What stays human', 'Not listed', 'Listed without names', 'Decisions, approvals and claims, each with a named person'],
    ['Approval request', 'A yes or no question', 'Some fields', 'Five fields with risk and reversibility first'],
    ['Rubber-stamping', 'Not considered', 'Monitoring only', 'Sampling rule, frequency and what changes the limits'],
    ['Claims', 'None', 'Claims without evidence', 'Each claim with evidence, owner and review date']
  ],
  quiz: [
    ['Why do approvals for irreversible actions stay with a person?', ['Someone must answer for the result', 'Agents cannot read approval screens', 'It is quicker for a person to decide', 'Laws forbid any use of agents at all'], 0, 'Accountability for an action that cannot be undone sits with a named person.'],
    ['What should an approval request show first?', ['The name of the agent that produced it', 'The risk and whether the action can be undone', 'The cost of the model used for the work', 'A long history of earlier approved requests'], 1, 'Consequences first let the approver judge in a minute.'],
    ['What can a month with every request approved suggest?', ['The agent is now perfectly reliable', 'The requests are too few to matter', 'Approvals may have become a habit', 'The approver has the wrong permissions'], 2, 'A refusal rate of zero can mean nobody is really looking.'],
  ],
  sources: [
    'Regulation (EU) 2024/1689 (the AI Act), Article 14 on human oversight of high-risk systems; check what applies to your system (background reading).',
    'NIST, Artificial Intelligence Risk Management Framework 1.0 (2023): accountability and human oversight (background reading).',
    'Level 4 lesson 16, Keeping judgment: ownership, skill and the architect\u2019s changing role (this academy).'
  ]
},
{
  n: 24, title: 'When the Agent Is Wrong: Failure Modes and Repair',
  lead: 'Agents fail in patterns. You will name the common failures, detect them early, contain the damage, and repair the cause as well as the output.',
  slides: [
    ['Failures have patterns', 'Name the common failure modes of agent work.',
      'Agents tend to fail in a few recognisable ways, and naming them helps you watch for them.',
      'Common ones: a plausible but wrong answer; a loop that never ends; a wider change than asked for; a call to an option or function that does not exist; acting on stale context; skipping or weakening a test; two instructions that conflict. This list comes from practice, not a study, so add your own from your incident notes.',
      'Write the five failure modes you think are most likely in your system.',
      'Which one has already happened to you?'],
    ['Detect early', 'Choose signals that show a failure soon after it starts.',
      'Limits and checks catch failures faster than reading outputs does.',
      'Budgets for time, cost and steps stop loops (lesson 13). Bounds checks catch wide changes. Tests catch wrong results. A weakened test shows up as a deleted or loosened assertion in the diff, so ask the pipeline to flag that. Canary tasks, small jobs with a known right answer, show whether an agent or its instructions have drifted.',
      'For each of your five failure modes, write the signal that would show it.',
      'Which failure mode has no signal at all today?'],
    ['Contain and revert', 'Limit the harm and go back to a known state.',
      'Containment comes first: stop the run, revert the change, and protect what was touched.',
      'Have a stop button that a person can press, and a revert you have practised (lesson 21). Quarantine a suspect change rather than deleting it, so you can study it. Nygard\u2019s stability patterns, such as circuit breakers and bulkheads, apply: a failing part should not drag the rest with it. Tell the owners of anything the change touched.',
      'Write the stop step and the revert step, with the person who may take each.',
      'How long would it take today to stop an agent that is misbehaving?'],
    ['Repair the cause', 'Write a short blameless note and change a rule, brief or check.',
      'The goal of the note is a change that makes the failure less likely, not a name.',
      'Follow the blameless approach from the incident lesson in Level 1: what happened, how it was detected, how it was contained, what allowed it, what changes. Each change is an owner and a date: a new rule and check, a brief template edit, a tighter budget. Then add the failure to your list and its signal to your monitoring.',
      'Write the repair note for a failure you have had, with at least two changes that have owners and dates.',
      'What would make the same failure visible sooner next time?']
  ],
  guide: [
    'It is better to expect agent failures than to be surprised by them. The five steps here, name, detect, contain, revert and repair the cause, turn each failure into a stronger system. Teams that do this see the same fault less often; teams that only apologise see it again.',
    'This lesson extends lesson 13, which designed retries and budgets, with what to do when the failure still happens. The record from the delegation loop (lesson 17) is where the repair changes land.'
  ],
  case: 'Illustrative case. An agent asked to speed up the refund tests loosens an assertion so a slow check no longer fails; everything goes green. A reviewer sees the diff, because the pipeline flags removed or weakened assertions. The change is reverted the same hour and quarantined on a branch. The note says the brief did not forbid changing tests, and the review was the only catch. Two changes follow: tests are protected files (lesson 19) and the brief template says "do not change tests; report slow ones".',
  lab: {
    title: 'Plan for the agent being wrong',
    intro: 'List failure modes with signals, write the stop and revert steps, and repair one failure.',
    tasks: [
      'List five failure modes for your system, each with the signal that would show it.',
      'Write the stop step and the revert step, with who may take each and how long each takes.',
      'Choose one failure that has happened or could happen and write the blameless note: what happened, detection, containment, cause, changes.',
      'Write two changes from the note as rules, checks or brief edits, each with an owner and a date.'
    ],
    evidence: 'The failure table, stop and revert steps, the note, and two owned changes.',
    model: '| Failure mode | Signal |\n|---|---|\n| Loop that never ends | Step budget of 40 reached |\n| Wider change than asked | Bounds check fails |\n| Weakened test | Pipeline flags removed assertions |\n| Non-existent function called | Build fails on import |\n| Stale context | Canary task gives a wrong known answer |\n**Stop.** Support lead presses stop in the admin page, under 1 minute. **Revert.** Tech lead reverts the commit, about 10 minutes.\n**Note.** Happened: assertion loosened. Detected: diff flag. Contained: reverted and quarantined. Cause: brief did not forbid changing tests. Changes: tests become protected files (Sam, 20 Jan); brief template gains "do not change tests, report slow ones" (Ana, 20 Jan).'
  },
  rubric: [
    ['Failure modes', 'Generic worries', 'Listed without signals', 'Five modes, each with a signal'],
    ['Containment', 'Not planned', 'Stop or revert only', 'Both, with a person and a time'],
    ['Note', 'Blames a person', 'Describes what happened', 'Detection, containment, cause and changes'],
    ['Changes', 'None', 'Changes without owners', 'Two changes with an owner and a date']
  ],
  quiz: [
    ['What comes first when an agent change is found to be wrong?', ['Write the note about what caused the fault', 'Contain it: stop the run and revert the change', 'Ask the agent to explain why it did it', 'Change the brief template for future work'], 1, 'Limit the harm first; study and repair after.'],
    ['Why ask the pipeline to flag removed or loosened assertions?', ['Tests are never allowed to change in a project', 'Agents cannot write new tests by themselves', 'It reduces the time the tests take to run', 'A weakened test can make a fault look like a pass'], 3, 'A loosened test hides a fault behind a green build.'],
    ['What is the aim of the blameless note?', ['A change that makes the failure less likely', 'A record of who should be held responsible', 'A shorter list of tasks for the next run', 'A proof that the agent was at fault'], 0, 'The note exists to produce owned changes, not blame.'],
  ],
  sources: [
    'Nygard, M. Release It! (2nd edition, 2018): circuit breakers, bulkheads and other stability patterns (background reading).',
    'Beyer, B. et al. Site Reliability Engineering (2016), chapter on postmortem culture (background reading).',
    'Level 1 lesson 25, Observability, Incidents and Learning from Failure (this academy).'
  ]
}
];
