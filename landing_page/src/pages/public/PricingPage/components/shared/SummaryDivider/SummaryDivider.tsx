import clsx from 'clsx'

import styles from './SummaryDivider.module.scss'

export const SummaryDivider = ({ className }: { className?: string }): JSX.Element => (
  <svg
    aria-hidden
    className={clsx(styles.summaryDivider, className)}
    fill="none"
    preserveAspectRatio="none"
    viewBox="0 0 324 1"
    xmlns="http://www.w3.org/2000/svg"
  >
    <line stroke="#EDEFF1" strokeDasharray="4 4" x2="324" y1="0.5" y2="0.5" />
  </svg>
)
