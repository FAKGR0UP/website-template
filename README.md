# Website Template

An SEO-optimized, internationalized Next.js starter.

## Overview

This is the base template the Cyber-Courses content sites (e.g. `computer-internals`, `reverse-engineering`, the hardening guides, the forensics field references) are built from — not a standalone product. It provides:

- i18n routing via an `app/[lang]` segment
- SEO scaffolding: sitemap, robots, OpenGraph image, JSON-LD, `llms.txt`
- shadcn/ui components
- A Markdown/JSON content pipeline for the blog (`content/blog`)

## Getting started

```bash
npm install
npm run dev
```

See `DESIGN.md` for the design system, `SEO.md` for the launch-phase SEO playbook (read it before going live), `BLOG_WRITING.md` for the prompt every blog post is written with, and `AGENTS.md` / `CLAUDE.md` for repo conventions.
