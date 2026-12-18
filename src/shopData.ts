export type Category = 'Potions' | 'Weapons' | 'Armor'

export interface Item {
  id: number
  name: string
  category: Category
  price: number
  salePrice?: number
  badge?: 'NEW' | 'SALE'
}

// placeholder catalogue; replace with real items later
export const ITEMS: Item[] = [
  { id: 1, name: 'Healing Draught', category: 'Potions', price: 4.5 },
  { id: 2, name: 'Mana Tonic', category: 'Potions', price: 6, salePrice: 4.5, badge: 'SALE' },
  { id: 3, name: 'Elixir of Dawn', category: 'Potions', price: 12, badge: 'NEW' },
  { id: 4, name: 'Iron Sword', category: 'Weapons', price: 18 },
  { id: 5, name: 'Oak Longbow', category: 'Weapons', price: 24, badge: 'NEW' },
  { id: 6, name: 'Silver Dagger', category: 'Weapons', price: 15, salePrice: 11, badge: 'SALE' },
  { id: 7, name: 'Leather Vest', category: 'Armor', price: 22 },
  { id: 8, name: 'Chain Coif', category: 'Armor', price: 9 },
  { id: 9, name: 'Knight Shield', category: 'Armor', price: 30, badge: 'NEW' },
  { id: 10, name: 'Traveler Cloak', category: 'Armor', price: 14, salePrice: 10, badge: 'SALE' },
  { id: 11, name: 'Scroll of Haste', category: 'Potions', price: 8 },
  { id: 12, name: 'Ash Staff', category: 'Weapons', price: 27 },
]

export const priceOf = (item: Item) => item.salePrice ?? item.price
export const money = (n: number) => `$${n.toFixed(2)}`
