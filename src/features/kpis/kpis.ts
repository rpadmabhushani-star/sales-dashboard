import type { Order } from '../sales/types'

export interface Kpis {
  revenue: number
  profit: number
  orders: number
  averageOrderValue: number
}

export function computeKpis(orders: Order[]): Kpis {
  const revenue = orders.reduce((sum, o) => sum + o.revenue, 0)
  const profit = orders.reduce((sum, o) => sum + o.profit, 0)

  return {
    revenue,
    profit,
    orders: orders.length,
    averageOrderValue: orders.length ? revenue / orders.length : 0,
  }
}

// Returns null when there is nothing to compare against
export function percentChange(current: number, previous: number): number | null {
  if (previous === 0) return null
  return ((current - previous) / Math.abs(previous)) * 100
}