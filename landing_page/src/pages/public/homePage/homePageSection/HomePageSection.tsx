import { cn } from '@/utils/cn'

import styles from './HomePageSection.module.scss'
import type { HomePageSectionProps } from './types'

export const HomePageSection = ({
  children,
  description,
  title,
  theme = {
    wrapper: '',
    content: '',
    title: '',
    description: '',
  },
}: HomePageSectionProps): JSX.Element => (
  <section className={cn(styles.wrapper, theme.wrapper)}>
    {(title || description) && (
      <header className={styles.header}>
        {title && <h2 className={cn(styles.title, theme.title)}>{title}</h2>}

        {description && <p className={cn(styles.description, theme.description)}>{description}</p>}
      </header>
    )}

    <div className={cn(styles.content, theme.content)}>{children}</div>
  </section>
)
