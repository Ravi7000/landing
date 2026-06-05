export interface AccordionItem {
  question: string
  answer: string
}

export interface AccordionProps {
  items: AccordionItem[]
  /** Whether multiple items can be open at once. Default: false */
  allowMultiple?: boolean
  /** Optional container class name */
  className?: string
}
