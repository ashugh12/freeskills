# AI training work: map

## The map

### 1. See the work: What it is, and what it is not

- Know the kinds of work. Compare answers. Write rubrics. Mark pictures and clips. Build or repair code tasks. Build tasks for agents. Check numbers. Check work from your own field. Each asks for another person. No code: compare, rubrics, pictures, clips. Code: repositories, benchmarks, agent tasks. Your field: law, health, finance, languages, crafts.
  Do it: Read three listings. For each one, write the place, the pay and the one thing that you can already prove. 
  Sources: What the listings ask for, with links (https://github.com/ashugh12/ai-training-practice/blob/main/docs/JOBS.md); A standing listing for software engineers, Mercor (https://work.mercor.com/jobs/list_AAABl-0rxVm-06ywL49JVq3q/software-engineers)
- Learn the rules that end careers. They pay for your own judgement. Do not let an AI do the task, do not show project material to anybody, do not hide where you are, and write down only hours that you worked. Read the AI rule of each project. They differ. Never put project work into your portfolio. One person, one account, no VPN.
  Do it: Find the rule about AI tools on one platform. Write in one sentence what is allowed. 
  Sources: What you may say about a project, Mercor (https://talent.docs.mercor.com/policies/social-media); Account rules, Mercor (https://talent.docs.mercor.com/policies/account-security-conduct); Work safely, our page (https://github.com/ashugh12/ai-training-practice/blob/main/docs/SAFETY.md)
- Spot a scam in one minute. False recruiters use the names of real platforms. They write on WhatsApp, show quick money and then ask for a fee. Go to the site yourself, and never through a link in a message. No fee to start, to unlock or to be paid. No code from your phone, no password. Never pass on money for somebody.
  Do it: Find one offer that looks strange, online or in your messages. Name the two signs that give it away. 
  Sources: How to spot a task scam, US consumer agency (https://consumer.ftc.gov/consumer-alerts/2025/08/how-spot-and-avoid-task-scams)

### 2. Judge an answer: The heart of nearly every project

- Choose the better answer. You see two answers to one question. First ask if it did what was asked. Then if it is true. Style comes last. Your reason must name the proof. Check facts and sums yourself. Count, if the question gave a number. A false idea inside the question must be corrected.
  Do it: Do practice task 1. Do not stop before you have 100 percent. Common mistake: Choosing the friendlier answer, and finding a reason later. 
  Sources: Practice task 1 (https://github.com/ashugh12/ai-training-practice/tree/main/tasks/1-compare); How a comparing project looks, Label Studio (https://labelstud.io/templates/generative-pairwise-human-preference); Watch: learning from human feedback, Hugging Face, 61 min (https://www.youtube.com/watch?v=2MBJOuVq380)
- Write a rubric. A rubric is a checklist with weights. If two strangers give the same score with it, it is good. This is one of the most useful skills here, for beginners and for experts. Each line can be read alone. No vague words, such as clear or good. Harm gets a minus.
  Do it: Do practice task 2. Then let a friend score the four answers with your rubric, and compare. 
  Sources: Practice task 2 (https://github.com/ashugh12/ai-training-practice/tree/main/tasks/2-rubric); How 182 experts wrote theirs, read part 3.2, PRBench (https://arxiv.org/pdf/2511.11562); Watch: AI evaluations in 50 minutes, Hamel Husain (https://www.youtube.com/watch?v=uiza7wp1KrE)
- Ask what a model gets wrong. Expert projects want a question from real work. It has one right answer, it is fair, and models still fail. Riddles and hidden facts do not count. Two rules that fight, or an exception. All the facts that somebody needs. Two sources that prove your answer.
  Do it: Write one question from your studies or your work. Ask two AI models. Note the first mistake of each. 
  Sources: Practice task 9, your own field (https://github.com/ashugh12/ai-training-practice/tree/main/tasks/9-your-field); Rubrics as rewards, the first page tells you why (https://arxiv.org/html/2507.17746v2)

### 3. Mark pictures and clips: Small rules, used exactly

- Draw a box that fits. The machine learns the edges that you draw. The rules of the project decide the hard cases: what is hidden, what is cut off, what is only a picture of the thing. Zoom in for each edge. Follow the rule, also when you disagree. Overlap has a name: IoU.
  Do it: Do practice task 3. Then load the same picture into CVAT and try it there. 
  Sources: Practice task 3, works in your browser (https://github.com/ashugh12/ai-training-practice/tree/main/tasks/3-image); CVAT Academy, free course (https://www.cvat.ai/resources/academy); Watch: bounding box, CVAT, 3 min (https://www.youtube.com/watch?v=TDae8RkGbKk)
- Mark a moment in time. You write what happened, and from when to when. Most errors come from starting too late. Go one step at a time at the edge of an event. Watch once before you mark. Read when an event begins and ends. Nothing happened? Then mark nothing.
  Do it: Do practice task 4. Do it again tomorrow, and compare your two answers. 
  Sources: Practice task 4, works in your browser (https://github.com/ashugh12/ai-training-practice/tree/main/tasks/4-video); A real listing, micro1 (https://jobs.micro1.ai/post/9a3c268a-c919-457b-aec3-1e6b7f4b48d2); Watch: track mode, CVAT, 15 min (https://www.youtube.com/watch?v=vzaFFfRFbb8)
- Agree with a stranger. Projects give the same item to several people. If your answers often stand alone, you lose access. Low agreement can also mean that the rule is unclear, so ask early. Agreement: how often two people say the same. Kappa takes away the luck. Write down each strange case and what was decided.
  Do it: Mark ten photos of your own with a friend, apart from each other. Where do you differ, and which rule was missing? 
  Sources: How label quality is measured, Roboflow (https://roboflow.com/blog/data-labeling-quality-metrics)

### 4. Build tasks for AI: For people who code

- Think in two groups of tests. SWE-bench gives a model a repository and an issue. Some tests must change from red to green. The others must stay green. You will write, solve and judge tasks in this shape. FAIL_TO_PASS: the problem is solved. PASS_TO_PASS: nothing else broke. A test that was green before proves nothing.
  Do it: Do practice task 5. Write your own test first, and see it fail. 
  Sources: Practice task 5 (https://github.com/ashugh12/ai-training-practice/tree/main/tasks/5-fix-a-repo); How SWE-bench scores (https://www.swebench.com/SWE-bench/guides/evaluation/); Watch: how SWE-bench was built, Stanford, 82 min (https://www.youtube.com/watch?v=heiGKFgvJvk)
- Find the broken task. An auditor asks how a model could win without solving anything. The answer lies in the box, the test is too weak, the rule is hidden, or the result changes from run to run. Read the instruction as if you must solve it. Try a lazy, wrong solution. Look at each file that the model can see.
  Do it: Do practice task 6. Then look for one of these faults in a test that you wrote yourself. 
  Sources: Practice task 6 (https://github.com/ashugh12/ai-training-practice/tree/main/tasks/6-audit); What makes a good task, Terminal-Bench (https://www.tbench.ai/news/writing-a-good-terminal-bench-task); What a benchmark auditor does, a closed listing (https://himalayas.app/companies/mercor/jobs/software-engineer-benchmark-auditor)

### 5. Build a Harbor task: From an idea to a task that holds

- Know the parts of Harbor. Harbor runs an AI agent in a closed box. The files that it leaves go to a second box, and a test there writes the score. Read one complete task before you make your own. One try is a trial. Many tries are a job. The agent never sees the second box. Only files that you list are passed on.
  Do it: Read the café task. Solve it on paper, then look at the tests. Which mistake would you have made? 
  Sources: A complete small task to read (https://github.com/ashugh12/ai-training-practice/tree/main/skills/build-harbor-task/assets/cafe-hours); Practice task 7 (https://github.com/ashugh12/ai-training-practice/tree/main/tasks/7-harbor); The parts of a task, Harbor (https://docs.harborframework.com/tasks/overview); Watch: using Harbor, Daytona, 18 min (https://www.youtube.com/watch?v=3Hggv3abkmI)
- Find an idea that is worth it. Take something that you really did at work or in your studies. Good tasks are hard because of the thinking, and not because of a strange format or a hidden rule. What must exist at the end? Where does a careless person go wrong? How can a program see that it is right?
  Do it: Write three ideas. Answer the three questions for each, and throw two away. 
  Sources: How to approach a task, our guide (https://github.com/ashugh12/ai-training-practice/tree/main/skills/build-harbor-task/references/approach.md); What makes a good task, Terminal-Bench (https://www.tbench.ai/news/writing-a-good-terminal-bench-task); Watch: writing tasks and verifiers, Stanford, 73 min (https://www.youtube.com/watch?v=7GW-9ug2nvw)
- Write tests that are fair. Each rule in the instruction needs a test, and each test needs a rule. Look at the result, and never at the way that the agent took. A rule without a test: a wrong answer can pass. A test without a rule: a right answer can fail. A missing or broken file gets 0.
  Do it: Make the folder with harbor init. Write the instruction, then draw a line from each rule to its test. Common mistake: Leaving the test file that Harbor makes for you. It always passes, so doing nothing gets full points. 
  Sources: Tests and the ways to cheat, our guide (https://github.com/ashugh12/ai-training-practice/tree/main/skills/build-harbor-task/references/tests.md); Stopping cheats, Harbor (https://docs.harborframework.com/news/reward-hacking); Create a task, step by step, Harbor (https://docs.harborframework.com/tutorials/create-a-task)
- Prove that your task holds. Write a few wrong solutions, each with one mistake that a real person could make. Our small program runs them all in the real Harbor. No AI key is needed. Oracle: your solution must get 1. Nop: doing nothing must get 0. A wrong solution with 1 shows a hole in your test.
  Do it: Run the proof on the café task. Then take one test away, and see which wrong solution slips through. 
  Sources: Your first Harbor task, our guide (https://github.com/ashugh12/ai-training-practice/blob/main/docs/HARBOR.md); Every command, and which cost money (https://github.com/ashugh12/ai-training-practice/tree/main/skills/build-harbor-task/references/commands.md); What reviewers want, Terminal-Bench (https://github.com/harbor-framework/terminal-bench/blob/main/CONTRIBUTING.md)

### 6. Use what you know: Better paid, and harder to replace

- Check an AI that talks about money. Finance projects want people who check a number before they believe a sentence. Keep what you knew then apart from what you know now. One listing pays once for a full trading history: that is personal data, so think before you sell it. Work out the result again, with the fees. An open trade has no result yet. Never write a reason that you only know today.
  Do it: Do practice task 8. Which sentence of the AI sounded most right and was wrong? 
  Sources: Practice task 8, with made-up trades (https://github.com/ashugh12/ai-training-practice/tree/main/tasks/8-trading); The retail trader listing, US only, Mercor (https://work.mercor.com/jobs/list_AAABoWsjEohggV1F8gdLEoVO/retail-trader)
- Repair a document that an AI made. Many expert projects give you a document, a sheet or slides from an AI. You repair it until it would pass in a real office, and you say what was wrong. The numbers in the text and in the table are the same. Nothing is invented: names, dates, sources. The first line says what the reader must do.
  Do it: Let an AI write a one-page plan for your field. Find five faults, and put the worst one first. 
  Sources: A listing of this kind, Begun (https://app.begun.com/opportunities/training-onboarding-ld-specialist)

### 7. Get in: Show how you think

- Make your own sample. You may not show paid work. So make one task from your own field: the question, the right answer, the sources, the rubric and one real mistake of an AI. A reviewer sees in five minutes how you think. One page, simple words. Everything in it is your own. Let somebody from the field check it.
  Do it: Finish practice task 9 and put it on your GitHub page or in a public document. 
  Sources: Practice task 9 (https://github.com/ashugh12/ai-training-practice/tree/main/tasks/9-your-field)
- Pass the first interview. Many platforms begin with a short voice interview about your real work, and sometimes a test. Tell one true story in detail. Say so when you do not know something. The problem, your choice, the result, the mistake. A quiet room and a good microphone. Read the rules first. Some tests can be taken only once.
  Do it: Record yourself for three minutes about one project. Listen to it. Where did you become vague? 
  Sources: How the tests work, Mercor (https://talent.docs.mercor.com/how-to/assessments)
- Survive the first week. New people are checked closely. Read all the rules twice, do five items slowly, and ask about the first strange case. Speed comes by itself. Keep a list of your own mistakes. Read each comment from a reviewer. Stop when you are tired. Errors cost more than time.
  Do it: Do practice tasks 1 and 4 again after a week. Write down what you still get wrong. 
  Sources: Work safely, our page (https://github.com/ashugh12/ai-training-practice/blob/main/docs/SAFETY.md)
