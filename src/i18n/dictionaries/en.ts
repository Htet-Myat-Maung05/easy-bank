import { TranslationDictionary } from '../types';

export const en: TranslationDictionary = {
  common: {
    appName: 'EBMB',
    appFullName: 'EBMB Wallet',
    back: 'Back',
    loading: 'Loading...',
    ok: 'OK',
    cancel: 'Cancel',
  },
  splash: {
    brandName: 'EBMB',
    tagline: 'Digital Banking & Wallet',
  },
  login: {
    title: 'Sign In',
    emailLabel: 'Email Address',
    emailPlaceholder: 'Enter your email address',
    passwordLabel: 'Password',
    passwordPlaceholder: 'Enter your password',
    submitButton: 'Sign In',
    newUserPrefix: 'I’m a new user. ',
    signUpLink: 'Sign Up',
    forgotPasswordLink: 'Forgot Password?',
    showPasswordA11y: 'Show password',
    hidePasswordA11y: 'Hide password',
  },
  validation: {
    emailRequired: 'Email address is required',
    emailInvalid: 'Please enter a valid email address',
    passwordRequired: 'Password is required',
    passwordMinLength: 'Password must be at least 6 characters',
  },
  errors: {
    invalidCredentials: 'Invalid email or password',
    networkError: 'Network error. Please check your connection.',
    unknownError: 'Something went wrong. Please try again.',
  },
  placeholders: {
    homeTitle: 'EBMB Home',
    homeSubtitle: 'Signed in successfully',
    signUpTitle: 'Sign Up',
    signUpSubtitle: 'Registration screen coming soon',
    forgotPasswordTitle: 'Forgot Password',
    forgotPasswordSubtitle: 'Password recovery coming soon',
  },
};
