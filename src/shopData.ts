export type Category = 'Items' | 'Weapons' | 'Armor'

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
  { id: 1, name: 'Potion', category: 'Items', price: 5 },
  { id: 2, name: 'Hi-Potion', category: 'Items', price: 15, salePrice: 12, badge: 'SALE' },
  { id: 3, name: 'Ether', category: 'Items', price: 18 },
  { id: 4, name: 'Antidote', category: 'Items', price: 3 },
  { id: 5, name: 'Phoenix Feather', category: 'Items', price: 25, badge: 'NEW' },
  { id: 6, name: 'Tent', category: 'Items', price: 20 },
  { id: 7, name: 'Mythril Sword', category: 'Weapons', price: 60, badge: 'NEW' },
  { id: 8, name: 'Oak Staff', category: 'Weapons', price: 30 },
  { id: 9, name: 'Throwing Knives', category: 'Weapons', price: 16, salePrice: 9.5, badge: 'SALE' },
  { id: 10, name: 'Leather Cap', category: 'Armor', price: 9 },
  { id: 11, name: 'Mage Robe', category: 'Armor', price: 35 },
  { id: 12, name: 'Dragon Shield', category: 'Armor', price: 75, badge: 'NEW' },
  { id: 13, name: 'Mega Potion', category: 'Items', price: 40 },
  { id: 14, name: 'Hi-Ether', category: 'Items', price: 45 },
  { id: 15, name: 'Elixir', category: 'Items', price: 90, badge: 'NEW' },
  { id: 16, name: 'Eye Drops', category: 'Items', price: 4 },
  { id: 17, name: 'Holy Water', category: 'Items', price: 14 },
  { id: 18, name: 'Smoke Bomb', category: 'Items', price: 8, salePrice: 6, badge: 'SALE' },
  { id: 19, name: 'Warp Scroll', category: 'Items', price: 22 },
  { id: 20, name: 'Bronze Dagger', category: 'Weapons', price: 12 },
  { id: 21, name: 'Hunting Bow', category: 'Weapons', price: 28 },
  { id: 22, name: 'Battle Axe', category: 'Weapons', price: 42 },
  { id: 23, name: 'Iron Spear', category: 'Weapons', price: 34, salePrice: 26, badge: 'SALE' },
  { id: 24, name: 'War Hammer', category: 'Weapons', price: 48 },
  { id: 25, name: 'Flame Rod', category: 'Weapons', price: 55, badge: 'NEW' },
  { id: 26, name: 'Moonlit Katana', category: 'Weapons', price: 85, badge: 'NEW' },
  { id: 27, name: 'Wooden Buckler', category: 'Armor', price: 11 },
  { id: 28, name: 'Chainmail', category: 'Armor', price: 38 },
  { id: 29, name: 'Iron Helm', category: 'Armor', price: 24 },
  { id: 30, name: 'Silver Gauntlets', category: 'Armor', price: 32, salePrice: 27.5, badge: 'SALE' },
  { id: 31, name: 'Winged Boots', category: 'Armor', price: 50 },
  { id: 32, name: 'Guardian Ring', category: 'Armor', price: 65 },
]

export const priceOf = (item: Item) => item.salePrice ?? item.price
export const money = (n: number) => `$${n.toFixed(2)}`
