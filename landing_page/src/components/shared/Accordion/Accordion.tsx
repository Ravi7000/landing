import { Plus, X } from 'lucide-react'
import { useState } from 'react'

import { cn } from '@/utils/cn'

import styles from './Accordion.module.scss'
import type { AccordionProps } from './Accordion.types'

export const Accordion = ({ items, allowMultiple = false, className }: AccordionProps): JSX.Element => {
  const [openIndexes, setOpenIndexes] = useState<number[]>(allowMultiple ? [] : [])

  const toggleItem = (index: number): void => {
    if (allowMultiple) {
      setOpenIndexes((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))
    } else {
      setOpenIndexes((prev) => (prev.includes(index) ? [] : [index]))
    }
  }

  return (
    <div className={cn(styles.accordion, className)}>
      {items.map((item, index) => {
        const isOpen = openIndexes.includes(index)

        return (
          <div className={cn(styles.item, isOpen && styles.open)} key={index}>
            <button aria-expanded={isOpen} className={styles.header} type="button" onClick={() => toggleItem(index)}>
              <span className={styles.question}>{item.question}</span>

              <div className={cn(styles.iconWrapper, isOpen ? styles.expanded : styles.collapsed)}>
                {isOpen ? <X size={16} strokeWidth={3} /> : <Plus size={18} strokeWidth={3} />}
              </div>
            </button>

            <div className={cn(styles.contentWrapper, isOpen && styles.expanded)}>
              <div className={styles.contentDivider} />

              <div className={styles.answer}>{item.answer}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
