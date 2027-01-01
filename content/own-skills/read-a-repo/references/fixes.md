# Read a repo: fixes worth making

## Where to look

1. Issues with the label "good first issue" or "help wanted".
2. Bugs with clear steps, where a maintainer has already answered.
3. The README, followed by somebody new. Each place where it does not work is a real fix.
4. Tests that are skipped or marked as broken.
5. A TODO in a file that changes often. In a file that nobody touches, leave it.

## Five tests for a good first fix

Give one point for each yes. Suggest only fixes with four or five.

1. **Small.** It changes one place, and you can explain it in two sentences.
2. **Visible.** You can make the problem happen yourself, today.
3. **Wanted.** A maintainer said yes to it, or the project asks for this kind of help.
4. **Free.** Nobody is working on it. Look at the comments and the open pull requests.
5. **Provable.** A test or a command can show that it works now.

Leave these: a new style for working code, one spelling mistake alone, a big feature without a discussion, and an old issue without any answer.

## Make sure it is really fixed

1. Read CONTRIBUTING.md first. Look for rules about tests, commit messages and help from AI. Follow them, and say openly if AI helped.
2. Make the problem happen before you change anything. Write down the command and the result.
3. Write a test that fails because of the problem.
4. Make the smallest change that lets it pass.
5. Run all the tests, not only the new one.
6. Take the change away again. The new test must fail. Put it back. Now you know that the test proves something.
7. Read the whole difference once more, line by line. Remove everything that does not belong to the fix.

The person must be able to explain each line without help. If not, explain it before they send anything.

## What to write

- What was wrong, in one sentence
- How to see it
- What you changed, and why there
- How you tested it

Short is polite. Ask the person to write the first version, then help to make it clearer.
