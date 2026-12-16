import { useAppDispatch, useAppSelector } from './app/hooks'
import EmptyState from './components/EmptyState'
import ErrorState from './components/ErrorState'
import Skeleton from './components/Skeleton'
import FilterBar from './features/filters/FilterBar'
import { resetFilters } from './features/filters/filtersSlice'
import KpiCards from './features/kpis/kpisCards'
import { useGetSalesQuery } from './features/sales/salesApi'
import { selectFilteredOrders } from './features/sales/selectors'

function App() {
  const dispatch = useAppDispatch()
  const { data, isError, isFetching, refetch } = useGetSalesQuery()
  const filtered = useAppSelector(selectFilteredOrders)

  function renderContent() {
    if (data) {
      return (
        <>
          <FilterBar />
          {filtered.length === 0 ? (
            <EmptyState
              message="No orders match these filters."
              onReset={() => dispatch(resetFilters())}
            />
          ) : (
            <>
              <KpiCards />
              <p>
                Showing {filtered.length} of {data.length} orders.
              </p>
            </>
          )}
        </>
      )
    }
    if (isError && !isFetching) {
      return <ErrorState message="Could not load sales data." onRetry={refetch} />
    }
    return <Skeleton />
  }

  return (
    <main className="app">
      <h1>Sales Analytics Dashboard</h1>
      {renderContent()}
    </main>
  )
}

export default App