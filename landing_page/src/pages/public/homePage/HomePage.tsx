import { Fragment, useState } from 'react'

import { Header } from '@/components/shared'
import { cn } from '@/utils/cn'

import {
  ASSET_BASE,
  FOOTER_BRAND_DESCRIPTION,
  FOOTER_COLUMNS,
  FOOTER_COPYRIGHT,
  FOOTER_FEATURES,
  HOW_IT_WORKS_STEPS,
  PRICING_PLANS,
  RELATIONSHIP_CARDS,
  TESTIMONIALS,
} from './constants'
import styles from './HomePage.module.scss'
import { HomePageConnection } from './homePageConnection'
import { HomePageConnectionLegacy } from './homePageConnectionLegacy'
import { HomePageHero } from './homePageHero'
import { HomePageMission } from './homePageMission'

export const HomePage = (): JSX.Element => {
  const [productTab, setProductTab] = useState<'current' | 'future'>('current')
  const [audienceTab, setAudienceTab] = useState<'general' | 'army' | 'senior'>('general')
  const [billingTab, setBillingTab] = useState<'monthly' | 'years'>('years')

  return (
    <div className={styles.wrapper}>
      <Header />

      <HomePageHero />

      <HomePageMission />

      <HomePageConnection />

      {/* ========== MADE FOR EVERY RELATIONSHIP ========== */}
      <section className={styles.relationship}>
        <h2 className={cn(styles.h2Left, styles.headingGradient)}>Made for Every Relationship</h2>

        <p className={styles.sectionSubhead}>Not just for life&apos;s hardest moments but for the ones you want to hold onto forever.</p>

        <div className={styles.relationshipCards}>
          {RELATIONSHIP_CARDS.map((card) => (
            <article className={styles.relationshipCard} key={card.number}>
              <div className={styles.relationshipBadge}>{card.number}</div>

              <h3 className={styles.relationshipTitle}>{card.title}</h3>

              <p className={styles.relationshipBody}>{card.body}</p>
            </article>
          ))}
        </div>

        <div className={styles.relationshipHighlight}>
          <p>
            <strong>Plan Future Surprises :</strong> Schedule meaningful messages for birthdays, anniversaries, and special occasions.
          </p>

          <div className={styles.relationshipPills}>
            <span />

            <span />

            <span />
          </div>
        </div>
      </section>

      <HomePageConnectionLegacy />

      {/* ========== HOW IT WORKS ========== */}
      <section className={styles.howItWorks} id="how-it-works">
        <div className={styles.howItWorksInner}>
          <h2 className={cn(styles.h2Center, styles.headingGradient)}>Creating your digital presence in just 4 meaningful steps.</h2>

          <div className={styles.howItWorksSteps}>
            {HOW_IT_WORKS_STEPS.map((step, idx) => (
              <Fragment key={step.number}>
                <article
                  className={cn(styles.howItWorksStep, {
                    [styles.howItWorksStepFirst]: idx === 0,
                    [styles.howItWorksStepLast]: idx === HOW_IT_WORKS_STEPS.length - 1,
                  })}
                >
                  <div className={styles.howItWorksNumber}>{step.number}</div>

                  <h3 className={styles.howItWorksTitle}>{step.title}</h3>

                  <p className={styles.howItWorksDesc}>{step.description}</p>
                </article>

                {idx < HOW_IT_WORKS_STEPS.length - 1 && (
                  <div className={styles.howItWorksConnector}>
                    <div className={styles.howItWorksConnectorTop} />

                    <div className={styles.howItWorksConnectorGap} />

                    <div className={styles.howItWorksConnectorBottom} />
                  </div>
                )}
              </Fragment>
            ))}
          </div>

          <button className={cn(styles.btn, styles.btnPrimary)} type="button">
            <span>Explore How It Works</span>

            <img alt="" src={`${ASSET_BASE}/icon-arrow-cta.svg`} />
          </button>
        </div>
      </section>

      {/* ========== WANT TO SEE THE COMPLETE PROCESS ========== */}
      <section className={styles.processCta}>
        <img alt="" className={styles.processComposition} src={`${ASSET_BASE}/process-composition.png`} />

        <div className={styles.processText}>
          <h2 className={cn(styles.h2Left, styles.headingGradient)}>
            Want to See the
            <br />
            Complete Process?
          </h2>

          <p className={styles.sectionSubhead}>Learn exactly how our technology preserves your presence with detailed step-by-step guide.</p>

          <button className={cn(styles.btn, styles.btnPrimary, styles.btnWide)} type="button">
            <span>View Complete Guide &amp; Tutorial</span>

            <img alt="" src={`${ASSET_BASE}/icon-arrow-tutorial.svg`} />
          </button>
        </div>
      </section>

      {/* ========== PRICING ========== */}
      <section className={styles.pricing} id="pricing">
        <div className={styles.pricingInner}>
          <h2 className={cn(styles.h2Center, styles.headingGradient)}>Simple, Transparent Pricing</h2>

          <p className={styles.sectionSubhead}>
            Create your own digital legacy for the future, or honor someone&apos;s memory with their AI avatar. Flexible plans designed for every
            relationship and every budget.
          </p>

          <div className={styles.productTabs}>
            <button
              className={cn(styles.productTab, { [styles.productTabActive]: productTab === 'current' })}
              type="button"
              onClick={() => setProductTab('current')}
            >
              Current Products
            </button>

            <button
              className={cn(styles.productTab, { [styles.productTabActive]: productTab === 'future' })}
              type="button"
              onClick={() => setProductTab('future')}
            >
              Future Products
            </button>
          </div>

          <div className={styles.audienceTabs}>
            {(['general', 'army', 'senior'] as const).map((aud) => (
              <button
                className={cn(styles.audienceTab, { [styles.audienceTabActive]: audienceTab === aud })}
                key={aud}
                type="button"
                onClick={() => setAudienceTab(aud)}
              >
                <img alt="" src={`${ASSET_BASE}/pricing-tab-${aud}.png`} />

                <span>{aud[0].toUpperCase() + aud.slice(1)}</span>
              </button>
            ))}
          </div>

          <div className={styles.billingTabs}>
            <button
              className={cn(styles.billingTab, { [styles.billingTabActive]: billingTab === 'monthly' })}
              type="button"
              onClick={() => setBillingTab('monthly')}
            >
              Monthly
            </button>

            <button
              className={cn(styles.billingTab, { [styles.billingTabActive]: billingTab === 'years' })}
              type="button"
              onClick={() => setBillingTab('years')}
            >
              <span>2 Years</span>

              <img alt="" src={`${ASSET_BASE}/icon-arrow-billing.svg`} />
            </button>
          </div>

          <div className={styles.pricingCards}>
            {PRICING_PLANS.map((plan, idx) => (
              <article className={cn(styles.pricingCard, { [styles.pricingCardHighlighted]: plan.highlighted })} key={`${plan.plan}-${idx}`}>
                <div className={styles.pricingBadge}>{plan.badge}</div>

                <div className={styles.pricingPlanLabel}>{plan.plan}</div>

                <div className={styles.pricingPrice}>{plan.price}</div>

                <div className={styles.pricingPeriod}>{plan.period}</div>

                <p className={styles.pricingTagline}>{plan.tagline}</p>

                <ul className={styles.pricingBullets}>
                  {plan.bullets.map((b) => (
                    <li className={cn(styles.pricingBullet, { [styles.pricingBulletDisabled]: b.disabled })} key={b.text}>
                      {b.disabled ? (
                        <svg
                          className={styles.pricingBulletIcon}
                          fill="none"
                          height="16"
                          viewBox="0 0 16 16"
                          width="16"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <circle cx="8" cy="8" fill="#EF4444" r="8" />

                          <path d="M5 5L11 11M11 5L5 11" stroke="white" strokeLinecap="round" strokeWidth="2" />
                        </svg>
                      ) : (
                        <svg
                          className={styles.pricingBulletIcon}
                          fill="none"
                          height="16"
                          viewBox="0 0 16 16"
                          width="16"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <circle cx="8" cy="8" fill="#2ECC71" r="8" />

                          <path d="M4.5 8L7 10.5L11.5 6" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                        </svg>
                      )}

                      <span>{b.text}</span>
                    </li>
                  ))}
                </ul>

                <button className={cn(styles.btn, styles.btnPrimary)} type="button">
                  <span>{plan.cta}</span>

                  <img alt="" src={`${ASSET_BASE}/icon-arrow-cta.svg`} />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ========== PRE-SALE ANNOUNCEMENT ========== */}
      <section className={styles.presale}>
        <div className={styles.presaleLeft}>
          <img alt="" className={styles.presaleStar} src={`${ASSET_BASE}/presale-star.svg`} />

          <h2 className={cn(styles.h2Left, styles.headingGradient)}>Pre-Sale Announcement</h2>

          <p className={styles.sectionSubhead}>
            Help us reach our first 1,000 appointments by February and enjoy a 100% refund guarantee if we don&apos;t get there. Reserve your spot now
            and be part of this meaningful journey.
          </p>

          <button className={cn(styles.btn, styles.btnPrimary)} type="button">
            <span>Get Early Access</span>

            <img alt="" src={`${ASSET_BASE}/icon-arrow-presale.svg`} />
          </button>
        </div>

        <div className={styles.presaleRight}>
          <img alt="" src={`${ASSET_BASE}/presale-image.png`} />
        </div>
      </section>

      {/* ========== DIGITAL TIME CAPSULES ========== */}
      <section className={styles.capsules}>
        <div className={styles.capsulesText}>
          <h2 className={cn(styles.h2Left, styles.headingGradient)}>Digital Time Capsules</h2>

          <p className={styles.sectionSubhead}>
            Create messages, videos, and memories that unlock automatically in the future. Set them to open on specific dates, birthdays, graduations,
            or life milestones.
          </p>
        </div>

        <div className={styles.capsulesCards}>
          <article className={cn(styles.capsuleCard, styles.capsuleCardDark)}>
            <div className={styles.capsuleAvatar}>
              <img alt="" src={`${ASSET_BASE}/capsule-card1-icon.png`} />
            </div>

            <h3 className={styles.capsuleTitle}>Schedule messages years in advance.</h3>

            <button className={cn(styles.btn, styles.btnOutline)} type="button">
              <span>Learn About Diary</span>

              <img alt="" src={`${ASSET_BASE}/icon-arrow-diary.svg`} />
            </button>
          </article>

          <article className={cn(styles.capsuleCard, styles.capsuleCardCenter)}>
            <img alt="" className={styles.capsuleCardCenterPhoto} src={`${ASSET_BASE}/capsule-card2-photo.png`} />

            <img alt="" className={styles.capsuleCardCenterStar} src={`${ASSET_BASE}/capsule-star.svg`} />
          </article>

          <article className={cn(styles.capsuleCard, styles.capsuleCardLight)}>
            <div className={styles.capsuleAvatar}>
              <img alt="" src={`${ASSET_BASE}/capsule-card3-icon.png`} />
            </div>

            <h3 className={cn(styles.capsuleTitle, styles.capsuleTitleDark)}>Birthday surprises that arrive on time.</h3>

            <button className={cn(styles.btn, styles.btnPrimary)} type="button">
              <span>Learn About Capsules</span>

              <img alt="" src={`${ASSET_BASE}/icon-arrow-capsules.svg`} />
            </button>
          </article>
        </div>
      </section>

      {/* ========== YOUR LEGACY, DIGITALLY PRESERVED (avatars in arc) ========== */}
      <section className={styles.avatars}>
        <img alt="" className={styles.avatarsBgLandscape} src={`${ASSET_BASE}/avatars-landscape-bg.png`} />

        <img alt="" className={styles.avatarsBgCouple} src={`${ASSET_BASE}/avatars-couple-bg.png`} />

        {/* 10 avatars absolutely positioned per Figma layout */}
        {[
          { src: 'avatar-1.png', left: 175, top: 470, size: 134 },
          { src: 'avatar-3.png', left: 282, top: 343, size: 136 },
          { src: 'avatar-4.png', left: 426, top: 258, size: 128 },
          { src: 'avatar-5.png', left: 594, top: 221, size: 109 },
          { src: 'avatar-6.png', left: 760, top: 221, size: 109 },
          { src: 'avatar-7.png', left: 909, top: 258, size: 128 },
          { src: 'avatar-3.png', left: 1020, top: 326, size: 136 },
          { src: 'avatar-2.png', left: 1130, top: 453, size: 134 },
          { src: 'avatar-9.png', left: 113, top: 627, size: 120 },
          { src: 'avatar-10.png', left: 1206, top: 610, size: 120 },
        ].map((a, i) => (
          <div className={styles.avatarsItem} key={i} style={{ left: a.left, top: a.top, width: a.size, height: a.size }}>
            <img alt="" src={`${ASSET_BASE}/${a.src}`} />
          </div>
        ))}

        <div className={styles.avatarsContent}>
          <h2 className={cn(styles.h2Center, styles.headingGradient)}>Your Legacy, Digitally Preserved</h2>

          <p className={styles.sectionSubhead}>
            Create messages, videos, and memories that unlock automatically in the future. Set them to open on specific dates, birthdays, graduations,
            or life milestones.
          </p>

          <button className={cn(styles.btn, styles.btnPrimary)} type="button">
            <span>Learn More</span>

            <img alt="" src={`${ASSET_BASE}/icon-arrow-learn-more.svg`} />
          </button>
        </div>
      </section>

      {/* ========== TESTIMONIALS ========== */}
      <section className={styles.testimonials}>
        <div className={styles.testimonialsHeader}>
          <h2 className={styles.testimonialsTitle}>People Trust Message from Heaven</h2>

          <p className={styles.testimonialsSubhead}>
            Real stories from people who&apos;ve experienced
            <br />
            the power of eternal connection.
          </p>
        </div>

        <div className={styles.testimonialsCards}>
          {TESTIMONIALS.map((t, idx) => (
            <article className={styles.testimonialCard} key={idx}>
              <img alt="" className={styles.testimonialBubble} src={`${ASSET_BASE}/testimonial-bubble.svg`} />

              <p className={styles.testimonialQuote}>{t.quote}</p>

              <img alt="" className={styles.testimonialStars} src={`${ASSET_BASE}/testimonial-stars.svg`} />

              <div className={styles.testimonialAuthor}>
                <div className={styles.testimonialAvatar}>
                  <img alt="" src={t.avatar} />
                </div>

                <div>
                  <div className={styles.testimonialAuthorName}>{t.authorName}</div>

                  <div className={styles.testimonialAuthorRole}>{t.authorRole}</div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.testimonialsPagination}>
          <button className={styles.testimonialsPagBtn} type="button">
            <img alt="" src={`${ASSET_BASE}/testimonial-arrow-prev.svg`} />
          </button>

          <span className={styles.testimonialsPagDot} />

          <span className={cn(styles.testimonialsPagDot, styles.testimonialsPagDotActive)} />

          <span className={styles.testimonialsPagDot} />

          <button className={styles.testimonialsPagBtn} type="button">
            <img alt="" src={`${ASSET_BASE}/testimonial-arrow-next.svg`} />
          </button>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className={styles.footer}>
        <div className={styles.footerBackground}>
          <img alt="" src={`${ASSET_BASE}/footer-bg-texture-1.png`} />
        </div>

        <div className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <div aria-label="Message from Heaven" className={styles.footerLogoIcon}>
              <span>MFH</span>
            </div>

            <p className={styles.footerDescription}>{FOOTER_BRAND_DESCRIPTION}</p>

            <div className={styles.footerSocials}>
              <a aria-label="X / Twitter" className={styles.footerSocialIcon} href="#">
                <svg viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              <a aria-label="Facebook" className={styles.footerSocialIcon} href="#">
                <svg viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>

              <a aria-label="Instagram" className={styles.footerSocialIcon} href="#">
                <svg viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
            </div>
          </div>

          <div className={styles.footerColumns}>
            <div className={styles.footerColumn}>
              <h4 className={styles.footerColumnTitle}>{FOOTER_COLUMNS[0].title}</h4>

              <ul className={styles.footerColumnList}>
                {FOOTER_COLUMNS[0].items.map((item) => (
                  <li key={item}>
                    <a href="#">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.footerColumn}>
              <h4 className={styles.footerColumnTitle}>Unique Features</h4>

              <ul className={styles.footerFeaturesList}>
                {FOOTER_FEATURES.map((feat) => (
                  <li key={feat.label}>
                    <span className={styles.footerFeatureIcon}>
                      <img alt="" src={feat.icon} />
                    </span>

                    <span>{feat.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.footerColumn}>
              <h4 className={styles.footerColumnTitle}>{FOOTER_COLUMNS[1].title}</h4>

              <ul className={styles.footerColumnList}>
                {FOOTER_COLUMNS[1].items.map((item) => (
                  <li key={item}>
                    <a href="#">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.footerCopyright}>{FOOTER_COPYRIGHT}</div>
      </footer>
    </div>
  )
}
