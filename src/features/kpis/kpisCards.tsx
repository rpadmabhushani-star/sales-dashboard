import { useAppSelector } from '../../app/hooks'
import { formatCurrency, formatNumber, formatPercent } from '../../utils/format'
import { selectKpis, selectPreviousKpis } from '../sales/selectors'
import styles from './KpiCards.module.scss'
import { percentChange } from './kpis'

interface ChangeProps {
  current: number
  previous: number | undefined
}

function Change({ current, previous }: ChangeProps) {
  const change = previous === undefined ? null : percentChange(current, previous)
  if (change === null) return <span className={styles.change}>–</span>

  const up = change >= 0
  return (
    <span className={`${styles.change} ${up ? styles.up : styles.down}`}>
      {up ? '▲' : '▼'} {formatPercent(change)}
      <span className={styles.vs}> vs previous period</span>
    </span>
  )
}

function KpiCards() {
  const kpis = useAppSelector(selectKpis)
  const previous = useAppSelector(selectPreviousKpis)

  const cards = [
    { label: 'Revenue', value: formatCurrency(kpis.revenue), current: kpis.revenue, previous: previous?.revenue },
    { label: 'Profit', value: formatCurrency(kpis.profit), current: kpis.profit, previous: previous?.profit },
    { label: 'Orders', value: formatNumber(kpis.orders), current: kpis.orders, previous: previous?.orders },
    {
      label: 'Avg. order value',
      value: formatCurrency(kpis.averageOrderValue),
      current: kpis.averageOrderValue,
      previous: previous?.averageOrderValue,
    },
  ]

  return (
    <section aria-label="Key metrics">
      <div className={styles.grid}>
        {cards.map((card) => (
          <article key={card.label} className={styles.card}>
            <h2 className={styles.label}>{card.label}</h2>
            <p className={styles.value}>{card.value}</p>
            <Change current={card.current} previous={card.previous} />
          </article>
        ))}
      </div>
      {!previous && (
        <p className={styles.hint}>
          Set both From and To dates to compare with the previous period.
        </p>
      )}
    </section>
  )
}

export default KpiCards