# FreeSkills inside AI apps

One program, two ways to run it. Both have the same tools, prompts and resources, and read only public pages of thefreeskills.com. They keep nothing and ask for no login.

| File | What it is |
|---|---|
| `server.ts` | Skills, words, lessons, roles and the prompt library |
| `film.ts` | `plan_video`, `list_scenes` and `make_video`, with the film player that opens inside the chat |
| `film.html` | The page of that player. `scripts/build-mcp.ts` puts code and letters into it |
| `stdio.ts` | Runs on the computer of the person, through `npx` or Claude Desktop |
| `worker.ts` | Runs online, so that Claude can use it as a connector on any device |

The film engine itself is in `lib/studio`: `scenes.ts` (the building blocks), `film.ts` (time and changes), `sound.ts` (music and sounds, all made from waves), `check.ts` (the editor that finds mistakes) and `recipes.ts` (whole storyboards). A film is a short text. It fits into its own link, so there is no database.

## Put the connector online

It runs on Cloudflare Workers, together with the website. `wrangler.toml` in the main folder holds the settings.

1. Make a free account at Cloudflare.
2. Create an API token there with "Edit Cloudflare Workers".
3. In the GitHub repository, open Settings, Secrets and variables, Actions. Add `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
4. The workflow "Publish website" now sends each tested version to Cloudflare too. Do not also connect the repository inside Cloudflare.

`npm run check:mcp` tests all of it: the program on the computer, and then the online one with the server of Cloudflare, the official client, the official chat host, the link and the saved file.
