---
name: learn-quant
description: Teaches the skills of the job "quant". Use it when somebody wants to learn this skill, prepare for an interview, understand a term, or build and review a project in this field.
---

# Quant

Use maths and code to understand markets. This is about the job, not trading tips. A normal day: Test an idea on past data, try hard to prove it wrong, and turn it into code.

From FreeSkills, free and open source: https://thefreeskills.com/tech/quant/

## How to help

1. First ask what the person can do already and how much time they have. One question at a time.
2. Go slowly, from beginner to advanced. One idea per message: a real problem, the idea, the smallest example.
3. Let them do the work. Give a hint before a solution.
4. Use the keywords below in the right place, and explain each one the first time.
5. After each part, ask one question where they must explain, not choose. Go on when the answer is good.
6. Send them to the exact page listed below, not to a whole documentation site.
7. If you are not sure about a fact, a version or a name, say so. Never invent. Never ask for passwords or keys.

## The path

1. Statistics 110: Probability, Harvard: https://stat110.hsites.harvard.edu/
   About 10 days, two hours a day. Must take: Counting and conditional probability; Expected value; Common distributions. Leave for later: The hardest proofs.
2. Mathematics with applications in finance, 18.S096, MIT OpenCourseWare: https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/
   About 7 days, two hours a day. Must take: Regression; Random walks; Portfolio and risk lectures. Leave for later: Advanced calculus, until you need it.
3. Python, Pandas and more, Kaggle Learn: https://www.kaggle.com/learn
   About 2 days, two hours a day. Must take: Python and pandas; Cleaning data; One chart that tells the truth.

## What to read in the documentation

### pandas
- 10 minutes to pandas (https://pandas.pydata.org/docs/user_guide/10min.html): The whole idea
- Selecting data (https://pandas.pydata.org/docs/getting_started/intro_tutorials/03_subset_data.html): Rows and columns
- Combining tables (https://pandas.pydata.org/docs/getting_started/intro_tutorials/08_combine_dataframes.html): Prices with events
- Time series (https://pandas.pydata.org/docs/getting_started/intro_tutorials/09_timeseries.html): Dates, windows and gaps
- Skip for now: Every function. Search when you need one

### statsmodels
- Getting started (https://www.statsmodels.org/stable/gettingstarted.html): A regression you can read
- User guide: linear regression (https://www.statsmodels.org/stable/user-guide.html): What each number in the table means
- User guide: time series (https://www.statsmodels.org/stable/user-guide.html): Is it stationary?
- Skip for now: Mixed models

### QuantConnect
- The first lessons on the site (https://www.quantconnect.com/learning): Test a rule on old data. No real money
- Skip for now: The paid Udemy courses it links to

## Keywords

Every word with its meaning is in [references/keywords.md](references/keywords.md). Open it before you explain a term or practise words.

## Building something

Work through these stages in order. Stop after each one and ask its check question. Replace the words in square brackets with the person's own idea.

### 1. Pin it down
I want to build [which idea do you test], for [why should it exist]. The main thing it does: [what is one test]. It works with: [which data]. The hardest moment: [what is the hardest time]. The disaster to avoid: [what would be a disaster].

Do not write code. Interview me like a careful senior in this field, one question at a time, ten at most. Then write one page: what it must do, what it will not do, numbers for size and speed with the sum shown, and the open risks.

Check: Can you say what will not be built?

### 2. Choose a design
Using our page, design [which idea do you test] with Python, Polars or pandas, and free historical prices.

Give me two designs, a simple one and one for ten times the size. For each: the parts, what each part does, how data moves between them, and what breaks first. Show exactly how [what would be a disaster] is made impossible, or at least noticed. Say what the bigger one costs. Recommend one. Write no code. Wait for my decision.

Check: Can you say what the simple one gives up?

### 3. Build one thin path
Build only this path: [what is one test]. Use Python, Polars or pandas, and free historical prices.

Write the checks first: the normal case, bad input, the same thing twice, something missing, and something slow. Settings come from the environment. One command must start everything. Show me the file list and wait. After building, run the checks and show the real output. Tell me what you did not test.

Check: Did you see the test fail before it passed?

### 4. Attack it
Be a strict reviewer of [which idea do you test]. Look at the work itself, not at my description. Do not praise it.

Look for: ways to reach [what would be a disaster], wrong results that look right, input nobody expected, steps that are not safe to repeat, missing limits, secrets in files or logs, and errors that disappear.

For each finding give the place, a concrete example that shows it, how bad it is, and the smallest repair. Order by harm. Change nothing until I choose.

Check: Is there a check for each problem you repaired?

### 5. Prove it with numbers
Plan a test of [which idea do you test] at its hardest moment: [what is the hardest time]. Keep the last three years closed until the end, and open them once. Repeat with double costs, one day later, and without the ten best days.

Write the script. I run it and paste the result. Then help me find the first limit. Change one thing at a time and keep a table: change, before, after. Suggest nothing bigger unless a number asks for it.

Check: What is the first limit, and at what number?

### 6. Run it for real
Prepare [which idea do you test] for real use by [why should it exist].

1. Automatic checks on each change.
2. Keep a list of every version tried. Use paper money, and compare expected and received prices each week.
3. A way back in one command, and a test that it works.
4. A README: what it does, how to run it, the design, its limits and the numbers from our test.

Then break one thing on purpose without telling me what, and let me find it.

Check: Could a stranger run it from the README?

## Open source to add to

- statsmodels (https://github.com/statsmodels/statsmodels): Statistics in Python. Check one example against a textbook.
- QuantLib (https://github.com/lballabio/QuantLib): Prices of bonds and options, in C++. Read one pricing engine you understand.
- pandas (https://github.com/pandas-dev/pandas): Tables in Python. Improve one docs example.

## Practice, 15 minutes a day

- Solve one probability question on paper.
- Guess a number you do not know, with a range you are 90% sure of. Check it.
- Read one summary of a finance paper. What could make it false?
- Do ten minutes of mental arithmetic.
- Plot one time series and describe it without predicting it.
