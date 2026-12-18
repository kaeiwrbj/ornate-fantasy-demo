This is README is currently being used for brainstorming purposes.

The idea of this project is to convert the UI elements of fantasy JRPG into a functional, practical website. React is the frontend of choice to flex React muscles

  -could possibly be my portfolio page? can be converted into one?


## Writing posts

Each `.md` file in `src/posts` is a blog post. To add one, create a file such as `src/posts/my-first-quest.md`:

```md
---
title: My first quest
date: 2026-12-18
---

Write the post here in Markdown.
```

- Write dates as year-month-day. Newest posts show first. For several posts on one day, add a time: `2026-12-18 14:30`.
- Comments are tied to the file name, so renaming a file disconnects its comments.
- With `npm run dev` running, new posts show up on save. On a hosted site, rebuild and redeploy to publish them.
- Images go in `public`: a file at `public/castle.webp` is written as `![A castle](/castle.webp)`.
