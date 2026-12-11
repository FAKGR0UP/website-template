import GithubSlugger from "github-slugger";

export type TocItem = {
  depth: number;
  slug: string;
  text: string;
};

/**
 * Reduce inline markdown to the text a reader sees, which is also what
 * rehype-slug slugs: link and image text without URLs, no emphasis markers,
 * no code backticks, no inline HTML tags.
 */
function toPlainText(markdown: string): string {
  return markdown
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/!?\[([^\]]*)\]\[[^\]]*\]/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/`/g, "")
    .replace(/(\*\*|\*|~~)(.+?)\1/g, "$2")
    .replace(/(^|\W)(__|_)(.+?)\2(?=\W|$)/g, "$1$3");
}

/**
 * Extract h2 / h3 headings from raw markdown for a table of contents.
 * Skips fenced code blocks so `# inside code` does not register.
 *
 * Slugs must match the ids rehype-slug puts on the rendered headings, so this
 * uses the same slugger (github-slugger), fed the same plain text, and counts
 * every heading level so duplicate suffixes (`-1`, `-2`) line up.
 */
export function extractHeadings(markdown: string): TocItem[] {
  const slugger = new GithubSlugger();
  const items: TocItem[] = [];
  let inFence = false;
  for (const raw of markdown.split(/\r?\n/)) {
    const line = raw.trimEnd();
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const match = /^(#{1,6})\s+(.+?)(?:\s+#+)?\s*$/.exec(line);
    if (!match) continue;
    const depth = match[1].length;
    const text = toPlainText(match[2]);
    const slug = slugger.slug(text);
    if (depth === 2 || depth === 3) items.push({ depth, text, slug });
  }
  return items;
}
