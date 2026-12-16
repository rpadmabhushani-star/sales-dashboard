const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

const number = new Intl.NumberFormat('en-IN')

export const formatCurrency = (value: number) => currency.format(value)
export const formatNumber = (value: number) => number.format(value)

export function formatPercent(value: number): string {
  return `${Math.abs(value).toFixed(1)}%`
}