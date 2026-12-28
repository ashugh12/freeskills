# Contributing

The most useful contributions are corrections, better sources and clearer explanations.

## Which branch

| Change | Branch | When it goes live |
|---|---|---|
| Small and safe: a typo, a broken link, a wrong colour | a pull request to `main` | A few minutes after the merge |
| Everything else | a pull request to `develop`, or a push for the owner | At midnight in India, if every check passes |

Each push is built and tested: types, content, links inside the site, the helper for AI apps, real pages on a laptop and a phone, unsafe code and unsafe packages. At midnight `develop` and `main` are put together and tested once more. If anything fails, nothing is published and an issue is opened.

Work on `develop` that is not ready yet: add a file called `.github/HOLD` with the reason in it. Nothing is released until it is deleted. To release before midnight, run "Nightly release" under Actions.

Before you push, run `npm run build && npm run check:all`. The first time, also run `npx playwright install chromium`.

## Fix or improve a module

Lessons live in `content/`, one file per stage. Edit the text, run `npm run build` and `npm run check`, then open a pull request that says what was wrong.

## Add a role

Copy a file in `content/tracks/`, add it to `content/tracks/index.ts`, and put its code samples in `content/code/tracks/`. A role needs exactly 12 keywords. Each small piece of a lesson needs exactly one highlight, written as `**the phrase to remember**`. Read real job listings before you write the opportunity section.

## Suggest a source

- Prefer official docs, original papers and university material.
- A module holds one video and at most two readings, so say which one yours should replace and why.
- Say if any part costs money or needs an account.
- Add `checked: "YYYY-MM-DD"` only if you opened the page and read or watched it that day.

## Change a code sample

Samples live in `content/code/` and must run without a paid API key. Keep them under about 40 lines. Show the expected output in a comment.
