import styles from './Skeleton.module.scss'

function Skeleton() {
  return (
    <div className={styles.skeleton} role="status" aria-label="Loading sales data">
      <div className={styles.block} />
      <div className={styles.block} />
      <div className={styles.block} />
    </div>
  )
}

export default Skeleton
