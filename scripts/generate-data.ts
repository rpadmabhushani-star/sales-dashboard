import { writeFileSync } from 'node:fs'
import type { Category, Order, Region } from '../src/features/sales/types.ts'

// Seeded random number generator: the same seed gives the same data every run
let seed = 42
function random(): number {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

const pick = <T>(items: T[]): T => items[Math.floor(random() * items.length)]

const regions: Region[] = ['North', 'South', 'East', 'West']

// [product name, unit price in INR]
const catalog: Record<Category, [string, number][]> = {
  Electronics: [['Laptop', 55000], ['Monitor', 12000], ['Headphones', 2500]],
  Furniture: [['Office Chair', 7500], ['Desk', 11000], ['Bookshelf', 4500]],
  'Office Supplies': [['Notebook Pack', 300], ['Pen Set', 200], ['Printer Paper', 450]],
  Clothing: [['T-Shirt', 600], ['Jacket', 2800], ['Sneakers', 3500]],
}
const categories = Object.keys(catalog) as Category[]

const start = Date.UTC(2025, 0, 1)
const end = Date.UTC(2026, 10, 30)
const dayMs = 24 * 60 * 60 * 1000
const totalDays = (end - start) / dayMs + 1

const orders: Order[] = Array.from({ length: 1500 }, () => {
  const category = pick(categories)
  const [product, price] = pick(catalog[category])
  const quantity = 1 + Math.floor(random() * 5)
  const revenue = Math.round(price * quantity * (0.9 + random() * 0.2))
  const margin = -0.1 + random() * 0.4 // -10% to +30%
  const date = new Date(start + Math.floor(random() * totalDays) * dayMs)

  return {
    id: '',
    date: date.toISOString().slice(0, 10),
    region: pick(regions),
    category,
    product,
    quantity,
    revenue,
    profit: Math.round(revenue * margin),
  }
})

orders.sort((a, b) => a.date.localeCompare(b.date))
orders.forEach((order, i) => {
  order.id = `ORD-${String(i + 1).padStart(4, '0')}`
})

writeFileSync('public/data/sales.json', JSON.stringify(orders))
console.log(`Wrote ${orders.length} orders to public/data/sales.json`)
