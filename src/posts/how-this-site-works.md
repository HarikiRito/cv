---
title: How this site works
date: 2026-12-28
summary: One dot, a few milestones, and no server.
---

I wanted a CV that people play with instead of read. So the dot on the last "i" in my name became the main character. It bounces the name into place, climbs through my jobs, jumps off a ledge and runs through each project.

## Every project is a set of milestones

Each milestone shows one thing I shipped, as something you can watch or touch. The words are plain on purpose. If you want the technical version, open "For engineers".

## Nothing runs behind it

The whole site is made of static files, built with SvelteKit and Bun. There is no database and no API. A blog post like this one is a Markdown file:

```
---
title: How this site works
date: 2026-12-28
summary: One dot, a few milestones, and no server.
---
```

Push the file, and the post is live.
