import { useState, type FormEvent } from 'react'
import ShopPage from './ShopPage'
import CartPage from './CartPage'
import type { Item } from './shopData'

interface Post {
  id: number
  title: string
  body: string
  date: string
}

type View = 'home' | 'posts' | 'post' | 'shop' | 'cart' | 'contact'

const STORAGE_KEY = 'blog-posts'

// shortcut: no validation of stored data, a corrupt localStorage value falls back to empty, fine for a demo
function loadPosts(): Post[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
  } catch {
    return []
  }
}

const NAV: { view: View; label: string }[] = [
  { view: 'home', label: 'Home' },
  { view: 'posts', label: 'Posts' },
  { view: 'shop', label: 'Shop' },
  { view: 'cart', label: 'Cart' },
  { view: 'contact', label: 'Contact me' },
]


const excerpt = (text: string) => (text.length > 160 ? text.slice(0, 160) + '...' : text)

const App = () => {
  const [posts, setPosts] = useState<Post[]>(loadPosts)
  const [view, setView] = useState<View>('home')
  const [openId, setOpenId] = useState<number | null>(null)
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  // one entry per unit added, so duplicates mean quantity
  const [cart, setCart] = useState<number[]>([])

  const addToCart = (item: Item) => setCart((c) => [...c, item.id])

  const current = posts.find((p) => p.id === openId)

  const openPost = (id: number) => {
    setOpenId(id)
    setView('post')
  }

  const publish = (e: FormEvent) => {
    e.preventDefault()
    if (!body.trim()) return
    const post: Post = {
      id: Date.now(),
      title: title.trim() || 'untitled',
      body,
      date: new Date().toLocaleString(),
    }
    const next = [post, ...posts]
    setPosts(next)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    setTitle('')
    setBody('')
  }

  const postSummary = (post: Post) => (
    <div className="post" key={post.id}>
      <h3>
        <button className="link" onClick={() => openPost(post.id)}>
          {post.title}
        </button>
      </h3>
      <small>Posted {post.date}</small>
      <p className="entry">{excerpt(post.body)}</p>
      <p>
        <button className="link" onClick={() => openPost(post.id)}>
          Read the full post &raquo;
        </button>
      </p>
    </div>
  )

  const postList = (list: Post[]) =>
    list.length === 0 ? <p>No posts yet. Write the first one above!</p> : list.map(postSummary)

  return (
    <table className="page" cellPadding={0} cellSpacing={0}>
      <tbody>
        <tr>
          <td className="banner" colSpan={2}>
            <h1>~ asdas' world ^_^ ~</h1>
            <p className="tagline">this is my vision</p>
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
                {item.view === 'cart' ? `Cart (${cart.length})` : item.label}
              </button>
            ))}
            <button className="tab login" type="button">
              Login
            </button>
          </td>
        </tr>
        <tr>
          <td className="sidebar">
            <div className="frame">
              <h4>About</h4>
              <p>A personal journal. Write whatever is on your mind.</p>
              <p>
                <small>
                  Note: the window frames are placeholder artwork. Customize them with your own original content.
                </small>
              </p>
            </div>
            <div className="frame">
              <h4>Visitors</h4>
              <p className="counter">000042</p>
            </div>
          </td>
          <td className="content">
            {view === 'home' && (
              <>
                <div className="frame">
                  <h2>Welcome!</h2>
                  <p>Thanks for stopping by. Here are the newest entries.</p>
                </div>

                <form className="frame" onSubmit={publish}>
                  <h4>Write a new post</h4>
                  <p>
                    Title: <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="post title" />
                  </p>
                  <textarea
                    rows={6}
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="type your post here..."
                  />
                  <p>
                    <button type="submit">Post it</button>
                  </p>
                </form>

                {postList(posts.slice(0, 3))}
              </>
            )}

            {view === 'posts' && (
              <div className="frame">
                <h2>All Posts</h2>
                {postList(posts)}
              </div>
            )}

            {view === 'post' && (
              <div className="frame">
                {current ? (
                  <>
                    <h2>{current.title}</h2>
                    <small>Posted {current.date}</small>
                    <p className="entry">{current.body}</p>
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

            {view === 'contact' && (
              <div className="frame">
                <h2>Contact me</h2>
                <p>A contact form is coming soon. For now, check back later!</p>
              </div>
            )}
          </td>
        </tr>
        <tr>
          <td className="footer" colSpan={2}>
            Best viewed in any browser. &copy; my blog
          </td>
        </tr>
      </tbody>
    </table>
  )
}

export default App
