import { ITEMS, money, priceOf } from './shopData'

interface Props {
  // one entry per unit added, so duplicates mean quantity
  cart: number[]
  onChange: (next: number[]) => void
  onBrowse: () => void
}

const CartPage = ({ cart, onChange, onBrowse }: Props) => {
  const ids = [...new Set(cart)]
  const lines = ids
    .map((id) => ({ item: ITEMS.find((i) => i.id === id), qty: cart.filter((x) => x === id).length }))
    .filter((line): line is { item: (typeof ITEMS)[number]; qty: number } => line.item !== undefined)

  const total = lines.reduce((sum, line) => sum + priceOf(line.item) * line.qty, 0)

  const removeOne = (id: number) => {
    const i = cart.indexOf(id)
    onChange(cart.filter((_, j) => j !== i))
  }

  return (
    <div className="frame">
      <h2>Your Cart</h2>

      {lines.length === 0 ? (
        <p>
          Your cart is empty. <button className="link" onClick={onBrowse}>Browse the shop &raquo;</button>
        </p>
      ) : (
        <>
          <table className="cart" cellPadding={4} cellSpacing={0}>
            <thead>
              <tr>
                <th>Item</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Subtotal</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {lines.map(({ item, qty }) => (
                <tr key={item.id}>
                  <td>
                    <div className="cart-item">
                      {/* placeholder until items have photos */}
                      <div className="cart-photo" aria-hidden="true">
                        image
                      </div>
                      {item.name}
                    </div>
                  </td>
                  <td>{money(priceOf(item))}</td>
                  <td>
                    <button className="link" aria-label={`Remove one ${item.name}`} onClick={() => removeOne(item.id)}>
                      &minus;
                    </button>{' '}
                    {qty}{' '}
                    <button
                      className="link"
                      aria-label={`Add one more ${item.name}`}
                      onClick={() => onChange([...cart, item.id])}
                    >
                      +
                    </button>
                  </td>
                  <td>{money(priceOf(item) * qty)}</td>
                  <td>
                    <button className="link" onClick={() => onChange(cart.filter((x) => x !== item.id))}>
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="cart-total">
            <strong>Total: {money(total)}</strong>
          </p>
          <p>
            <button type="button" disabled>
              Checkout
            </button>{' '}
            <small>Checkout is not set up yet.</small>
          </p>
          <p>
            <button className="link" onClick={() => onChange([])}>
              Empty cart
            </button>{' '}
            &middot;{' '}
            <button className="link" onClick={onBrowse}>
              Keep shopping &raquo;
            </button>
          </p>
        </>
      )}
    </div>
  )
}

export default CartPage
