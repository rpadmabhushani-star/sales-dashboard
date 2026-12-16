import { useAppDispatch, useAppSelector } from '../../app/hooks'
import type { Category, Region } from '../sales/types'
import { CATEGORIES, REGIONS } from './options'
import styles from './FilterBar.module.scss'
import {
  resetFilters,
  setCategory,
  setFrom,
  setRegion,
  setTo,
} from './filtersSlice'

function FilterBar() {
  const dispatch = useAppDispatch()
  const { from, to, region, category } = useAppSelector((state) => state.filters)

  return (
    <form className={styles.bar} onSubmit={(e) => e.preventDefault()}>
      <label className={styles.field}>
        From
        <input
          type="date"
          value={from}
          max={to || undefined}
          onChange={(e) => dispatch(setFrom(e.target.value))}
        />
      </label>

      <label className={styles.field}>
        To
        <input
          type="date"
          value={to}
          min={from || undefined}
          onChange={(e) => dispatch(setTo(e.target.value))}
        />
      </label>

      <label className={styles.field}>
        Region
        <select
          value={region}
          onChange={(e) => dispatch(setRegion(e.target.value as Region | 'All'))}
        >
          <option value="All">All regions</option>
          {REGIONS.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </label>

      <label className={styles.field}>
        Category
        <select
          value={category}
          onChange={(e) => dispatch(setCategory(e.target.value as Category | 'All'))}
        >
          <option value="All">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </label>

      <button type="button" className={styles.reset} onClick={() => dispatch(resetFilters())}>
        Reset
      </button>
    </form>
  )
}

export default FilterBar