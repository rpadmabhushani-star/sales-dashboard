import { createSelector } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'
import { previousRange } from '../../utils/dates'
import type { FiltersState } from '../filters/filtersSlice'
import { computeKpis } from '../kpis/kpis'
import { salesApi } from './salesApi'
import type { Order } from './types'

export function filterOrders(orders: Order[], filters: FiltersState): Order[] {
  return orders.filter(
    (order) =>
      (!filters.from || order.date >= filters.from) &&
      (!filters.to || order.date <= filters.to) &&
      (filters.region === 'All' || order.region === filters.region) &&
      (filters.category === 'All' || order.category === filters.category),
  )
}

const selectSalesResult = salesApi.endpoints.getSales.select()

const selectFilters = (state: RootState) => state.filters

// Recalculates only when the loaded data or the filters change
export const selectFilteredOrders = createSelector(
  [selectSalesResult, selectFilters],
  (result, filters) => filterOrders(result.data ?? [], filters),
)

export const selectKpis = createSelector([selectFilteredOrders], computeKpis)

// KPIs for the period just before the selected dates (same region and category).
// null when both dates are not set, or when that period has no orders.
export const selectPreviousKpis = createSelector(
  [selectSalesResult, selectFilters],
  (result, filters) => {
    const range = previousRange(filters.from, filters.to)
    if (!range) return null

    const orders = filterOrders(result.data ?? [], { ...filters, ...range })
    return orders.length ? computeKpis(orders) : null
  },
)