// Level 3, lessons 21-26: verification of agent-built code, and secure design. Appended after lesson 20 so lesson numbers 1 to 20 do not change.
// Original text. Methods named here (consumer-driven contracts, characterization tests, mutation testing, STRIDE, Shostack's four questions, least privilege)
// are long-established; no study results are claimed. "Comprehension debt" is used as this course's working term and is defined in the lesson.
export default [
{
  n: 21, title: 'Test Strategy for Agent-Built Code',
  lead: 'When an agent writes the code, the tests carry the trust. You will choose tests by risk, write the checks that define done before the code exists, and record what is not tested.',
  slides: [
    ['Tests carry the trust', 'Explain why more generated code raises the value of well-chosen tests.',
      'Generated code arrives faster than anyone can read it, so the checks decide how far you can trust it.',
      'A person reads a change line by line. Nobody can do that for every change an agent produces in an afternoon. What remains is what the code is checked against: tests, contracts, types and rules. If an agent writes the code and its own tests in one session, the tests can repeat the code\u2019s mistaken idea of what is right.',
      'List the five behaviours of your system that would hurt most if they were wrong.',
      'Which of your five behaviours has no check that a person wrote?'],
    ['Choose tests by risk', 'Match the kind of test to the kind of risk.',
      'Put many cheap tests where logic is dense, a few tests at each boundary, and very few end-to-end tests.',
      'Rules and calculations suit fast unit tests. A boundary between two blocks suits a contract test (lesson 22). A whole journey, such as placing and paying for an order, suits one or two end-to-end tests that cover the money path. Slow, broad tests catch real faults but break often, so keep them few and keep them for what matters most.',
      'For each of your five behaviours, name the cheapest test that would catch it.',
      'Why is a suite of hundreds of end-to-end tests a poor answer to every risk?'],
    ['Write the check first', 'Define done with checks a person wrote before the agent starts.',
      'A check written before the code defines done; a check written after the code describes it.',
      'Take a scenario from your quality record, such as 95% of confirmations within 2 seconds, and write the example inputs and expected results yourself. Give them to the agent with the task. The agent must make them pass and may add tests, but it may not change yours. Review any change to your checks as carefully as a change to the code.',
      'Write three examples with inputs and expected results for the next task you will delegate.',
      'What stops an agent from editing a test until it passes?'],
    ['Say what passing means', 'Record what is covered and what is not.',
      'A green build means the checks passed, not that the system is right; write down the gaps.',
      'Coverage numbers show which lines ran, not whether anything was asserted about them. Keep a short list beside the suite: what is checked, by which test, and what is known not to be checked, such as rare timeouts or peak load. A reader of that list can decide whether green is enough for this release.',
      'Add a "not covered" list to your test notes, with at least three items and an owner for each.',
      'What does a green build tell you, and what does it not?']
  ],
  guide: [
    'Tests were always how a team earned trust in code it could not fully read. Agents widen that gap, because they write more code than a person can review closely. The answer is not more tests everywhere. It is the right few tests for each risk, written or reviewed by a person, with the gaps written down.',
    'Treat tests the way you treat decisions in this level: each one should trace to a scenario or a risk. A test that traces to nothing is a cost. A scenario with no test is a wish. The traceability from lessons 1 to 20 gives you the list of what to check; this lesson turns it into a strategy.',
    'Where this sits in the ladder. Level 1 lesson 17 introduced testing basics. This lesson chooses tests for a system built with agents. Lessons 22 and 23 add contract and frozen-behaviour tests and ways to check the tests themselves. Level 4 builds controls that run these checks automatically.'
  ],
  case: 'Illustrative case. A small ordering system lets an agent add a discount feature. The agent writes the code and twelve tests, all green. In production, a 100% discount code makes the total negative and a refund is issued. The tests all used discounts under 50%, copied from the agent\u2019s own examples. The team now writes three boundary examples for every money rule before any delegation (0%, exactly 100%, and over 100%), and keeps a "not covered" list that names refunds as unchecked.',
  lab: {
    title: 'Write a test strategy for your next delegated task',
    intro: 'Choose tests by risk, write the checks that define done, and record the gaps.',
    tasks: [
      'List five behaviours that would hurt most if wrong, each linked to a scenario or risk in your record.',
      'For each, name the cheapest test that would catch it and where it runs.',
      'Write the checks for one task before delegating it: at least three examples, including a boundary, with expected results.',
      'Write the "not covered" list for the release, with an owner for each item.'
    ],
    evidence: 'The five behaviours with their tests, the pre-written examples, and the not-covered list with owners.',
    model: '| Behaviour | Scenario | Cheapest test | Runs |\n|---|---|---|---|\n| Total is never negative | Q8 money rules | Unit, boundary values | Every commit |\n| One order per client key | Contract | Contract test | Every commit |\n| Confirmation within 2 s at peak | Q1 | Load test, nightly | Nightly |\n**Examples before delegating (discount).** 0% gives the full price; exactly 100% gives 0.00, not negative; 101% is rejected with an error.\n**Not covered.** Refund flow (owner: Sam, by 15 Feb); provider timeouts (owner: Ana, accepted until the Q2 review).'
  },
  rubric: [
    ['Risk link', 'Tests listed with no reason', 'Some linked to scenarios', 'Every test traces to a scenario or risk'],
    ['Written first', 'Examples written after the code', 'Examples without boundaries', 'Examples with boundaries written before delegating'],
    ['Cheapest test', 'End-to-end for everything', 'A test named but not placed', 'Cheapest adequate test, where it runs'],
    ['Gaps', 'None listed', 'Listed without owners', 'Listed with owners and dates']
  ],
  quiz: [
    ['Why do tests matter more when an agent writes the code?', ['A person cannot read every change, so the checks decide the trust', 'Agents write code that never compiles at the first try', 'Tests make the generated code run faster in the end', 'The architecture template asks for tests in every section'], 0, 'When review cannot cover every line, checks carry the trust.'],
    ['An agent writes both the code and its tests in one session. What is the main risk?', ['The tests will take too long to run each time', 'The tests may repeat the same wrong idea as the code', 'The tests will use a different language than the code', 'The tests will be too short to read in a review'], 1, 'Tests from the same source can share the same mistake.'],
    ['Where do many fast unit tests fit best?', ['At the edge between two teams or two services', 'On the whole journey from the screen to the bank', 'Where rules and calculations are dense', 'Only after the system is already in production'], 2, 'Dense logic is cheap and quick to test in small pieces.'],
    ['What does the "not covered" list do?', ['It lets a reader judge whether green is enough', 'It removes the need for any further tests later', 'It raises the coverage number shown on the report', 'It replaces the scenarios in the quality record'], 0, 'It states the gaps so a release decision is informed.'],
    ['Why should a person write the examples before delegating?', ['Agents cannot read examples in a task description', 'Examples written afterwards describe the code instead', 'A person is always faster than an agent at writing', 'The examples are needed for the lab health check'], 1, 'A check written first defines done; one written afterwards copies the code.'],
  ],
  sources: [
    'Fowler, M. The Practical Test Pyramid. martinfowler.com/articles/practical-test-pyramid.html',
    'Level 1 lesson 17, Software Testing and Verification Basics (this academy).'
  ]
},
{
  n: 22, title: 'Contract Tests and Frozen-Behaviour Tests',
  lead: 'Two kinds of test protect what must not change by accident. A contract test guards a boundary between blocks; a frozen-behaviour test records what the code does today so any change shows up as a difference you can read.',
  slides: [
    ['A contract test guards a boundary', 'Explain what a contract test checks and who owns it.',
      'A contract test checks that a provider still gives a consumer what the consumer relies on.',
      'In lesson 13 you wrote the contract for a boundary. A contract test turns it into a check that runs on every change. In the consumer-driven style, each consumer records the requests it makes and the responses it needs, and the provider\u2019s build replays them. If an agent changes the provider and drops a field a consumer uses, the provider\u2019s build fails before release.',
      'Pick one boundary and write down three things its consumer relies on.',
      'Who should own the contract test for the boundary you picked?'],
    ['A frozen-behaviour test records today', 'Explain what a golden (frozen-behaviour) test is for.',
      'A frozen-behaviour test stores what the code does now and fails on any difference, right or wrong.',
      'Michael Feathers calls tests like these characterization tests: you do not decide what is correct, you record what the code does so you notice a change. Run the code on fixed inputs, save the outputs, and compare on every build. They are most useful before a refactor or before you let an agent change code nobody fully understands.',
      'Choose one calculation or report whose output must not change, and list five fixed inputs for it.',
      'Why is a frozen-behaviour test safe to write before you understand the code?'],
    ['Keep them honest', 'Keep frozen-behaviour tests small, deterministic and reviewed.',
      'A frozen test that is updated without reading the difference stops protecting anything.',
      'Make inputs fixed and outputs stable: no clocks, random numbers or machine paths in the stored result. Keep each frozen case small enough to read. When one fails, read the difference and decide: a real fault, or a wanted change. Only then update the stored file, in its own commit with a reason.',
      'Write the rule for your team: who may update a frozen file, and what the commit must say.',
      'What should you do first when a frozen-behaviour test fails?'],
    ['Which one, when', 'Choose between a contract test and a frozen-behaviour test.',
      'Use a contract test where two blocks meet; use a frozen-behaviour test for behaviour you must not change.',
      'A contract test says what the boundary promises, and it can fail for reasons the consumer cares about. A frozen test says nothing about what is right, only what is the same. Use contract tests at the seams you defined in lesson 12, and frozen tests around the few calculations or outputs whose exact result matters, such as prices, tax and exports.',
      'Mark each boundary and each critical output in your record with the test kind that guards it.',
      'Name one thing a contract test misses that a frozen test catches, and the reverse.']
  ],
  guide: [
    'Both tests exist to catch change that nobody meant. Agents make unintended change more likely, because they edit across files without the memory of why something was done. A contract test protects the promise between blocks. A frozen-behaviour test protects an exact result. Together they cover much of what review would otherwise have to catch by eye.',
    'Frozen tests have a known failure: they are updated automatically when they fail, and then protect nothing. The remedy is a team rule that a changed frozen file needs a reason in the commit and a second reader. This is the same discipline as for decision records in lesson 11.',
    'Where this sits in the ladder. Lesson 13 defined contracts and lesson 15 introduced fitness functions; these tests are the practical checks behind them. Level 4 lessons on controls run them in the delivery pipeline.'
  ],
  case: 'Illustrative case. A pricing function has grown over five years and nobody is sure of every rule. Before an agent is asked to simplify it, the team runs the function on 200 saved baskets and stores the totals. After the agent\u2019s change, three totals differ by one cent: a rounding rule had been moved. The team reads the three differences, decides two are faults and one is a wanted fix, repairs the code, and updates one stored total in its own commit with the reason.',
  lab: {
    title: 'Guard one boundary and one critical output',
    intro: 'Write a contract test for a boundary and a frozen-behaviour test for an output that must not change.',
    tasks: [
      'Pick a boundary from your record and write three consumer expectations as examples: request, response and what must not change.',
      'Say where the contract test runs and who is told when it fails.',
      'Pick a critical output and list five fixed inputs with the stored results. Say how you keep them free of dates and random values.',
      'Write the update rule for the stored results: who may change them, and what the commit must contain.'
    ],
    evidence: 'Three consumer expectations, where the test runs, five fixed inputs with results, and the update rule.',
    model: '**Boundary.** Orders to Payments. Expectations: a charge request with clientOrderId returns status "ok" and a receipt id; a repeated clientOrderId returns the same receipt, not a second charge; unknown fields are ignored.\n**Runs** in the Payments build on every commit; failure notifies the Payments owner and the Orders owner.\n**Frozen output.** Order total. Inputs: empty basket, one item, ten items with a 10% code, 100% code, tax-exempt customer. Stored totals use a fixed tax table, no dates.\n**Update rule.** Only a maintainer changes a stored file, in a commit of its own that quotes the difference and says why it is right; a second person approves.'
  },
  rubric: [
    ['Consumer needs', 'Provider fields listed', 'Expectations without examples', 'Examples from the consumer\u2019s point of view'],
    ['Where it runs', 'Not stated', 'Runs somewhere', 'Runs on every change, with owners told'],
    ['Stable inputs', 'Dates or random values in the result', 'Mostly fixed', 'Fixed inputs and stable stored results'],
    ['Update rule', 'None', 'Anyone may update', 'Named maintainers, reason in the commit, second reader']
  ],
  quiz: [
    ['What does a consumer-driven contract test check?', ['That the provider still gives what the consumer relies on', 'That the consumer screen looks the same as before', 'That the database has the same tables as before', 'That the build finishes within the agreed time'], 0, 'It guards what the consumer depends on at the boundary.'],
    ['What does a frozen-behaviour test record?', ['What the requirements say the output should be', 'What the code outputs today for fixed inputs', 'What the users said they preferred last year', 'What the previous version of the plan listed'], 1, 'It stores current behaviour so any difference is visible.'],
    ['A frozen-behaviour test fails after an agent changes the code. What comes first?', ['Update the stored result so the build passes again', 'Delete the test because the code has changed now', 'Read the difference and decide if it is right', 'Ask the agent to rerun the build until it passes'], 2, 'The value is in reading the difference before accepting it.'],
    ['Why keep dates and random values out of a frozen result?', ['They make the stored file larger than needed', 'The tools cannot read dates in stored files', 'They are not allowed by the contract template', 'They change on every run and cause false failures'], 3, 'Unstable values make the test fail for no real reason.'],
    ['Where is a contract test the better choice?', ['At a seam where two blocks or teams meet', 'Around any code that nobody can explain well', 'Inside a single function with dense rules', 'Only at the very end of a release'], 0, 'Contract tests belong at the seams you defined.'],
  ],
  sources: [
    'Feathers, M. Working Effectively with Legacy Code (2004), on characterization tests.',
    'Pact documentation, consumer-driven contract testing. docs.pact.io'
  ]
},
{
  n: 23, title: 'Testing Your Tests',
  lead: 'A green suite can be empty. You will plant defects on purpose, check that the suite catches them, and use a negative control so that a pass means something.',
  slides: [
    ['A pass can mean nothing', 'Explain why a passing suite does not prove it can catch faults.',
      'A test suite is only useful if it fails when the code is wrong; passing alone proves nothing.',
      'A test with no assertion passes. A test that checks the wrong value passes. A test of code that never runs in production passes. Agents can write suites that look thorough and assert little, because the easiest way to make a test pass is to assert less. The question to ask of any suite is: what would make this fail?',
      'Open one test in your suite and name one change to the code that would make it fail.',
      'Why can a suite with high coverage still miss a serious fault?'],
    ['Plant a defect on purpose', 'Seed a defect and check that the suite catches it.',
      'If you break the code on purpose and nothing fails, the suite has a hole there.',
      'Pick a rule that matters, such as "a total is never negative". Change the code so the rule is broken: flip a comparison, remove a check, return early. Run the suite. If it fails, good. If it stays green, you have found a gap: write the missing test, then restore the code. Keep a note of each planted defect and whether it was caught.',
      'Plant three defects in one important module and record whether each was caught.',
      'What do you do when a planted defect is not caught?'],
    ['Let a tool plant them', 'Explain mutation testing and where to use it.',
      'Mutation tools make many small deliberate changes for you and report which ones the tests missed.',
      'Tools such as Stryker (JavaScript and others) and PIT (Java) change operators, constants and conditions one at a time, rerun the tests and report survivors, the changes that no test noticed. They are slow, so run them on the modules that matter most, such as money or access rules, and on a schedule rather than on every commit.',
      'Choose the one module where a missed fault would cost most, and decide when a mutation run would happen.',
      'Why are survivors more useful to read than a coverage percentage?'],
    ['Use negative controls', 'Add checks that should fail, and confirm that they do.',
      'A negative control is a check you expect to fail; if it passes, the checking itself is broken.',
      'Keep a small set of deliberately wrong inputs or a known-bad branch that must be rejected, such as a malformed order or a forbidden import. Run them regularly. When one unexpectedly passes, your validation or your rule check has stopped working. Record faults that escape to production too, and for each, add the test that would have caught it.',
      'Write two negative controls for your system and say how often they run.',
      'What does it tell you if a negative control suddenly passes?']
  ],
  guide: [
    'This lesson is about trust in the checks themselves. Lesson 21 chose tests by risk and lesson 22 added contract and frozen tests. All of them can be present and still miss the fault, because nothing so far asked whether they would fail when they should.',
    'Planting a defect is the cheapest method and needs no tools: one change, one run, one note. Mutation testing automates the same idea. Neither replaces thinking about what matters. Use them where a missed fault is expensive, and record what you learn as risks and tests, in the same record as everything else.',
    'Where this sits in the ladder. Lesson 15 introduced fitness functions; negative controls apply to them as well. Level 4 lessons on controls ask you to prove that a control works before you rely on it, and the habit starts here.'
  ],
  case: 'Illustrative case. An agent adds a validation that rejects orders with no items. The suite passes. A reviewer plants a defect, changing "no items" to "no items and no note", and the suite still passes, because the only test sends an order that is empty in every way. A second test with one item and no note is added and now fails on the planted defect. The reviewer restores the code. A mutation run on the orders module the next week lists four more survivors, and two become tests.',
  lab: {
    title: 'Plant defects and add a negative control',
    intro: 'Check that your most important tests would fail when the code is wrong.',
    tasks: [
      'Choose a rule that matters and plant three different defects in the code that implements it, in a copy or a branch.',
      'Run the suite after each one and record whether it failed. Write a new test for each one that was not caught.',
      'Choose the module for a mutation run and say when it will run and who reads the survivors.',
      'Write two negative controls and say how often each runs and what a surprise pass would mean.'
    ],
    evidence: 'A table of planted defects and results, the new tests, the mutation plan, and two negative controls.',
    model: '**Rule.** A total is never negative.\n| # | Planted defect | Caught? | New test |\n|---|---|---|---|\n| 1 | Discount capped at 110% not 100% | No | 100% and 101% codes |\n| 2 | Tax added before discount | Yes | none |\n| 3 | Return early on empty basket | No | Empty basket returns 0.00 |\n**Mutation run.** Orders pricing, weekly on Sunday, survivors read by the pricing owner.\n**Negative controls.** (1) A malformed order must be rejected, nightly; a pass means validation is off. (2) A test file that imports a data module from the UI must fail the import rule, on every commit; a pass means the rule check is not running.'
  },
  rubric: [
    ['Planted defects', 'None', 'One, trivial', 'Three different, in a rule that matters'],
    ['Response to misses', 'Ignored', 'Noted', 'A new test for each, then code restored'],
    ['Mutation plan', 'None', 'Tool named', 'Module, schedule and reader named'],
    ['Negative controls', 'None', 'One, no frequency', 'Two, with frequency and what a pass means']
  ],
  quiz: [
    ['What is the key question to ask of a passing suite?', ['How long does the run take to finish', 'How many lines of code does it cover', 'What change would make this test fail', 'Who wrote each of the tests in it'], 2, 'A test is useful only if it can fail when the code is wrong.'],
    ['You plant a defect and the suite stays green. What does that show?', ['The defect was too small to matter for users', 'The suite has a gap for that rule', 'The code under test is already correct', 'The build tool is not running the tests'], 1, 'A missed planted defect points to a missing test.'],
    ['What does a mutation testing tool report?', ['Changes it made that no test noticed', 'Lines of code that are never executed', 'Tests that take longest to run each time', 'Dependencies that are out of date now'], 0, 'Survivors are small changes the tests did not catch.'],
    ['Why run mutation tests on a schedule rather than every commit?', ['They only work on code that has no recent changes', 'They are slow, so they suit the modules that matter most', 'The tools refuse to run during the working day', 'Commits are too small to be changed by the tool'], 1, 'They are slow, so aim them at costly risks and run them periodically.'],
    ['A negative control that should fail suddenly passes. What should you suspect?', ['The checking mechanism itself has stopped working', 'The system has become more secure overnight', 'The test data has grown larger than before', 'The team has fixed all the known problems'], 0, 'An expected failure that passes means the check is not checking.'],
  ],
  sources: [
    'Stryker Mutator documentation. stryker-mutator.io',
    'PIT mutation testing documentation. pitest.org'
  ]
},
{
  n: 24, title: 'Reviewing Generated Code',
  lead: 'Reviewing a change you did not write, and a machine did, takes a different habit. You will review intent before the diff, look for the faults generated code tends to have, and decide who is accountable.',
  slides: [
    ['Review intent first', 'Start a review from what the change was meant to do.',
      'Read the brief and the checks before the diff, so you review against intent and not against the code.',
      'Generated code reads well, which makes it easy to approve by skimming. Start with the task description, the examples and the tests the person wrote (lesson 21). Ask whether the change does that and no more. Only then read the code, looking for the places where it could satisfy the tests and still be wrong.',
      'Write the intent of your next review in two sentences before opening the diff.',
      'Why is a well-written diff not evidence that the change is right?'],
    ['Where generated code goes wrong', 'Name the faults to look for in generated changes.',
      'Generated code tends to be plausible: right in the common case, wrong at the edges, and larger than needed.',
      'Look for: calls to functions or options that do not exist; edge cases skipped (empty, huge, concurrent, time zones); the same logic copied into several places; extra files or features nobody asked for; error handling that hides failures; new dependencies; tests that assert almost nothing. These are tendencies, not rules: check each change on its own.',
      'Review one recent generated change and tick which of the seven faults appear.',
      'Which of the seven would your current tests be least likely to catch?'],
    ['Check it against your rules', 'Use the record as a review checklist.',
      'Your own decisions and rules are the best checklist: does the change respect them?',
      'For each change ask: does it cross a boundary from lesson 12 or the rules you wrote in lesson 20? Does it add a dependency or a permission? Does it handle the error paths in the scenarios? Does the data stay with its owner (lesson 14)? Let automated checks answer what they can, and spend your own attention on what they cannot.',
      'Turn your record into six review questions and put them in the review template.',
      'Which review question should be an automated check instead?'],
    ['Own what you approve', 'Make approval mean understanding.',
      'Approving a change means you can explain it; if you cannot, send it back or shrink it.',
      'Keep changes small enough to review in one sitting. Reject a change you cannot explain, however green. Record who approved it. When an agent produced the change, the person who delegated and the person who approved are accountable, not the agent. Writing that rule down avoids arguments after an incident.',
      'Set a size limit for changes and write the approval rule in your team notes.',
      'What should a reviewer do with a change they cannot explain?']
  ],
  guide: [
    'Code review was designed for changes written by colleagues who share the team\u2019s context. A generated change comes without that context and often with more volume. The same practice can work, but the reviewer has to bring the context: the intent, the rules and the risks, and has to be willing to say that something is too big to review.',
    'Do not review everything by eye. Let tests, contracts and rule checks answer the questions they can, and use your attention where only a person can judge: whether the change fits the design, whether the names and structure will make sense to the next reader, and whether it needed to be written at all.',
    'Where this sits in the ladder. Level 1 lesson 22 covered review practice in general. This lesson applies it to generated changes. Lesson 25 follows the cost of approving what nobody understands, and Level 4 adds review controls that run in the pipeline.'
  ],
  case: 'Illustrative case. An agent returns a 600-line change for "add reminder texts". It passes all tests. The reviewer reads the intent first, then notices the change adds a new SMS library, a second copy of the phone number cleanup and a settings screen nobody asked for. The reviewer sends it back with three instructions: use the approved provider adapter, reuse the existing cleanup, remove the screen. The resubmitted change is 90 lines, and the reviewer can explain every one.',
  lab: {
    title: 'Review one generated change against your record',
    intro: 'Review a generated change using intent, known faults and your own rules.',
    tasks: [
      'Write the intent of the change in two sentences, before reading the code.',
      'Review it against the seven faults and note which appear, with the file and line.',
      'Write six review questions from your record, and answer each for this change.',
      'Write your size limit and your approval rule, and give your verdict: approve, change or reject, with the reason.'
    ],
    evidence: 'The intent, the fault list with locations, six questions with answers, the approval rule and the verdict.',
    model: '**Intent.** Send one reminder text 10 minutes before pickup; no new screens.\n**Faults found.** New SMS library (file sms/client.js); duplicate phone cleanup (lines 40 to 62); unrequested settings screen; error from the provider is caught and ignored (line 88).\n**Questions.** Boundary respected? No, provider called from Orders. Rules? Violates ADR-002. New dependency? Yes. Errors handled? Silent. Data owner? Yes. Tests assert something? One test asserts only "no exception".\n**Rule.** Changes over 200 lines are split; the approver must be able to explain every file; the delegator and the approver are both named.\n**Verdict.** Change: use the provider adapter, reuse the cleanup, remove the screen, surface the error.'
  },
  rubric: [
    ['Intent', 'Started with the diff', 'Intent written after reading', 'Intent written first, in two sentences'],
    ['Fault search', 'Skimmed', 'Some faults named', 'Faults named with locations'],
    ['Record as checklist', 'Not used', 'Questions without answers', 'Six questions answered for this change'],
    ['Accountability', 'Not stated', 'Approver named', 'Delegator and approver named, size limit and explain rule set']
  ],
  quiz: [
    ['Why start a review with the intent and the checks?', ['Reading the code first takes longer than reading the intent', 'Generated code reads well and can mislead a skimmer', 'The diff cannot be opened until the tests have run', 'The intent is always shorter than the code itself'], 1, 'Reviewing against intent avoids approving plausible but wrong code.'],
    ['Which is a typical fault in generated code?', ['A call to a function or option that does not exist', 'A comment that explains the logic in too much detail', 'A file name that is too long for the file system', 'A test suite that is slower than it should be'], 0, 'Plausible calls to things that do not exist are a known tendency.'],
    ['What is the best use of automated checks in a review?', ['They remove the need for a person to approve changes', 'They answer routine questions so attention goes to judgement', 'They make the changes smaller before the review begins', 'They decide who is accountable for an approved change'], 1, 'Automation handles the checkable parts; people handle judgement.'],
    ['What does approving a change mean?', ['The tests passed on the machine of the author', 'The reviewer has read the title of the change', 'The reviewer can explain the change and accepts it', 'The agent has agreed that the change is complete'], 2, 'Approval is a statement of understanding and accountability.'],
    ['A generated change is too large to review in one sitting. What should you do?', ['Approve it because the tests are all green now', 'Ask the agent to approve its own change instead', 'Skim the files that look most important first', 'Ask for it to be split into smaller changes'], 3, 'A change you cannot explain should be made smaller.'],
  ],
  sources: [
    'Winters, T., Manshreck, T., Wright, H. Software Engineering at Google (2020), chapter on code review. abseil.io/resources/swe-book',
    'Level 1 lesson 22, Code Review and Quality Practices (this academy).'
  ]
},
{
  n: 25, title: 'Comprehension Debt: Measuring It and Paying It Down',
  lead: 'Code that works but that nobody on the team can explain is a debt. You will define it, measure it with a simple explain-back test, and set a plan to pay it down.',
  slides: [
    ['Working code nobody can explain', 'Define comprehension debt and say why agents increase it.',
      'Comprehension debt is the gap between the code that exists and the code the team can explain.',
      'This course uses the term for code that runs and passes its checks, but that no one on the team could explain or safely change. It is not a standard term. Technical debt (lesson 18) is a cost in the code; comprehension debt is a cost in people\u2019s heads. Agents can add code far faster than a team can come to understand it, so the gap can grow unseen.',
      'Name one part of your system that only one person, or nobody, could explain today.',
      'Why can a system with no technical debt still have comprehension debt?'],
    ['Programs live in people', 'Connect comprehension debt to the theory a team holds.',
      'Peter Naur argued that a program is more than its text: it is the theory its builders hold of why it is shaped as it is.',
      'In "Programming as Theory Building" (1985), Naur said the people who built a program hold knowledge that cannot be fully written down, and that without them the program is hard to change safely. The idea fits agent work: if the code came from an agent, the team may never have held the theory, only the result.',
      'Write the theory of one module in three sentences: what it is for, why it is shaped this way, what must not change.',
      'Who in your team could say that for each module, and who could not?'],
    ['Measure with explain-back', 'Run a simple explain-back test and score it.',
      'Ask someone who did not write a change to explain it in five minutes, and score the answer.',
      'Pick five recent changes at random, including generated ones. For each, ask a team member who did not write or approve it to explain what it does, why, and what would break it. Score 0 (cannot), 1 (partly) or 2 (clearly). The share of changes scoring 2, and the number of modules with no one who scores 2, are your measures. Repeat monthly and watch the trend.',
      'Run the test on three changes this week and record the scores and the modules.',
      'Why choose the person who did not write the change?'],
    ['Pay it down', 'Choose actions that reduce the gap.',
      'Pay down comprehension debt by sharing understanding, shrinking code and refusing to merge what nobody can explain.',
      'Options: a short walkthrough of each generated module by someone who then owns it; a named owner for every module; tests and decision records written as explanations; deleting code that nothing needs; and a merge rule that at least one person other than the author can explain the change. Record the debt like other debt: item, cost, plan and date.',
      'Choose two actions and write the date by which the first module will have two people who can explain it.',
      'Which action removes debt, and which only slows new debt?']
  ],
  guide: [
    'Teams have always had parts of a system that only one person understood. Agents make this the normal case rather than the exception, because a change can reach a team in minutes and take days to understand. Left alone, the debt shows itself at the worst time: during an incident, when nobody can say how a part works.',
    'The measure here is deliberately simple. It is an audit of understanding, not a performance review of people, and it should be run that way. Use it to decide where to spend walkthrough time and where to simplify, and report the trend to whoever decides how much to delegate.',
    'Where this sits in the ladder. Lesson 18 covered technical debt in numbers; this lesson adds a second kind. Lesson 24 made approval mean understanding; this lesson measures how well that holds. Level 4 lessons on governing agent work depend on this measure to set how much autonomy is safe.'
  ],
  case: 'Illustrative case. After six months of heavy agent use, a team runs the explain-back test on ten changes. Four score 2, four score 1 and two score 0, and the two zeros are both in the billing module, written almost entirely by agents. The team names two owners for billing, holds a walkthrough, deletes a duplicate module nobody needed, and adds the rule that a billing change needs a second person who can explain it. Three months later, seven of ten score 2.',
  lab: {
    title: 'Measure comprehension debt and plan to pay it down',
    intro: 'Run the explain-back test and choose actions with dates and owners.',
    tasks: [
      'Choose five recent changes, at least two generated, and run the explain-back test with someone who did not write them. Record the scores.',
      'List the modules with no person who scores 2, and write the three-sentence theory for the most important one.',
      'Choose two actions to reduce the gap, with an owner and a date for each.',
      'Write the merge rule and the date of the next measurement.'
    ],
    evidence: 'Five scored changes, the uncovered modules, the three-sentence theory, two actions with owners and dates, and the merge rule.',
    model: '| Change | Generated | Explainer | Score |\n|---|---|---|---|\n| Retry logic | Yes | Ana | 2 |\n| Billing export | Yes | Sam | 0 |\n| Reminder text | Yes | Ana | 1 |\n| Menu filter | No | Sam | 2 |\n| Invoice totals | Yes | Ana | 1 |\n**No one scores 2:** billing export. **Theory.** It builds the monthly file the accountant uses; it is shaped as one row per order line because the accountant sorts by item; it must keep the column order.\n**Actions.** Walkthrough of billing by Sam on 12 Jan, then Sam owns it. Delete the unused second export by 19 Jan (Ana).\n**Merge rule.** A second person who can explain the change must approve it. Next measurement: 1 March.'
  },
  rubric: [
    ['Test run', 'Not run', 'Run on changes the explainer wrote', 'Run on five changes by someone who did not write them'],
    ['Scoring', 'No scores', 'Scores without reasons', 'Scores with the modules that have no clear owner'],
    ['Theory', 'Description of the code', 'Purpose only', 'Purpose, shape and what must not change'],
    ['Plan', 'None', 'Actions without dates', 'Actions with owners, dates and a merge rule']
  ],
  quiz: [
    ['How does this course define comprehension debt?', ['Code that runs but the team could not explain or safely change', 'The time it takes to compile the largest part of a system', 'The number of comments missing from the source files', 'Code that was copied from another project by mistake'], 0, 'It is the gap between the code that exists and what the team understands.'],
    ['Why can agents increase comprehension debt?', ['They write code that cannot be compiled by a person', 'They add code faster than a team can learn it', 'They remove all of the comments from the code', 'They only work on the parts nobody owns now'], 1, 'The speed of addition outpaces the speed of understanding.'],
    ['What did Naur argue a program is, beyond its text?', ['A set of tests that describe how it behaves', 'A contract between a team and its customers', 'The theory its builders hold about why it is shaped so', 'A list of the decisions that were once recorded'], 2, 'He described the program as a theory held by its builders.'],
    ['Why use someone who did not write the change in an explain-back test?', ['They have more free time than the author does', 'They will always give a lower score than the author', 'The author is not allowed to speak in the review', 'It shows what the team can explain without the author'], 3, 'The test is about what the team knows, not the author.'],
    ['Which action actually removes comprehension debt?', ['A walkthrough that gives a second person ownership', 'A longer list of coding rules in the repository', 'A faster agent that writes more of the code', 'A bigger test suite for the same modules'], 0, 'Sharing understanding and owning the module reduces the gap.'],
  ],
  sources: [
    'Naur, P. Programming as Theory Building. Microprocessing and Microprogramming 15 (1985), 253 to 261.',
    'Level 3 lesson 18, Risks and Technical Debt (this academy).'
  ]
},
{
  n: 26, title: 'Threat Modelling, Least Privilege and Trust Boundaries',
  lead: 'Security can be designed in early with a small set of habits. You will draw trust boundaries, ask four questions about threats, and give every person and agent only the access the work needs.',
  slides: [
    ['Four questions', 'Run a short threat model with four questions.',
      'Ask what you are building, what can go wrong, what you will do about it, and whether you did enough.',
      'Adam Shostack\u2019s four questions fit on one page and can be run in an hour with the design diagram. They work because they keep the session on the design, not on tools. Write the answers in your record: the diagram, a list of threats, a response for each and a check that the response works.',
      'Run the four questions on one flow from your record, and write one line for each.',
      'Why start from the diagram and not from a list of attacks?'],
    ['Trust boundaries', 'Mark where trust changes on a diagram.',
      'A trust boundary is a line where data or control passes between parts that do not trust each other equally.',
      'Mark the browser to server line, the server to database line, the line between your system and a provider, and the line between your system and an agent that has tools. Every crossing needs three things: who is calling, what they may do, and what you do with what they send. Untrusted input is checked at the crossing, not later.',
      'Mark every trust boundary on your context and building-block views.',
      'What three things does each crossing need?'],
    ['Least privilege', 'Give each actor only the access the task needs.',
      'Least privilege, a principle from Saltzer and Schroeder (1975), means every part gets the smallest access that lets it do its job.',
      'Apply it to people, services and agents. A service that sends reminders needs to read upcoming orders and send texts, not to edit orders. An agent working on a feature gets read access to the code, write access to one folder, and no production credentials. Use separate credentials for each, set to expire, and log what they do.',
      'Write the access list for one agent task: what it may read, write and call, and what it may never reach.',
      'What is the worst thing an agent with your current credentials could do by mistake?'],
    ['Threats become decisions', 'Turn threats into risks, decisions and checks.',
      'A threat you do not record, assign and check will be forgotten; record it like any other risk.',
      'List threats by category, for example with STRIDE: spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege. For each serious one write the response as a decision (lesson 8), name the owner as in lesson 16, and add a check such as a test or a rule that fails when the response is removed.',
      'Pick the three most serious threats and write response, owner and check for each.',
      'Which of your three responses has a check that would fail if it were removed?']
  ],
  guide: [
    'Threat modelling is a design activity, not an audit. It is cheapest when the design is still on a diagram, and it fits the record you have built: views, boundaries and risks are all there already. The new work is to mark where trust changes and to ask what could go wrong at each of those places.',
    'Agents make least privilege more pressing, not less. An agent with broad credentials can do broad damage from one wrong instruction, whether by mistake or because it was misled by text it read. Small, separate, expiring access and a log of what was done limit the harm and make it findable.',
    'Where this sits in the ladder. Lesson 5 set a security budget and Level 1 lesson 18 introduced secure basics. This lesson adds a repeatable method and the access rules for agents. The cybersecurity academy goes much further on threats and controls; this is the part an architect needs in the design record.'
  ],
  case: 'Illustrative case. A team draws trust boundaries on the ordering system and finds that the reminder service has full database access. Asked what could go wrong, they list that a flaw in the SMS library could let an attacker read every customer record. They give the service read-only access to one view with order times and phone numbers, record the decision, assign an owner, and add a check that fails if the service\u2019s database role gains write rights. A coding agent working on the menu page gets write access to the menu folder only and no production credentials.',
  lab: {
    title: 'Threat-model one flow and set least-privilege access',
    intro: 'Mark trust boundaries, ask the four questions, and write access rules for people and agents.',
    tasks: [
      'Draw or list the trust boundaries on one flow from your record, and for each crossing say who calls, what they may do and how input is checked.',
      'Answer the four questions for the flow, with at least five threats grouped by category.',
      'For the three most serious threats write the response, an owner and a check that would fail if the response were removed.',
      'Write the access list for one agent task and for one service: what each may read, write and call, how long the credentials last, and what is logged.'
    ],
    evidence: 'The boundaries with crossing rules, the four answers with five threats, three responses with owners and checks, and two access lists.',
    model: '**Flow.** Customer places an order. **Boundaries.** Browser to Orders (caller: customer session; may place and view own orders; input validated); Orders to Payments (service credential; may create a charge; response schema checked); Reminder service to database (read-only view).\n**Four questions.** Building: ordering flow. Can go wrong: spoofed session (S), changed price in the request (T), no record of who cancelled (R), customer list exposed through the SMS library (I), flood of orders (D), reminder service writes to orders (E). Doing: see below. Enough: reviewed 10 Feb.\n| Threat | Response | Owner | Check |\n|---|---|---|---|\n| Price changed in request | Price read from server only (ADR-009) | Ana | Test sends a different price and expects it ignored |\n| Reminder service writes | Read-only role on one view | Sam | Check fails if the role has write rights |\n| Flood of orders | Rate limit 30 a minute per client | Ana | Load test nightly |\n**Agent access.** Menu task: read repo; write only /menu; no production credentials; token expires in 4 hours; every command logged.'
  },
  rubric: [
    ['Boundaries', 'Not marked', 'Marked without crossing rules', 'Every crossing has caller, permission and input check'],
    ['Threats', 'A few worries', 'Listed without categories', 'Five or more, grouped by category'],
    ['Responses', 'None', 'Response without owner or check', 'Response, owner and a check that would fail'],
    ['Least privilege', 'Broad access', 'Narrower, not written down', 'Written lists with expiry and logging for service and agent']
  ],
  quiz: [
    ['What are the four threat-modelling questions about?', ['What we build, what can go wrong, what to do, and did it work', 'Who owns the code, who pays, who tests, and who deploys it', 'Which tool to buy, how much it costs, when, and from whom', 'Which attacks are most common, how old, how costly, and why'], 0, 'The four questions cover building, threats, responses and review.'],
    ['What is a trust boundary?', ['The folder that holds the most secret files', 'A place where data passes between parts trusted differently', 'The limit on how many users can sign in at once', 'The contract that covers the cloud provider'], 1, 'It is a line where trust changes, so crossings need checks.'],
    ['What does least privilege mean for an agent working on one feature?', ['It gets the same access as the person who started it', 'It gets read access only to the whole production system', 'It gets only the access the task needs, for a short time', 'It gets no access until the task has been approved'], 2, 'Give the smallest access that lets the task be done.'],
    ['Why record a threat response as a decision with an owner and a check?', ['Auditors require a decision for every kind of threat', 'The record then needs fewer pages for each of the sections', 'Responses are cheaper to implement when they are recorded', 'Otherwise it is forgotten or silently removed later on'], 3, 'An owner and a failing check keep the response in place.'],
    ['Where should untrusted input be checked?', ['At the crossing where it enters the system', 'In the database, once the data has been stored', 'In the report, just before it is shown to users', 'In the monthly review of the whole system design'], 0, 'Check input at the boundary, not later inside.'],
  ],
  sources: [
    'Shostack, A. Threat Modeling: Designing for Security (2014); the four-question frame is summarised at shostack.org.',
    'Saltzer, J. and Schroeder, M. The Protection of Information in Computer Systems. Proceedings of the IEEE 63(9), 1975.'
  ]
}
];
