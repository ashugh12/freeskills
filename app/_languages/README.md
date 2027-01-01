# Other languages: switched off since 1 January 2027

The site is in English only for now. Nothing was deleted. The translations are in `content/i18n`, and these are the pages that use them.

To switch them on again:

1. Move the folders `hi`, `ja`, `de`, `fr` and `zh` from here back to `app/`.
2. In `lib/lang.ts`, take away the `//` in front of the five languages.
3. In `public/_redirects`, take away the five lines.
4. In `scripts/check-browser.ts` and `scripts/check-flows.ts`, add the addresses back that stand in the comment "Languages are off".
