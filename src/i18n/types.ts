export type Locale = 'en';

export interface TranslationDictionary {
  common: {
    appName: string;
    appFullName: string;
    back: string;
    loading: string;
    ok: string;
    cancel: string;
  };
  splash: {
    brandName: string;
    tagline: string;
  };
  login: {
    title: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    submitButton: string;
    newUserPrefix: string;
    signUpLink: string;
    forgotPasswordLink: string;
    showPasswordA11y: string;
    hidePasswordA11y: string;
  };
  validation: {
    emailRequired: string;
    emailInvalid: string;
    passwordRequired: string;
    passwordMinLength: string;
  };
  errors: {
    invalidCredentials: string;
    networkError: string;
    unknownError: string;
  };
  placeholders: {
    homeTitle: string;
    homeSubtitle: string;
    signUpTitle: string;
    signUpSubtitle: string;
    forgotPasswordTitle: string;
    forgotPasswordSubtitle: string;
  };
}
