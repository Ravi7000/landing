import { CircleCheckBig } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'

import { headerAssets } from '../assets'

import styles from './HeaderActions.module.scss'
import { HeaderLangSwitch } from './homePageHeaderLangSwitch/HeaderLangSwitch'

export const HeaderActions = (): JSX.Element => {
  const { t } = useTranslation()

  return (
    <div className={styles.wrapper}>
      <Button leftIcon={<CircleCheckBig size={14} />} theme={{ wrapper: styles.activeCodePill }} variant="unstyled">
        {t('common.ACTIVATE_CODE')}
      </Button>

      <Button theme={{ wrapper: styles.cartButton }} variant="unstyled">
        <span className={styles.cartIconWrapper}>
          <img alt="cart" className={styles.cartIcon} src={headerAssets.cartIcon} />

          <span className={styles.cartBadge}>1</span>
        </span>

        <span className={styles.cartLabel}>{t('common.CART')}</span>
      </Button>

      <Button
        rightIcon={<img alt="arrow" className={styles.loginArrow} src={headerAssets.loginArrow} />}
        theme={{ wrapper: styles.loginButton }}
        variant="unstyled"
      >
        {t('common.LOGIN')}
      </Button>

      <HeaderLangSwitch />
    </div>
  )
}
