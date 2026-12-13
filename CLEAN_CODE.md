# Clean code

Principles from Robert C. Martin's *Clean Code*, one section per chapter, summarized and adapted to this stack (Next.js App Router, React Server Components, TypeScript strict, Tailwind/shadcn). This is a working checklist, not a copy of the book.

When a rule conflicts with an established pattern in this codebase, follow the codebase and point out the conflict.

---

## 1. Clean code
- Code gets read far more often than it gets written, so optimize for the reader.
- Clean code does one thing well, has no surprises, and looks like someone cared about it.
- **Boy Scout Rule:** leave every file you touch a little cleaner than you found it, but only within the scope of the task (see §14).
- A mess slows every later change. "We'll clean it up later" rarely happens.

## 2. Meaningful names
- Names show intent: `publishedPosts`, not `list` or `data2`.
- Don't mislead or encode types: no `postList` for a `Set`, no Hungarian notation, no `I`/`T` prefixes on interfaces and types.
- Make distinctions meaningful: `getPost` vs `getPostData` vs `getPostInfo` is noise.
- Names should be pronounceable and searchable. Replace magic numbers with named constants (`POSTS_PER_PAGE`).
- Components and types are nouns (`PostCard`). Functions are verbs (`getRelatedPosts`). Booleans read as questions (`isDraft`, `hasCover`). Hooks start with `use`.
- Pick one word per concept and use it everywhere (`get` vs `fetch` vs `load`: choose one per meaning).
- Prefer domain names (post, series, locale, frontmatter) over generic ones (item, thing, obj).
- The length of a name should match its scope: `i` is fine in a three-line loop, but not in a module export.

## 3. Functions
- Keep them small, and smaller than that. A function does **one thing** at **one level of abstraction**.
- Code should read top-down: each function is followed by the lower-level helpers it calls.
- Replace `switch` chains on a type with a lookup map or discriminated-union handlers kept in one place.
- Use few arguments: 0–2 is ideal. For 3 or more, pass an options object with a named type.
- No boolean flag arguments (`render(post, true)`). Split them into two functions or use a named option.
- **No side effects that the name hides.** A `get*` function never writes, mutates or redirects.
- Command/query separation: a function either does something or answers something, never both.
- Throw errors instead of returning error codes (see §7).
- DRY: extract duplicated logic, but only after it actually repeats (the rule of three).

## 4. Comments
- A comment is often a sign the code isn't clear enough. Rewrite the code before you reach for a comment.
- **Good comments:** the reason behind a non-obvious decision, warnings about consequences, links to specs or bugs, `TODO(owner): …` with an owner, and TSDoc on exported library-style APIs.
- **Bad comments:** restating the code, journal or changelog comments (git has that), commented-out code, misleading or stale comments, closing-brace markers, attribution banners, noise like `// constructor`.
- Never leave commented-out code. Delete it.

## 5. Formatting
- Prettier/ESLint conventions win, so don't hand-format against them.
- Files are like newspapers: the high-level export comes first and the details follow below.
- Use vertical whitespace to separate concepts and keep related lines together. Declare variables close to where they're used.
- Keep lines short enough to read without horizontal scrolling.
- Team rules beat personal style: match the surrounding file.

## 6. Objects and data structures
- **Objects** hide data behind behavior. **Data structures** expose data and have no behavior. Don't mix the two halfway.
- In this codebase, prefer plain typed data (`Post`, `Frontmatter`) plus pure functions in `lib/` that operate on it.
- **Law of Demeter:** don't reach through chains (`post.author.profile.links.twitter`). Ask the owner for what you need, or pass in the narrow value.
- Make data immutable by default (`readonly`, `as const`, no mutating arguments).
- Use discriminated unions instead of optional fields that only make sense together.

## 7. Error handling
- Use exceptions (`throw`) rather than sentinel values or error codes.
- Write the error path first: decide what happens on failure before writing the happy path.
- Give context: error messages say what failed and with which input (`Invalid frontmatter in content/en/foo.md: missing "date"`).
- Wrap third-party errors at the boundary into errors that mean something here.
- **Don't return `null`, and don't pass `null`** when you can avoid it. Return empty arrays, use `notFound()` for missing routes, and use `undefined` only where TypeScript models it explicitly.
- In Next.js, use the framework's mechanisms (`notFound()`, `redirect()`, `error.tsx`/`global-error.tsx`) instead of ad-hoc handling.
- Never swallow errors silently (`catch {}`). Handle them, rethrow them, or log them with a reason.

## 8. Boundaries
- Wrap third-party APIs (markdown pipeline, image sizing, analytics) behind small modules in `lib/` so the rest of the app depends on *our* interface.
- Don't pass third-party types around the codebase. Convert them to our own types at the edge.
- Validate everything that comes from outside: frontmatter, route params, search params, env vars, fetched JSON.
- When adopting a new library, write a small throwaway exploration to learn its behavior before building on it.
- Read the version-specific docs (`node_modules/next/dist/docs/`) instead of relying on memory.

## 9. Unit tests
- This repo has no test runner yet. Until it does, `lint:content`, `seo:audit`, type-checking and `build` are the safety net, and they must pass.
- If you add tests: **F.I.R.S.T.** (Fast, Independent, Repeatable, Self-validating, Timely).
- One concept per test, with a clear Arrange–Act–Assert structure (Given/When/Then).
- Test code is production code: keep it just as clean and readable.
- Pure functions in `lib/` are the first candidates for tests.

## 10. Classes (modules and components)
- **Single Responsibility:** a module or component has one reason to change. `post-card.tsx` renders a card. It does not fetch posts.
- **High cohesion:** everything in a module works on the same concepts. If half the exports never touch the other half, split it.
- Keep modules small and well named. If you can't name it without "and", "Manager" or "Helper", it does too much.
- **Open/Closed:** add new variants by extending (a new map entry, a new `cva` variant) rather than editing a growing conditional.
- **Dependency Inversion:** depend on narrow types and props, not on concrete implementations. Pass data into components instead of having them reach for globals.
- Keep internals private: export only what other modules use.

## 11. Systems
- Separate construction/configuration from use: config lives in `site.config.ts`, `next.config.ts` and `next-md-blog.config.ts`, and the code reads from it.
- Keep concerns separate by layer: routing (`app/`), presentation (`components/`), domain and data logic (`lib/`), content (`content/`), tooling (`scripts/`).
- Use the framework's cross-cutting hooks (`proxy.ts`, metadata APIs, layouts) instead of copying the same logic into every page.
- Start with the simplest architecture that works, and grow it when real needs appear.

## 12. Emergence (simple design)
Kent Beck's four rules, in priority order:
1. It passes all the checks (lint, types, build, content and SEO audits).
2. It contains no duplication.
3. It expresses the programmer's intent.
4. It uses as few modules, functions and abstractions as possible.

## 13. Concurrency
- Server code is shared across requests, so **don't keep per-request data in module-level mutable state**.
- Run independent async work in parallel (`Promise.all`) and keep dependent work sequential. Don't create accidental waterfalls.
- Know what Next.js caches and when it revalidates. Be explicit about caching instead of relying on defaults you haven't checked.
- Keep the code that touches shared resources small, and prefer immutable data passed between async steps.
- Handle every rejected promise: no floating promises.

## 14. Successive refinement
- Get it working, then make it clean. Don't stop at "it works".
- Refactor in **small steps**, keeping every check green after each step.
- Don't make big rewrites in one go. Split refactoring and behavior changes into separate commits.

## 15–16. Case studies (refactoring existing code)
- Read and understand the code (and run its checks) before changing it.
- Improve names, extract functions, remove dead code and duplication, and simplify conditionals, one step at a time.
- Critiquing code is not criticizing its author. Code reviews focus on the code.

## 17. Smells and heuristics (review checklist)
**Comments:** inappropriate info, obsolete, redundant, poorly written, commented-out code.
**Environment:** building or checking takes more than one command. Use the `npm run` scripts.
**Functions:** too many arguments, output arguments, flag arguments, dead functions.
**General**
- Duplication, in all its forms (copied code, repeated conditionals, parallel switches).
- Code at the wrong level of abstraction, or base modules that depend on their consumers.
- Too much exposed information, dead code, large vertical gaps between related code.
- Inconsistency: do similar things the same way.
- Clutter: unused variables, imports, props or defaults.
- Artificial coupling, feature envy (a function that mostly uses another module's data), selector/flag arguments.
- Obscured intent, misplaced responsibility, unclear names.
- Magic numbers and strings. Use named constants.
- Positive conditionals that are encapsulated (`if (isPublished(post))`, not `if (!post.draft && post.date <= now)`).
- Hidden temporal coupling: make required call order explicit through arguments and return values.
- Boundary conditions not handled (empty lists, the last page, a missing locale, a missing image).
- Overridden safeties: disabled lint rules, `@ts-ignore`, `as any`, skipped checks.
**TypeScript (in place of the book's Java items):** avoid wildcard re-export soup, no `enum` where a union or `as const` works, and don't inherit constants from unrelated modules.
**Names:** descriptive, at the right abstraction level, standard vocabulary, unambiguous, length matched to scope, side effects named.
**Tests:** insufficient, untested boundaries, ignored or skipped tests, slow tests.
