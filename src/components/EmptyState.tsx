import styles from './EmptyState.module.scss'

interface EmptyStateProps {
  message: string
  onReset: () => void
}

function EmptyState({ message, onReset }: EmptyStateProps) {
  return (
    <div className={styles.empty}>
      <p>{message}</p>
      <button type="button" className={styles.button} onClick={onReset}>
        Reset filters
      </button>
    </div>
  )
}

export default EmptyState