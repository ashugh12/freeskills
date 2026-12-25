# Contributing

Suggest publicly accessible educational videos or playlists through a pull request. Check the link, creator, language and level before submitting. Prefer original creators and coherent learning sequences.

Add an object to `catalog/resources.json` using this format

```json
{
  "category": "Communication",
  "title": "How to Speak So That People Want to Listen",
  "provider": "TED / Julian Treasure",
  "level": "Beginner",
  "type": "video",
  "url": "https://www.youtube.com/watch?v=eIho2S0ZahI",
  "language": "English"
}
```

Use `Beginner`, `Intermediate` or `Advanced` for level and `video` or `playlist` for type. Use a canonical YouTube watch or playlist URL. Avoid duplicates and keep titles descriptive. Reuse an existing category when it fits.

Run `python3 scripts/catalog.py` and `python3 scripts/catalog.py --check`. Include the updated Markdown index in your pull request. The automated check validates URL structure and index consistency. Reviewers should also open links to check availability and relevance.
