import { cn } from '@/utils/cn'

import styles from './WizardStepLayout.module.scss'
import type { WizardStepLayoutProps } from './WizardStepLayout.types'

export const WizardStepLayout = ({ title, subtitle, children, summary, className }: WizardStepLayoutProps): JSX.Element => (
  <div className={cn(styles.wrapper, className)}>
    <h1 className={styles.title}>{title}</h1>
    {subtitle !== undefined && <p className={styles.subtitle}>{subtitle}</p>}
    {summary !== undefined ? (
      <div className={styles.contentGrid}>
        <div className={styles.contentMain}>{children}</div>
        <div className={styles.contentSummary}>{summary}</div>
      </div>
    ) : (
      children
    )}
  </div>
)
