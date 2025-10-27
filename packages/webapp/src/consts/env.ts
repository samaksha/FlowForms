import { helper } from '@heyform-inc/utils'

export const DEVICEID_COOKIE_NAME = 'FLOWFORM_DEVICE_ID'
export const LOGGED_COOKIE_NAME = 'FLOWFORM_LOGGED_IN'
export const LOCALE_COOKIE_NAME = 'FLOWFORM_LOCALE'
export const REDIRECT_COOKIE_NAME = 'FLOWFORM_REDIRECT'

export const HOMEPAGE_URL =
  (window as any).flowform?.homepageURL || (import.meta.env.VITE_DASHBOARD_URL as string)
export const DASHBOARD_URL = HOMEPAGE_URL
export const WEBSITE_URL =
  (window as any).flowform?.websiteURL || (import.meta.env.VITE_HOMEPAGE_URL as string)

export const GRAPHQL_API_URL = import.meta.env.VITE_GRAPHQL_API_URL as string
export const CDN_UPLOAD_URL = import.meta.env.VITE_CDN_UPLOAD_URL as string

export const COOKIE_DOMAIN =
  (window as any).flowform?.cookieDomain || (import.meta.env.VITE_COOKIE_DOMAIN as string)

export const STRIPE_PUBLISHABLE_KEY =
  (window as any).flowform?.stripePublishableKey ||
  (import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY as string)
export const GEETEST_CAPTCHA_ID =
  (window as any).flowform?.geetestCaptchaId || (import.meta.env.VITE_GEETEST_CAPTCHA_ID as string)
export const GOOGLE_RECAPTCHA_KEY =
  (window as any).flowform?.googleRecaptchaKey ||
  (import.meta.env.VITE_GOOGLE_RECAPTCHA_KEY as string)

export const DISABLE_LOGIN_WITH_GOOGLE = helper.isTrue(
  (window as any).flowform?.disableLoginWithGoogle || import.meta.env.VITE_DISABLE_LOGIN_WITH_GOOGLE
)
export const DISABLE_LOGIN_WITH_APPLE = helper.isTrue(
  (window as any).flowform?.disableLoginWithApple || import.meta.env.VITE_DISABLE_LOGIN_WITH_APPLE
)
export const VERIFY_USER_EMAIL = helper.isTrue(
  (window as any).flowform?.verifyUserEmail || import.meta.env.VITE_VERIFY_USER_EMAIL
)
export const APP_DISABLE_REGISTRATION = helper.isTrue(
  (window as any).flowform?.appDisableRegistration || import.meta.env.VITE_APP_DISABLE_REGISTRATION
)

export const TEMPLATES_URL =
  (window as any).flowform?.templatesURL || (import.meta.env.VITE_TEMPLATES_URL as string)
export const HELP_CENTER_URL =
  (window as any).flowform?.helpCenterURL || (import.meta.env.VITE_HELP_CENTER_URL as string)

export const IS_PROD = import.meta.env.NODE_ENV === 'production'
export const PACKAGE_VERSION = import.meta.env.PACKAGE_VERSION

export const COOKIE_OPTIONS: AnyMap = {
  expires: 365,
  sameSite: 'strict',
  domain: COOKIE_DOMAIN,
  secure: IS_PROD
}
