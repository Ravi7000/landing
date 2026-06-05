import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

import { NAV_LINKS } from './constants'
import styles from './HeaderNav.module.scss'

export const HeaderNav = (): JSX.Element => {
  const { t } = useTranslation()

  return (
    <nav className={styles.wrapper}>
      {NAV_LINKS.map((link) => {
        const isHash = link.href.startsWith('#')
        const to = isHash ? `/${link.href}` : link.href

        return (
          <Link className={styles.navLink} key={link.labelKey} to={to}>
            {t(link.labelKey)}
          </Link>
        )
      })}
    </nav>
  )
}
