# My pull request workflow

Follow these steps with me, one at a time. Stop at every CHECK and wait for me.

1. RULES. Read CONTRIBUTING.md, AGENTS.md and the pull request template.
   Tell me in five lines: how to claim work, the rules on AI, and how to run the tests.
   CHECK: I confirm that my change is allowed.

2. PROBLEM. Read the issue. Say in two sentences what a user sees and what they expected.
   CHECK: I reproduce it myself.

3. MAP. Show me the path from the user's action to the bug, as a list of file and function.
   Do not suggest a fix yet.
   CHECK: I open each file and agree.

4. TEST. Write one test that fails because of this bug.
   CHECK: I run it and see it fail for the right reason.

5. FIX. Make the smallest change that passes the test. No renaming, no tidying, no extras.
   CHECK: I explain every changed line out loud. If I cannot, we go back to step 3.

6. REVIEW. Forget the conversation so far and read only the diff, as a strict maintainer.
   List what could break. Then run the full tests.
   CHECK: I decide what to change.

7. MESSAGE. I write the first draft. You may only shorten it and point out what is missing.
   CHECK: I write the final version, and I say which AI tools I used.
