---
name: write-blog-post
description: Write, rewrite or edit a blog post for this site (content/blog). Use whenever the user asks for a blog post, article, guide or tutorial, or to improve an existing post. Applies the house writing prompt in BLOG_WRITING.md and the SEO rules in SEO.md.
---

# Write a blog post

## 1. Load the rules
Read both files in full before writing anything:
- `BLOG_WRITING.md`: the house voice and writing rules. Follow it exactly.
- `SEO.md`: the launch-phase rules (indexable-page cap, sitemap, quality bar).

## 2. Get the real inputs
Ask the user for anything you don't have:
- The **target query** and the search intent behind it (learn, compare, fix, buy).
- The **audience** (for example, junior devs, SREs, security leads).
- The **author's own experience**: what they built, broke, measured or learned, real commands, configs, incidents, numbers, opinions.

**Never invent first-hand experience.** No made-up anecdotes ("when we migrated our cluster…"), metrics, quotes, customer stories or logs presented as real. Realistic examples are fine when they're clearly illustrative (for example, "a config like this"), and commands or configs must be correct. If the post needs experience you don't have, ask for it or leave a clearly marked `TODO(author): add your real example` for the author. Fabricated experience is exactly what Google's quality systems and readers punish.

## 3. Check it's worth a new page
- Search `content/blog/en/` for posts on the same query. If one exists, improve it instead of creating a competing page (keyword cannibalization).
- Look at what currently ranks for the query and decide what this post adds that those pages don't.

## 4. Create the file
Path: `content/blog/en/<slug>.md`. The slug is lowercase, hyphenated, short and contains the main keyword. **Slugs are permanent:** renaming one later needs a 301 in `redirects.json`.

```yaml
---
title: "…"            # ≤ 60 characters, something a human would click; becomes the H1
description: "…"      # 50–160 characters; the SERP snippet, written to earn the click
date: "YYYY-MM-DD"
# updated: "YYYY-MM-DD"   # only for meaningful revisions
author: "…"           # must exactly match a `name` in site.config.ts `authors`
tags: ["…"]           # 1–3 tags, reuse existing ones; don't create one-off tags
image: "…"            # hero/OG image, preferably original (a screenshot or diagram), not stock
# series: "slug"  seriesTitle: "…"  seriesOrder: 1   # only for a real multi-part series
# faq: [{ question, answer }]   # only real questions; rendered visibly by the page, don't repeat in the body
# howto: { name, steps: [{ name, text }] }   # only for genuine step-by-step procedures
# noindex: true         # set when the site is at the indexable-page cap in SEO.md
---
```

## 5. Body rules (enforced by `npm run lint:content`)
- No H1 in the body (the title is the H1). Start with prose, then use `##` and `###` without skipping levels.
- Every image has descriptive alt text (not "image" or "screenshot").
- At least 300 words. Depth matters more than length: answer the query completely.
- Link to **2 or more** relevant existing posts with descriptive anchor text, and suggest which older posts should link back to this one.
- Code blocks are fenced with a language (```bash, ```yaml, …).

## 6. Final pass
- Apply the "Before finalizing" section of `BLOG_WRITING.md`: reread every paragraph and rewrite anything generic.
- Scan for and remove em dashes (—) and en dashes (–), emojis, and the banned phrases ("In today's digital world", "It is important to", "Whether you are", "In conclusion", "delve", "landscape", "leverage", "robust", "seamless").
- Run `npm run lint:content` and fix every error. Treat warnings as a to-do list.
- Count indexable pages (see `SEO.md` §1.2). If the site is at the cap, set `noindex: true` and tell the user.

## 7. Report back
Give the file path, the target query, the title and description, which internal links you added, any `TODO(author)` markers left, and whether the post is indexable or noindexed.
