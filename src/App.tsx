import { useState, type FormEvent } from 'react'

interface Post {
  id: number
  title: string
  body: string
  date: string
}

type View = 'home' | 'posts' | 'contact'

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
  { view: 'contact', label: 'Contact me' },
]

const App = () => {
  const [posts, setPosts] = useState<Post[]>(loadPosts)
  const [view, setView] = useState<View>('home')
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')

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

  const postList = (list: Post[]) =>
    list.length === 0 ? (
      <p>No posts yet. Write the first one above!</p>
    ) : (
      list.map((post) => (
        <div className="post" key={post.id}>
          <h3>{post.title}</h3>
          <small>Posted {post.date}</small>
          <p className="entry">{post.body}</p>
        </div>
      ))
    )

  return (
    <table className="page" cellPadding={0} cellSpacing={0}>
      <tbody>
        <tr>
          <td className="banner" colSpan={2}>
            <h1>~ my little corner of the web ~</h1>
            <p className="tagline">best viewed at 800x600</p>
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
