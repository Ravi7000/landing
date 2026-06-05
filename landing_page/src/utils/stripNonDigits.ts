/** Removes every non-digit character from a string. */
export const stripNonDigits = (str: string): string => str.replace(/\D/g, '')
