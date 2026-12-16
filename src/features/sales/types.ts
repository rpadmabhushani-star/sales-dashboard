export type Region = 'North' | 'South' | 'East' | 'West'
export type Category = 'Electronics' | 'Furniture' | 'Office Supplies' | 'Clothing'

export interface Order {
  id: string
  date: string // YYYY-MM-DD
  region: Region
  category: Category
  product: string
  quantity: number
  revenue: number // INR
  profit: number // INR, can be negative
}
