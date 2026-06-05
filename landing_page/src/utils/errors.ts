const AUTH_ERRORS: Partial<Record<number, string>> = {
  400: 'auth.login.errors.validationError',
  401: 'auth.login.errors.invalidCredentials',
  403: 'auth.login.errors.forbidden',
  404: 'auth.login.errors.invalidCredentials',
  409: 'auth.login.errors.conflict',
  422: 'auth.login.errors.validationError',
  429: 'auth.login.errors.rateLimited',
}

export const getAuthErrorMessage = (status: number): string => {
  if (AUTH_ERRORS[status]) {
    return AUTH_ERRORS[status]
  }

  if (status >= 500) {
    return 'auth.login.errors.serverError'
  }

  return 'auth.login.errors.unknown'
}
