export interface Post {
  slug: string
  title: string
  date: string
  body: string
}

// Reads the optional "key: value" block between --- lines at the top of a post.
// shortcut: plain one-line values only, switch to a YAML parser if posts need lists or nesting
export function parsePost(slug: string, raw: string): Post {
  const match = raw.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/)
  const meta: Record<string, string> = {}
  for (const line of match?.[1].split(/\r?\n/) ?? []) {
    const colon = line.indexOf(':')
    if (colon > 0) meta[line.slice(0, colon).trim()] = line.slice(colon + 1).trim().replace(/^(["'])(.*)\1$/, '$2')
  }
  return {
    slug,
    title: meta.title || slug,
    date: meta.date ?? '',
    body: raw.slice(match?.[0].length ?? 0).trim(),
  }
}

// newest first; works on plain text because dates are written year-month-day
export const newestFirst = (a: Post, b: Post) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug)
