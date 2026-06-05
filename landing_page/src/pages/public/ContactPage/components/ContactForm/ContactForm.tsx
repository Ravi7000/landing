import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight } from 'lucide-react'
import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { toast } from 'react-toastify'

import { Button } from '@/components/ui/button'
import { FormInput, FormTextarea } from '@/components/ui/form'
import { useAuth } from '@/hooks/useAuth/useAuth'
import { useSubmissionThrottle } from '@/hooks/useSubmissionThrottle'
import { useSubmitContactMutation } from '@/store'

import styles from './ContactForm.module.scss'
import type { ContactFormValues } from './types'
import { createContactSchema } from './types'

export const ContactForm = (): JSX.Element => {
  const { t } = useTranslation()
  const { isAuthenticated, user } = useAuth()
  const [submitContact, { isLoading: isSubmitting }] = useSubmitContactMutation()
  const { isBlocked, tryRecordAttempt } = useSubmissionThrottle('contact-form')

  const schema = useMemo(() => createContactSchema(t, isAuthenticated), [t, isAuthenticated])

  const { control, handleSubmit, reset } = useForm<ContactFormValues>({
    resolver: zodResolver(schema),
    defaultValues: useMemo(
      () => ({
        name: user?.name ?? '',
        phone: '',
        email: user?.email ?? '',
        subject: '',
        message: '',
      }),
      [user]
    ),
  })

  const onSubmit = async (data: ContactFormValues): Promise<void> => {
    if (!tryRecordAttempt()) {
      toast.error(t('contact.rateLimited'))

      return
    }

    try {
      const payload = {
        subject: data.subject,
        message: data.message,
        name: isAuthenticated ? undefined : data.name,
        email: isAuthenticated ? undefined : data.email,
        phoneNumber: data.phone || undefined,
      }

      await submitContact(payload).unwrap()

      toast.success(t('contact.form.successMessage'))
      reset({
        name: user?.name ?? '',
        phone: '',
        email: user?.email ?? '',
        subject: '',
        message: '',
      })
    } catch (error) {
      console.error('Submission error:', error)
      toast.error(t('contact.form.errorMessage'))
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      <div className={styles.fields}>
        <FormInput control={control} label={t('contact.form.name')} name="name" placeholder={t('contact.form.namePlaceholder')} />

        <FormInput control={control} label={t('contact.form.phone')} name="phone" placeholder={t('contact.form.phonePlaceholder')} type="tel" />

        <FormInput control={control} label={t('contact.form.email')} name="email" placeholder={t('contact.form.emailPlaceholder')} type="email" />

        <FormInput control={control} label={t('contact.form.subject')} name="subject" placeholder={t('contact.form.subjectPlaceholder')} />

        <FormTextarea
          control={control}
          label={t('contact.form.message')}
          name="message"
          placeholder={t('contact.form.messagePlaceholder')}
          rows={5}
        />
      </div>

      {isBlocked && <p className={styles.rateLimitMessage}>{t('contact.rateLimited')}</p>}

      <Button
        isLoading={isSubmitting}
        rightIcon={
          <span className={styles.arrowCircle}>
            <ArrowRight size={14} />
          </span>
        }
        theme={{ wrapper: styles.submitButton }}
        type="submit"
        variant="dark"
      >
        {t('contact.form.submit')}
      </Button>
    </form>
  )
}
