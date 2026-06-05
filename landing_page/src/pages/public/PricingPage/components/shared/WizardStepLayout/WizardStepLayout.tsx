import { cn } from '@/utils/cn'

import styles from './WizardStepLayout.module.scss'
import type { WizardStepLayoutProps } from './WizardStepLayout.types'

export const WizardStepLayout = ({ title, subtitle, children, className }: WizardStepLayoutProps): JSX.Element => (
  <div className={cn(styles.wrapper, className)}>
    <h1 className={styles.title}>{title}</h1>
    {subtitle !== undefined && <p className={styles.subtitle}>{subtitle}</p>}
    {children}
  </div>
)
