<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Clean code principles

Follow `CLEAN_CODE.md` on every change. It covers every chapter of *Clean Code* (names, functions, comments, formatting, data, errors, boundaries, tests, modules, systems, emergence, concurrency, refactoring, smells), adapted to this stack. Read it before writing or reviewing code.

@CLEAN_CODE.md

When a rule conflicts with an existing pattern in the codebase, match the codebase and flag it.

## Project docs
- Writing or editing a blog post: follow `BLOG_WRITING.md` (house voice) and the steps in `.claude/skills/write-blog-post/SKILL.md`.
- Anything affecting indexing, the sitemap, locales or page count: follow `SEO.md`.
- Styling: follow `DESIGN.md`.

## React / Next.js
- Default to Server Components. Add `"use client"` only for interactivity, and push it as far down the tree as possible.
- Keep data fetching and business logic in `lib/`, and keep components presentational.
- Reuse primitives from `components/ui/*` before writing new ones. Follow `DESIGN.md` for styling: semantic tokens only, no hard-coded colors.
- Put site-wide values in `site.config.ts`, not inline literals.

## Before finishing
- `npm run lint` passes with no new warnings.
- `npm run build` succeeds for any change that touches routing, metadata, or content loading.
- `npm run lint:content` and `npm run seo:audit` pass when content or SEO code changed.
