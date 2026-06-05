import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { FormCheckbox, FormInput } from '@/components/ui/form'
import { useAppNavigation } from '@/hooks'
import { cn } from '@/utils/cn'
import { createI18nErrorMap } from '@/utils/zodI18n'

import styles from './LoginForm.module.scss'
import { loginSchema } from './loginSchema'
import type { LoginFormProps, LoginFormValues } from './types'

export const LoginForm = ({ variant, onLogin, isLoading }: LoginFormProps): JSX.Element => {
  const { t } = useTranslation()
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)
  const {
    routes: { mainPagePricing, mainPageForgotPassword },
  } = useAppNavigation()

  const {
    control,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema, { error: createI18nErrorMap(t) }),
    defaultValues: { identifier: '', password: '', rememberMe: true },
  })

  const isDesktop = variant === 'desktop'

  const onSubmit = async (data: LoginFormValues): Promise<void> => {
    try {
      await onLogin(data)
    } catch (err: unknown) {
      const message = typeof err === 'string' ? t(err) : t('auth.login.errors.unknown')
      setError('root.serverError', { type: 'server', message })
    }
  }

  return (
    <form className={styles.wrapper} onSubmit={handleSubmit(onSubmit)}>
      <div className={cn(styles.headerSection, { [styles.desktop]: isDesktop })}>
        <h1 className={cn(styles.title, { [styles.desktop]: isDesktop })}>{t('auth.login.title')}</h1>

        <p className={cn(styles.subtitle, { [styles.desktop]: isDesktop })}>{t('auth.login.subtitle')}</p>
      </div>

      <div className={cn(styles.inputsGroup, { [styles.desktop]: isDesktop })}>
        <FormInput
          control={control}
          id={isDesktop ? 'identifier' : 'mobile-identifier'}
          label={t('auth.login.email')}
          labelClassName={isDesktop ? styles.loginLabel : ''}
          name="identifier"
          placeholder={t('auth.login.emailPlaceholder')}
          type="text"
          wrapperClassName={isDesktop ? styles.loginInputWrapper : ''}
        />

        <FormInput
          control={control}
          id={isDesktop ? 'password' : 'mobile-password'}
          label={t('auth.login.password')}
          labelClassName={isDesktop ? styles.loginLabel : ''}
          name="password"
          placeholder={t('auth.login.passwordPlaceholder')}
          rightIcon={
            <Button
              aria-label={t('common.toggle')}
              theme={{ wrapper: isDesktop ? styles.toggleButtonDesktop : '' }}
              variant="iconGhost"
              onClick={() => setIsPasswordVisible((v) => !v)}
            >
              {isPasswordVisible ? <EyeOff className={styles.passwordIcon} /> : <Eye className={styles.passwordIcon} />}
            </Button>
          }
          type={isPasswordVisible ? 'text' : 'password'}
          wrapperClassName={isDesktop ? styles.loginInputWrapper : ''}
        />
      </div>

      {errors.root?.serverError && <div className={cn(styles.errorMessage, { [styles.desktop]: isDesktop })}>{errors.root.serverError.message}</div>}

      <div className={cn(styles.rememberRow, { [styles.desktop]: isDesktop })}>
        <FormCheckbox
          control={control}
          label={<span className={cn(styles.rememberLabel, { [styles.desktop]: isDesktop })}>{t('auth.login.rememberMe')}</span>}
          name="rememberMe"
        />

        <Link className={cn(styles.forgotLink, { [styles.desktop]: isDesktop })} title={t('auth.login.authServiceLogic')} to={mainPageForgotPassword}>
          {t('auth.login.forgotPassword')}
        </Link>
      </div>

      <Button
        disabled={isLoading}
        isLoading={isLoading}
        theme={{
          wrapper: isDesktop ? styles.submitButtonDesktop : styles.submitButtonMobile,
        }}
        type="submit"
      >
        {isLoading ? t('auth.login.continueLoading') : t('auth.login.continue')}
      </Button>

      <div className={cn(styles.promoBox, { [styles.desktop]: isDesktop })}>
        <p className={styles.promoText}>
          <span>{t('auth.login.noAccount')} </span>

          <Link className={styles.promoLink} to={mainPagePricing}>
            {t('auth.login.buyProduct')}
          </Link>
        </p>
      </div>
    </form>
  )
}
