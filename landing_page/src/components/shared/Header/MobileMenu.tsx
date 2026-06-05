import clsx from 'clsx'
import { X, CheckCircle2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router-dom'

import { headerAssets } from './assets'
import { HeaderLangSwitch } from './homePageHeaderActions/homePageHeaderLangSwitch/HeaderLangSwitch'
import { NAV_LINKS } from './homePageHeaderNav/constants'
import styles from './MobileMenu.module.scss'
import type { MobileMenuProps } from './MobileMenu.types'

export const MobileMenu = ({ isOpen, onClose }: MobileMenuProps): JSX.Element => {
  const { t } = useTranslation()
  const { pathname } = useLocation()

  return (
    <div className={clsx(styles.mobileDrawer, { [styles.open]: isOpen })}>
      <div className={styles.drawerHeader}>
        <Link className={styles.logoWrapper} to="/#top" onClick={onClose}>
          <img alt="Logo" className={styles.logoImage} src={headerAssets.logo} />
        </Link>

        <button className={styles.closeBtn} onClick={onClose}>
          <X size={28} />
        </button>
      </div>

      <nav className={styles.drawerNav}>
        {NAV_LINKS.map((link) => {
          const isHash = link.href.startsWith('#')
          const to = isHash ? `/${link.href}` : link.href
          const isActive = pathname === to || (pathname === '/' && isHash && window.location.hash === link.href)

          return (
            <Link className={clsx(styles.drawerLink, { [styles.active]: isActive })} key={link.labelKey} to={to} onClick={onClose}>
              {t(link.labelKey)}
            </Link>
          )
        })}
      </nav>

      <div className={styles.drawerFooter}>
        <div className={styles.footerActions}>
          <button className={styles.cartBtn}>
            <span className={styles.cartIconWrapper}>
              <img alt="cart" className={styles.cartIcon} src={headerAssets.cartIcon} />

              <span className={styles.cartBadge}>1</span>
            </span>

            <span className={styles.cartLabel}>{t('common.CART')}</span>
          </button>

          <HeaderLangSwitch />
        </div>

        <button className={styles.activeCodeBtn}>
          <CheckCircle2 size={18} />

          {t('common.ACTIVATE_CODE')}
        </button>

        <Link className={styles.loginBtn} to="/login" onClick={onClose}>
          {t('common.LOGIN')}

          <span className={styles.loginArrow}>
            <img alt="arrow" src={headerAssets.loginArrow} />
          </span>
        </Link>
      </div>
    </div>
  )
}
