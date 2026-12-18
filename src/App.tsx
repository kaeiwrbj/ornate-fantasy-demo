import { useState } from 'react'
import Markdown from 'react-markdown'
import ShopPage from './ShopPage'
import CartPage from './CartPage'
import Embers from './Embers'
import Sword from './Sword'
import type { Item } from './shopData'
import type { Post } from './parsePost'
import type { Point } from './pendulum'
import { POSTS } from './posts'

interface PostComment {
  id: number
  text: string
  date: string
}

type View = 'home' | 'posts' | 'post' | 'shop' | 'cart'

const COMMENTS_KEY = 'blog-comments'

type Comments = Record<string, PostComment[]> // keyed by post file name

// shortcut: no validation of stored data, a corrupt localStorage value falls back to empty, fine for a demo
function loadComments(): Comments {
  try {
    return JSON.parse(localStorage.getItem(COMMENTS_KEY) ?? '{}')
  } catch {
    return {}
  }
}

const NAV: { view: View; label: string }[] = [
  { view: 'home', label: 'Home' },
  { view: 'posts', label: 'Posts' },
  { view: 'shop', label: 'Shop' },
]

// drops Markdown symbols and keeps link text, since previews are plain text
const excerpt = (markdown: string) => {
  const text = markdown.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/^\s*(#+|>)\s*|[*`]/gm, '')
  return text.length > 160 ? text.slice(0, 160) + '...' : text
}

const App = () => {
  const [comments, setComments] = useState<Comments>(loadComments)
  const [view, setView] = useState<View>('home')
  const [openSlug, setOpenSlug] = useState('')
  const [draft, setDraft] = useState('')
  const [embersOn, setEmbersOn] = useState(true)
  const [swordAt, setSwordAt] = useState<Point | null>(null) // where it was picked up, null once it has faded out
  const [swordOn, setSwordOn] = useState(false)
  // one entry per unit added, so duplicates mean quantity
  const [cart, setCart] = useState<number[]>([])

  const addToCart = (item: Item) => setCart((c) => [...c, item.id])

  const current = POSTS.find((p) => p.slug === openSlug)
  const currentComments = comments[openSlug] ?? []

  const addComment = (slug: string, text: string) => {
    if (!text.trim()) return
    const comment: PostComment = { id: Date.now(), text: text.trim(), date: new Date().toLocaleString() }
    const next = { ...comments, [slug]: [...(comments[slug] ?? []), comment] }
    setComments(next)
    localStorage.setItem(COMMENTS_KEY, JSON.stringify(next))
    setDraft('')
  }

  const openPost = (slug: string) => {
    setOpenSlug(slug)
    setView('post')
  }

  const postSummary = (post: Post) => (
    <div className="post" key={post.slug}>
      <h3>
        <button className="link" onClick={() => openPost(post.slug)}>
          {post.title}
        </button>
      </h3>
      {post.date && <small>Posted {post.date}</small>}
      <p className="entry">{excerpt(post.body)}</p>
      <p>
        <button className="link" onClick={() => openPost(post.slug)}>
          Read the full post &raquo;
        </button>
      </p>
    </div>
  )

  const postList = (list: Post[]) =>
    list.length === 0 ? <p>No posts yet.</p> : list.map(postSummary)

  return (
    <>
    <Embers on={embersOn} />
    {swordAt && <Sword start={swordAt} shown={swordOn} onGone={() => setSwordAt(null)} />}
    <div className="page-frame">
    <table className="page" cellPadding={0} cellSpacing={0}>
      <tbody>
        <tr>
          <td className="banner" colSpan={2}>
            <h1>~ asdas' world ^_^ ~</h1>
            <p className="tagline">a retro jrpg journal project.</p>
          </td>
        </tr>
        <tr>
          <td className="navbar" colSpan={2}>
            {NAV.map((item) => (
              <button
                key={item.view}
                className={view === item.view ? 'tab active' : 'tab'}
                onClick={() => setView(item.view)}
              >
                {item.label}
              </button>
            ))}
            <span className="tabs-right">
              {/* also shown on the cart page itself, so its tab doesn't vanish when clicked */}
              {(view === 'shop' || view === 'cart') && (
                <button className={view === 'cart' ? 'tab active' : 'tab'} onClick={() => setView('cart')}>
                  Cart ({cart.length})
                </button>
              )}
              <button
                className="tab login"
                type="button"
                onClick={(e) => {
                  setSwordOn(!swordOn)
                  // a click during the fade-out brings back the same sword, still swinging
                  if (!swordOn && !swordAt) setSwordAt({ x: e.clientX, y: e.clientY })
                }}
              >
                CLICK ME
              </button>
            </span>
          </td>
        </tr>
        <tr>
          <td className="sidebar">
            <div className="frame">
              <h4>About</h4>
              <p>A personal journal inspired by JRPG fantasy UI and old 2000's web design. a project by asdas.</p>
            </div>
            <div className="frame">
              <h4>Travelers Visited</h4>
              <p className="counter">000042</p>
            </div>
            <p className="ember-toggle">
              <button className="link" onClick={() => setEmbersOn(!embersOn)}>
                {embersOn ? 'turn off embers' : 'turn on embers'}
              </button>
            </p>
          </td>
          <td className="content">
            {view === 'home' && (
              <>
                <div className="frame">
                  <h2>Welcome!</h2>
                  <p>Hello and welcome to my journal! I also have a shop with many wares that will aid you on your treacherous adventure... Take a look!</p>
                </div>

                {postList(POSTS.slice(0, 3))}
              </>
            )}

            {view === 'posts' && (
              <div className="frame">
                <h2>All Posts</h2>
                {postList(POSTS)}
              </div>
            )}

            {view === 'post' && (
              <div className="frame">
                {current ? (
                  <>
                    <h2>{current.title}</h2>
                    {current.date && <small>Posted {current.date}</small>}
                    <div className="markdown">
                      <Markdown>{current.body}</Markdown>
                    </div>

                    <h4>Comments ({currentComments.length})</h4>
                    {currentComments.map((c) => (
                      <div className="post comment" key={c.id}>
                        <small>{c.date}</small>
                        <p className="entry">{c.text}</p>
                      </div>
                    ))}
                    <form
                      className="comment-form"
                      onSubmit={(e) => {
                        e.preventDefault()
                        addComment(current.slug, draft)
                      }}
                    >
                      <textarea
                        rows={2}
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        placeholder="leave a comment..."
                      />
                      <p>
                        <button type="submit">Post comment</button>
                      </p>
                    </form>
                  </>
                ) : (
                  <p>That post could not be found.</p>
                )}
                <p>
                  <button className="link" onClick={() => setView('posts')}>
                    &laquo; Back to all posts
                  </button>
                </p>
              </div>
            )}

            {view === 'shop' && <ShopPage cartCount={cart.length} onAdd={addToCart} />}

            {view === 'cart' && <CartPage cart={cart} onChange={setCart} onBrowse={() => setView('shop')} />}
          </td>
        </tr>
        <tr>
          <td className="footer" colSpan={2}>
            <nav className="social">
              {/* placeholder links, point these at real profiles later */}
              <a href="#" aria-label="Instagram (placeholder)">Instagram</a>
              <a href="#" aria-label="Twitter (placeholder)">Twitter</a>
              <a href="#" aria-label="GitHub (placeholder)">GitHub</a>
            </nav>
               &copy; asdas 2026. All rights reserved.
          </td>
        </tr>
      </tbody>
    </table>
    </div>
    </>
  )
}

export default App
