# SEO playbook for a new site

This template can produce hundreds of URLs on day one: four locales, tag pages, pagination, author pages and topic hubs. That's a trap for a new domain. Google gives a new site a small crawl and index budget and judges it on the **average** quality of what it finds. Many thin, duplicated or machine-translated pages at launch dilute that judgment. They end up as "Crawled – currently not indexed", and they can hold back the good pages too.

**Rule of thumb: launch small, earn trust, then expand.** Every indexable URL is a promise that the page deserves to rank.

---

## 1. Launch-phase rules

These rules apply from launch until you meet the criteria in §3 (usually 3–6 months).

### 1.1 English only

Launch in one language. Each extra locale multiplies your URL count, needs translations that are genuinely good (not machine output), and adds hreflang pairs that must all stay consistent. Add languages once English is working (§4).

**Keep the `/en/` prefix.** If you add a language later, your existing URLs won't change. Changing URLs after launch costs you rankings.

**How to switch to English only in this template:**
1. In `lib/i18n.ts`, set `export const LOCALES = ["en"] as const;`.
2. Remove the `fr`, `es` and `de` keys from the four per-locale maps that TypeScript then flags: `localeNames` in `lib/i18n.ts`, the `loaders` in `app/[lang]/dictionaries.ts`, and the copy objects in `app/[lang]/not-found.tsx` and `app/not-found.tsx`.
3. Delete `content/blog/{fr,es,de}/` and `app/[lang]/dictionaries/{fr,es,de}.json`.
4. Run `npm run build` and `npm run seo:audit`, and confirm that no `hreflang` other than `en` and `x-default` remains.

The proxy already redirects `/` and other unprefixed paths to `/en`.

### 1.2 Cap indexable pages at 50

Until the site meets the criteria in §3, **at most 50 URLs should be indexable**. That count includes the homepage, `/blog`, author pages, topic hubs and the trust pages (`/contact`, `/privacy`, `/terms`).

- Mark every page beyond the cap with `noindex: true` in its frontmatter. The page still renders and passes link equity (`follow` stays on). It is automatically left out of `sitemap.xml`.
- To count indexable pages, run `npm run seo:audit` against a running build. It crawls the sitemap and prints `Auditing N URLs`. Keep N ≤ 50.
- **Choose the 50 deliberately.** Pick your strongest pages first: the ones that match a clear search intent and that you'd be happy for a stranger to land on.
- Don't use `robots.txt` `Disallow` to hide pages. A blocked URL can't be crawled, so Google never sees its `noindex` and may index the bare URL anyway. Use `noindex` instead.

### 1.3 Keep the sitemap small and clean

The sitemap is your list of recommended pages, not an inventory. It should list **only canonical, indexable pages that return 200**.

Already excluded by the template: `/search`, the HTML `/sitemap`, `/blog/page/N`, `/blog/tags/*`, and any post marked `noindex`.

At launch, also consider removing these from `staticEntries` in `app/sitemap.ts`:
- `/authors` and `/authors/*` if the site has a single author. Keep one strong about/author page and link it from your posts.
- Topic hubs (`/topics/*`) until a series has **at least 3** published posts. A hub with one or two links is a thin page.

Every URL in the sitemap should be linked from somewhere on the site. The sitemap speeds up discovery, but it doesn't replace internal links.

### 1.4 No placeholder or sample content

Before the domain goes live:
- Replace or delete the sample posts (`welcome-to-the-blog`, `seo-checklist`) and their stock images.
- Replace the placeholder text in `/privacy` and `/terms`, or mark those pages `noindex` until real policies exist.
- Set real author details. `author: "Your Name"` with no bio signals low trust.
- Set `NEXT_PUBLIC_SITE_URL`. Canonicals, hreflang, the sitemap and Open Graph tags are all built from it.

### 1.5 A quality bar for every indexable page

- **One search intent per page.** Two pages targeting the same query compete with each other (keyword cannibalization). Merge them, and redirect the weaker one via `redirects.json`.
- **Substance over length.** `npm run lint:content` warns below 300 words for posts. That's a minimum, not a target: answer the query completely and better than the current top results.
- **Show experience and expertise (E-E-A-T).** Include a named author with relevant credentials, first-hand examples, original screenshots or data, and sources for claims.
- **Honest dates.** Only bump `updated` for meaningful changes. A `lastmod` that moves without real edits teaches Google to ignore it.
- **Unique title and description per page.** The audit flags duplicates.
- **No bulk AI or programmatic pages.** Large batches of templated or lightly edited generated pages are exactly what Google's scaled-content and helpful-content systems demote, and the demotion can apply site-wide.

### 1.6 Internal linking

- Every indexable page should be reachable within **3 clicks** of the homepage and linked from **at least 2** other pages.
- Link new posts from relevant older posts, not just from the blog index.
- Use descriptive anchor text, not "click here".
- Orphan pages (linked from nothing) are slow to be discovered and rarely rank.

---

## 2. Launch checklist

- [ ] `NEXT_PUBLIC_SITE_URL` is set to the production origin. Pick www or apex and redirect the other one at the DNS/CDN.
- [ ] `npm run build`, `npm run lint:content` and `npm run seo:audit` pass with 0 errors.
- [ ] The sitemap lists ≤ 50 URLs, all returning 200, all self-canonical.
- [ ] `robots.txt` allows crawling and points to the sitemap.
- [ ] Google Search Console and Bing Webmaster Tools are verified, and the sitemap is submitted to both.
- [ ] IndexNow is configured (`NEXT_PUBLIC_INDEXNOW_KEY`) and `npm run indexnow` runs after deploys.
- [ ] Core Web Vitals pass on mobile (the template ships web-vitals reporting).
- [ ] Every page has a real Open Graph image, title and description.
- [ ] Analytics is set up, so you can measure the criteria in §3.

---

## 3. When to grow

Expand only when the data says the site has earned it. Check the Search Console **Page indexing** report weekly.

**You're ready to raise the cap when:**
- ≥ 80% of submitted URLs are indexed, and have been stable for at least 4 weeks.
- "Crawled – currently not indexed" is small and not growing. A growing count is Google's verdict on quality: improve or remove those pages before adding more.
- Indexed pages are earning impressions, and some are earning clicks.

**How to grow:**
- Lift `noindex` in **batches of about 10** pages. Wait until a batch is indexed before releasing the next.
- Make tag pages indexable only for tags with **5 or more** strong posts, and give each one an intro paragraph so it's more than a list of links.
- Publish steadily (for example, 1–3 strong posts a week) rather than in bursts.

**Warning signs. Pause and fix before growing:**
- "Discovered – currently not indexed" keeps climbing: Google doesn't yet value the site enough to crawl it all.
- Indexed pages drop out of the index.
- Impressions fall after adding a batch: the new pages are dragging down the average.

---

## 4. Adding a second language

Add a locale only when English has traction **and** there's evidence of demand in that market (keyword research in the target language and country).

- Use **human or human-reviewed translations** only. Machine-translated pages count as thin content.
- Translate selectively. Start with your best-performing English pages, not the whole site.
- Translate titles, descriptions, image alt text and structured data, not just the body.
- Hreflang must be reciprocal and point only at pages that exist and are indexable. The template generates it from the content that actually exists, so don't create empty or stub translations.
- Apply the same cap per locale: about 50 indexable pages for the new language until it meets the criteria in §3 on its own.

To re-enable a locale, reverse the steps in §1.1: add it to `LOCALES`, restore its dictionary and copy entries, and add its content folder.

---

## 5. Never

- Change published URLs without a 301 in `redirects.json`.
- Combine `noindex` with a `robots.txt` block on the same URL.
- Canonicalize to a URL that is noindexed, redirected or returns 404.
- Put noindexed, redirected or 404 URLs in the sitemap.
- Mass-publish auto-generated, scraped or spun content.
- Buy links or join link schemes.
- Leave sample posts, placeholder legal text or "Your Name" bylines on a live domain.
