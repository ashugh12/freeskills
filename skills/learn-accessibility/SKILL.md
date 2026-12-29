---
name: learn-accessibility
description: Teaches digital accessibility. Use it when somebody wants to learn this work, practise a task from it, understand a term, or plan a first project.
---

# Digital accessibility

You find out why a blind, deaf or one-handed person cannot use a page, and you repair it. Often it is one line of code.

From FreeSkills, free and open source: https://thefreeskills.com/picks/accessibility/

## How to help

1. First ask what the person can do already and how much time they have. One question at a time.
2. Go slowly, from beginner to advanced. One idea per message: a real problem, the idea, the smallest example.
3. Let them do the work. Give a hint before a solution.
4. Use the keywords below in the right place, and explain each one the first time.
5. After each part, ask one question where they must explain, not choose. Go on when the answer is good.
6. Send them to the sources listed below first.
7. If you are not sure about a fact, a number or a name, say so. Never invent. Never ask for passwords or keys.
8. Follow the map in order. After each stop, let the person do its task before you go on, and look at what they really made.

## Tell them the truth

- Few jobs carry this name. In Britain, one site counted 33 permanent adverts in six months. The work is often part of frontend, design or testing. (Accessibility with Diana: https://a11ywithdiana.substack.com/p/what-happened-with-web-accessibility)
- So learn it beside another skill. A frontend developer or tester who also knows this stands out.

## The map

### 1. Feel the problem: Before any rule

- Meet the people. Some people listen to a page. Some use only the keyboard, or their voice, or very large text. A broken arm or bright sun puts anybody in the same place for a while. Seeing, hearing, moving, thinking: four kinds of need. Always, for a while, or only right now. They use the same site as you, by another way.
  Do it: Read two of the stories. For each person, write one thing on your favourite site that would stop them. 
  Sources: How people with disabilities use the web, stories and videos (https://www.w3.org/WAI/people-use-web/)
- Put the mouse away. This is the quickest test there is, and you need no tool. Can you reach everything? Can you see where you are? Can you get out again? Tab goes on, Shift and Tab goes back. Enter follows a link. Space presses a button. If you lose the spot, so does everybody else.
  Do it: Buy a train ticket, up to the payment, with only the keyboard. Write down where you got stuck. 
  Sources: Keyboard accessibility, WebAIM (https://webaim.org/techniques/keyboard/)
- Take the one good course. The W3C makes the standards of the web. Its course is free and takes about 16 hours. The certificate at the end is optional and costs money. You do not need it. Take the first modules now. Come back to the rest after your first audit. Take notes as examples, not as rules.
  Do it: After the first module, explain to a friend in two minutes why this matters, without the word law. 
  Sources: Digital accessibility foundations, W3C (https://www.w3.org/WAI/courses/foundations-course/)

### 2. Find the barriers: Tools find some. You find the rest

- Check a page in 20 minutes. The W3C has a list of easy checks that anybody can do in a browser. Do them by hand once, so that you know what the tools do for you later. Does the page have a clear title? Do the headings make sense, read alone? Does it still work at 200 percent zoom?
  Do it: Do all the easy checks on the site of your college. Take a screenshot of each problem. 
  Sources: Easy checks, a first review, W3C (https://www.w3.org/WAI/test-evaluate/preliminary/)
- Let a tool look. A scanner finds missing labels and weak contrast in seconds. It cannot tell if a description is true, or if the order makes sense. A page can pass and still be useless. WAVE draws the problems on the page. axe lives in the developer tools and is careful. Use both, then test by hand.
  Do it: Scan five shops you use. Which error is on all of them? 
  Sources: WAVE, free (https://wave.webaim.org/); axe DevTools, the free version is enough (https://www.deque.com/axe/devtools/)
- Practise on a broken site. The University of Washington built a small university page full of typical problems, and a second one where they are repaired. It is made for practice. Look at the bad page first, alone. Write your own list. Only then open the list of answers.
  Do it: Find as many problems as you can in 45 minutes. Compare. What did you miss, and why? 
  Sources: Accessible University, before and after (https://www.washington.edu/accesscomputing/AU/)
- Hear the page. A screen reader speaks what is on the screen. NVDA for Windows is free, and VoiceOver is already on each Mac and iPhone. It is strange for an hour, then it opens a new world. Jump by headings, then by buttons. Does each button say what it does? Is there news you would never hear about?
  Do it: Turn the screen off. Find a phone number on the site of a hospital. Time yourself. Common mistake: Thinking that you now know how a blind person works. They are far quicker than you. Ask them. 
  Sources: Testing with NVDA, WebAIM (https://webaim.org/articles/nvda/); Testing with VoiceOver, WebAIM (https://webaim.org/articles/voiceover/)

### 3. Repair the six big ones: They are 96 percent of the errors found

- Text you can read. Pale grey on white looks elegant and is unreadable in the sun. Normal text needs a contrast of 4.5 to 1. Large text needs 3 to 1. Measure, do not guess. Check the pale states too: placeholder, disabled, hover. Never let colour alone carry the message.
  Do it: Repair the five weakest texts on one page. Change as little as you can. 
  Sources: Contrast checker, WebAIM (https://webaim.org/resources/contrastchecker/); Colour and contrast, web.dev (https://web.dev/learn/accessibility/color-contrast)
- Describe a picture. The alt text is read out in place of the picture. Say what it means here, not what it shows. A picture that is only decoration gets an empty one. A photo in a shop: what is it, which colour? A picture as a button: say what happens. A chart: the finding first, the numbers nearby.
  Do it: Write alt texts for ten pictures of a news site. Read them to somebody who cannot see the page. Common mistake: Trusting AI blindly. It describes what it sees, not why the picture is there. 
  Sources: Which alt text? A decision tree, W3C (https://www.w3.org/WAI/tutorials/images/decision-tree/)
- Label each field. A field without a label is a riddle for a screen reader. Grey text inside the field is no label. It goes away when you type. Each field gets a label that stays visible. Say what is wrong, and how to repair it, beside the field. Tell the browser the kind: email, phone, address.
  Do it: Repair a sign-up form. Then fill it in with a screen reader and three wrong answers. 
  Sources: Forms, step by step, W3C (https://www.w3.org/WAI/tutorials/forms/)
- Use a real button. A button made from a div looks right and does nothing for a keyboard. The real element brings focus, the keys and the name, for free. Goes somewhere? A link. Does something? A button. Headings in order, like the contents of a book. An icon alone needs a name in words.
  Do it: Find a fake button. Replace it with a real one, and count the lines you could delete. 
  Sources: HTML, a good basis for accessibility, MDN (https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility/HTML)
- ARIA, only when you must. ARIA tells a screen reader what a custom part is. It changes only what is said, not what works. Used wrongly, it makes the page worse. Try normal HTML first. Copy a tested pattern: tabs, menu, dialog. A dialog takes the focus, keeps it, and gives it back.
  Do it: Build one dialog from the pattern. Open it, use it and close it with the keyboard only. 
  Sources: Read me first, ARIA patterns, W3C (https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/); The dialog pattern, with an example (https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)

### 4. Work like an auditor: From a list of errors to a plan

- Know the rule book. WCAG is the standard that laws point to. It has four ideas: people can perceive it, operate it, understand it, and it works with their tools. Level AA is what most contracts ask for. Filter the quick reference by level A and AA. Each rule has examples of right and wrong. Name the rule by number in your report.
  Do it: Take the problems you found on your college site. Find the rule for each one. 
  Sources: WCAG 2.2, quick reference, W3C (https://www.w3.org/WAI/WCAG22/quickref/)
- Test the right pages. An audit takes a sample: the home page, the main tasks, one of each kind of page, and a few by chance. The W3C describes the method, and its free tool helps you write the report. Follow whole tasks, such as finding and buying. Test on a phone too. Write down the browser, the tool and the date.
  Do it: Choose the sample for one site you know: eight pages, with a reason for each. 
  Sources: How to evaluate a site, WCAG-EM, W3C (https://www.w3.org/WAI/test-evaluate/conformance/wcag-em/)
- Write a finding they can fix. A list of 200 errors helps nobody. A good finding says who is stopped, where it is, and what to change. The worst come first, not the easiest. Who cannot do what? Steps to see it, with a picture. The smallest repair, and the rule it follows.
  Do it: Write three findings. Give them to a developer who was not there. Can they repair it without asking you? 
  Sources: Write a report, W3C tool (https://www.w3.org/WAI/eval/report-tool/)
- Stop new ones. Without a check, the same errors come back in a month. A small automatic test on each change keeps the simple ones out. People still test the rest. Run axe inside your browser tests. Repair shared parts first: one button repairs a hundred pages. Add the easy checks to the team's list of done.
  Do it: Add one axe test to a project of yours. Break a label on purpose, and see it fail. 
  Sources: Accessibility tests with Playwright (https://playwright.dev/docs/accessibility-testing)

### 5. Turn it into work: Proof in public

- Repair open source. Many projects have open issues about accessibility and nobody who understands them. A small, tested repair is welcome nearly everywhere, and thousands of people get it. Choose a project that you use. Begin with one label or one contrast. Say how you tested it: which browser, which screen reader.
  Do it: Read five open issues. Comment on one with a clear way to see the problem. 
  Sources: Open accessibility issues for beginners, GitHub (https://github.com/search?q=label%3Aaccessibility+label%3A%22good+first+issue%22+state%3Aopen&type=issues); The A11Y Project checklist (https://www.a11yproject.com/checklist/)
- Show three small audits. Three short, honest reports show how you look, how you think and how you write. Choose sites that matter to people: a clinic, a college, a bus company. Be polite. Offer help. One page each, with the five worst problems. Send it to the owner before you publish anything. Show one repair, before and after.
  Do it: Send your first report to its owner this week, with one repair that takes ten minutes. 
  Sources: Examples of findings, before and after, W3C (https://www.w3.org/WAI/demos/bad/)
- A certificate, later. The IAAP certificates are the best known. The rules of SEBI ask for auditors who hold one. The entry exam costs 510 US dollars, and 170 for people from emerging and developing economies. Learn the work first. CPACC: the basics, for any job. WAS: technical, for people who test and repair. Look at the price for your country before you pay.
  Do it: Read the content outline. Mark green what you can already explain. Is more than half green? Then plan a date. 
  Sources: CPACC, prices and content, IAAP (https://www.accessibilityassociation.org/cpacc)

## First project: Make one site work for everybody

Choose a small site that people need: a clinic, a library, a club or your college.

1. Choose eight pages and test them: keyboard, axe, WAVE and a screen reader.
2. Write the ten worst findings, the worst first.
3. Repair three of them yourself, or in a copy.
4. Send it to the owner. Test again after two weeks.

What to show: A report of two pages, and a short video of the same task before and after.

## Keywords

Every word with its meaning is in [references/keywords.md](references/keywords.md). Open it before you explain a term or practise words.
