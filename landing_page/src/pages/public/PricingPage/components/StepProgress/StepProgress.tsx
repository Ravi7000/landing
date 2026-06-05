import clsx from 'clsx'
import { Check } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import styles from './StepProgress.module.scss'
import type { StepProgressProps } from './StepProgress.types'

export const StepProgress = ({ currentStep, onStepClick }: StepProgressProps): JSX.Element => {
  const { t } = useTranslation()

  const steps = [
    t('pricing.wizard.steps.step1'),
    t('pricing.wizard.steps.step2'),
    t('pricing.wizard.steps.step3'),
    t('pricing.wizard.steps.step4'),
    t('pricing.wizard.steps.step5'),
  ]

  const showBackArrow = currentStep > 0

  return (
    <div className={styles.wrapper}>
      {showBackArrow && (
        <button aria-label="Go back" className={styles.backArrow} type="button" onClick={() => onStepClick(currentStep - 1)}>
          <img aria-hidden alt="" className={styles.backArrowIcon} src="/assets/Arrow.svg" />
        </button>
      )}

      <div className={styles.stepsRow}>
        {steps.map((label, index) => {
          const isDone = index <= currentStep
          const isClickable = index < currentStep

          return (
            <div className={clsx(styles.stepItem, { [styles.stepItemFirst]: index === 0 })} key={label}>
              {index > 0 && (
                <div
                  className={clsx(styles.connector, {
                    [styles.connectorDone]: index <= currentStep,
                    [styles.connectorNext]: index === currentStep + 1,
                  })}
                />
              )}

              <div className={styles.stepColumn}>
                <span className={clsx(styles.stepLabel, { [styles.stepLabelActive]: isDone })}>{`Step ${index + 1}`}</span>
                <span className={clsx(styles.stepName, { [styles.stepNameActive]: isDone })}>{label}</span>

                <button
                  aria-label={`Go to step ${index + 1}: ${label}`}
                  className={clsx(styles.stepCircle, {
                    [styles.stepCircleDone]: isDone,
                    [styles.stepCircleFuture]: !isDone,
                    [styles.stepCircleClickable]: isClickable,
                  })}
                  disabled={!isClickable}
                  type="button"
                  onClick={() => isClickable && onStepClick(index)}
                >
                  {isDone ? <Check size={14} strokeWidth={3} /> : null}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
