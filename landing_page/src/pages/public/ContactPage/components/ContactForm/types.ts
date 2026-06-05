import { z } from 'zod'

export const createContactSchema = (
  t: (key: string) => string,
  isAuthenticated = false
): z.ZodObject<{
  name: z.ZodString | z.ZodOptional<z.ZodString>
  phone: z.ZodOptional<z.ZodString>
  email: z.ZodString | z.ZodOptional<z.ZodString>
  subject: z.ZodString
  message: z.ZodString
}> =>
  z.object({
    name: isAuthenticated ? z.string().optional() : z.string().min(1, t('validation.required')),
    phone: z.string().optional(),
    email: isAuthenticated ? z.string().optional() : z.string().email(t('validation.invalidEmail')).min(1, t('validation.required')),
    subject: z.string().min(1, t('validation.required')),
    message: z.string().min(1, t('validation.required')),
  })

export type ContactSchema = ReturnType<typeof createContactSchema>
export type ContactFormValues = z.infer<ContactSchema>
