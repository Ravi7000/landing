import { useState } from 'react'
import { Link } from 'react-router-dom'

import { headerAssets } from './assets'
import styles from './Header.module.scss'
import { HeaderActions } from './homePageHeaderActions/HeaderActions'
import { HeaderNav } from './homePageHeaderNav/HeaderNav'
import { MobileMenu } from './MobileMenu'

export const Header = (): JSX.Element => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <>
      <header className={styles.wrapper}>
        <Link className={styles.logo} to="/#top">
          <img alt="Message From Heaven" className={styles.logoImage} src={headerAssets.logo} />
        </Link>

        <div className={styles.desktopNav}>
          <HeaderNav />
        </div>

        <div className={styles.desktopActions}>
          <HeaderActions />
        </div>

        <button className={styles.mobileMenuBtn} onClick={() => setIsMenuOpen(true)}>
          <img alt="Menu" className={styles.menuIcon} src={headerAssets.menuIcon} />
        </button>
      </header>

      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  )
}
