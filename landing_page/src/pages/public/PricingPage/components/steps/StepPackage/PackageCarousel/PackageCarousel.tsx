import clsx from 'clsx'
import { useTranslation } from 'react-i18next'

import { PackageCard } from '../PackageCard'

import styles from './PackageCarousel.module.scss'
import type { PackageCarouselProps } from './PackageCarousel.types'

export const VISIBLE_PACKAGE_COUNT = 3
export const VISIBLE_PACKAGE_COUNT_UNSELECTED = 4

export const PackageCarousel = ({
  packages,
  selectedPackageId,
  visiblePackageCount,
  getMeta,
  onSelect,
  controls,
}: PackageCarouselProps): JSX.Element => {
  const { t } = useTranslation()
  const showSlider = packages.length > visiblePackageCount
  const showFourAcross = visiblePackageCount >= VISIBLE_PACKAGE_COUNT_UNSELECTED

  const renderCards = (slideClassName?: string): JSX.Element[] =>
    packages.map((pkg, index) => (
      <div data-package-card className={slideClassName} key={pkg.id}>
        <PackageCard
          isSelected={selectedPackageId === pkg.id}
          meta={getMeta(pkg.name)}
          pkg={pkg}
          onSelect={() => {
            onSelect(pkg)

            if (showSlider && controls !== undefined) {
              controls.scrollToCardIndex(index, packages.length)
            }
          }}
        />
      </div>
    ))

  return (
    <div className={styles.carouselSection}>
      {showSlider && controls !== undefined && (
        <div className={styles.carouselWrapper}>
          <button
            aria-label={t('pricing.wizard.stepPackage.scrollPrev')}
            className={clsx(styles.navButton, styles.navButtonPrev)}
            disabled={!controls.canScrollPrev}
            type="button"
            onClick={controls.scrollPrev}
          >
            <img aria-hidden alt="" className={styles.navIcon} src="/assets/Arrow.svg" />
          </button>

          <div className={styles.cardsScroller} ref={controls.scrollerRef}>
            {renderCards(clsx(styles.cardSlide, showFourAcross && styles.cardSlideFour))}
          </div>

          <button
            aria-label={t('pricing.wizard.stepPackage.scrollNext')}
            className={clsx(styles.navButton, styles.navButtonNext)}
            disabled={!controls.canScrollNext}
            type="button"
            onClick={controls.scrollNext}
          >
            <img aria-hidden alt="" className={clsx(styles.navIcon, styles.navIconNext)} src="/assets/Arrow.svg" />
          </button>
        </div>
      )}

      <div className={clsx(styles.cardsGrid, showFourAcross && styles.cardsGridFour, showSlider && styles.cardsGridHiddenOnDesktop)}>
        {renderCards()}
      </div>
    </div>
  )
}
