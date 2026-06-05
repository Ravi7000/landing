import type { TFunction } from 'i18next'
import type { core, z } from 'zod'

export function createI18nErrorMap(t: TFunction): core.$ZodErrorMap {
  return (issue) => {
    switch (issue.code) {
      case 'too_small':
        if (issue.minimum === 1 && issue.origin === 'string') {
          return { message: t('validation.required') }
        }

        if (issue.origin === 'string') {
          return { message: t('validation.minLength', { min: String(issue.minimum) }) }
        }

        if (issue.origin === 'number' || issue.origin === 'int') {
          return { message: t('validation.positiveNumber') }
        }

        break

      case 'too_big':
        if (issue.origin === 'string') {
          return { message: t('validation.maxLength', { max: String(issue.maximum) }) }
        }

        break

      case 'invalid_format':
        if (issue.format === 'email') {
          return { message: t('validation.email') }
        }

        if (issue.format === 'regex') {
          return { message: t('validation.invalidFormat') }
        }

        break

      case 'invalid_type':
        return { message: t('validation.required') }

      case 'custom':
        if (issue.params?.i18n) {
          return { message: t(issue.params.i18n as string, issue.params.i18nValues as Record<string, unknown>) }
        }

        break
    }

    return undefined
  }
}

export function parseFormData<T>(
  schema: z.ZodType<T>,
  data: unknown,
  t: TFunction
): { success: true; data: T } | { success: false; fieldErrors: Record<string, string> } {
  const result = schema.safeParse(data)

  if (result.success) {
    return { success: true, data: result.data }
  }

  const errorMap = createI18nErrorMap(t)
  const fieldErrors: Record<string, string> = {}

  for (const issue of result.error.issues) {
    const field = String(issue.path[0] || '_root')

    if (fieldErrors[field]) {
      continue
    }

    // TODO: AB-415 — revisit after Zod upgrade; safeParse issue type is structurally compatible but not assignable to $ZodErrorMap param
    const mapped = errorMap(issue as never)

    if (typeof mapped === 'string') {
      fieldErrors[field] = mapped
    } else if (mapped && typeof mapped === 'object' && 'message' in mapped) {
      fieldErrors[field] = mapped.message
    } else {
      fieldErrors[field] = issue.message
    }
  }

  return { success: false, fieldErrors }
}
