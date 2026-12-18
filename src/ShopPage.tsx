import { useState } from 'react'
import { ITEMS, money, priceOf, type Category, type Item } from './shopData'

const PAGE_SIZE = 12

const PRICE_CAPS = [
  { value: 'any', label: 'Any price', max: Infinity },
  { value: '10', label: 'Under $10', max: 10 },
  { value: '20', label: 'Under $20', max: 20 },
]

type Sort = 'name' | 'new' | 'sale' | 'price-asc' | 'price-desc'

interface Props {
  cartCount: number
  onAdd: (item: Item) => void
}

const ShopPage = ({ cartCount, onAdd }: Props) => {
  const [category, setCategory] = useState<'All' | Category>('All')
  const [priceCap, setPriceCap] = useState('any')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<Sort>('name')
  const [page, setPage] = useState(1)
  const [notice, setNotice] = useState('')

  const max = PRICE_CAPS.find((c) => c.value === priceCap)?.max ?? Infinity
  const q = query.trim().toLowerCase()

  const matches = ITEMS.filter(
    (item) =>
      (category === 'All' || item.category === category) &&
      priceOf(item) <= max &&
      item.name.toLowerCase().includes(q),
  )

  const sorted = [...matches].sort((a, b) => {
    if (sort === 'price-asc') return priceOf(a) - priceOf(b)
    if (sort === 'price-desc') return priceOf(b) - priceOf(a)
    // new or on-sale items go to the front, and each group stays in name order
    const isFirst = (item: Item) =>
      (sort === 'new' && item.badge === 'NEW') || (sort === 'sale' && item.salePrice !== undefined)
    return Number(isFirst(b)) - Number(isFirst(a)) || a.name.localeCompare(b.name)
  })

  const pageCount = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE))
  const safePage = Math.min(page, pageCount)
  const visible = sorted.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  const reset = () => {
    setCategory('All')
    setPriceCap('any')
    setQuery('')
    setSort('name')
    setPage(1)
  }

  const addToCart = (item: Item) => {
    onAdd(item)
    setNotice(`Added ${item.name} to your cart.`)
  }

  return (
    <div className="frame">
      <h2>Shop</h2>
      <p>Browse the wares. Checkout is not set up yet.</p>
      <p>
        Cart: {cartCount} item(s){notice && <> &mdash; {notice}</>}
      </p>

      <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
        <label className="search">
          Search{' '}
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setPage(1)
            }}
            placeholder="item name"
          />
        </label>
        <label>
          Category{' '}
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value as 'All' | Category)
              setPage(1)
            }}
          >
            {['All', 'Items', 'Weapons', 'Armor'].map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <label>
          Price{' '}
          <select
            value={priceCap}
            onChange={(e) => {
              setPriceCap(e.target.value)
              setPage(1)
            }}
          >
            {PRICE_CAPS.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          Sort{' '}
          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value as Sort)
              setPage(1)
            }}
          >
            <option value="name">Name</option>
            <option value="new">New first</option>
            <option value="sale">On sale first</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </label>
        <button type="button" className="link reset" onClick={reset}>
          reset filters
        </button>
      </form>

      <p>
        <small>{sorted.length} item(s) found</small>
      </p>

      {visible.length === 0 ? (
        <p>No items match these filters.</p>
      ) : (
        <ul className="shop-grid">
          {visible.map((item) => (
            <li className="shop-card" key={item.id}>
              <div className="shop-img" role="img" aria-label={`${item.name}, placeholder image`}>
                {item.badge && <span className="badge">{item.badge}</span>}
                image
              </div>
              <strong>{item.name}</strong>
              <div className="price">
                {item.salePrice !== undefined && <s>{money(item.price)} </s>}
                {money(priceOf(item))}
              </div>
              <button className="link" onClick={() => addToCart(item)} aria-label={`Add ${item.name} to cart`}>
                Add to cart
              </button>
            </li>
          ))}
        </ul>
      )}

      {pageCount > 1 && (
        <p className="pager">
          <button className="link" disabled={safePage === 1} onClick={() => setPage(safePage - 1)}>
            &laquo; Prev
          </button>{' '}
          Page {safePage} of {pageCount}{' '}
          <button className="link" disabled={safePage === pageCount} onClick={() => setPage(safePage + 1)}>
            Next &raquo;
          </button>
        </p>
      )}
    </div>
  )
}

export default ShopPage
