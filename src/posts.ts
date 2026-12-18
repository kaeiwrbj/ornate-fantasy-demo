import { newestFirst, parsePost } from './parsePost'

// every .md file in src/posts is a post; the file name is its id
const files = import.meta.glob<string>('./posts/*.md', { query: '?raw', import: 'default', eager: true })

export const POSTS = Object.entries(files)
  .map(([path, raw]) => parsePost(path.slice('./posts/'.length, -'.md'.length), raw))
  .sort(newestFirst)
