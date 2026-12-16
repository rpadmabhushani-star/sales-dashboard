import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Category, Region } from '../sales/types'

export interface FiltersState {
  from: string // YYYY-MM-DD, empty string means no limit
  to: string
  region: Region | 'All'
  category: Category | 'All'
}

export const initialFilters: FiltersState = {
  from: '',
  to: '',
  region: 'All',
  category: 'All',
}

const filtersSlice = createSlice({
  name: 'filters',
  initialState: initialFilters,
  reducers: {
    setFrom(state, action: PayloadAction<string>) {
      state.from = action.payload
    },
    setTo(state, action: PayloadAction<string>) {
      state.to = action.payload
    },
    setRegion(state, action: PayloadAction<FiltersState['region']>) {
      state.region = action.payload
    },
    setCategory(state, action: PayloadAction<FiltersState['category']>) {
      state.category = action.payload
    },
    resetFilters() {
      return initialFilters
    },
  },
})

export const { setFrom, setTo, setRegion, setCategory, resetFilters } =
  filtersSlice.actions
export default filtersSlice.reducer