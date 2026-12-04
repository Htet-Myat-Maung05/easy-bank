export const ROUTES = {
  SPLASH: 'Splash',
  LOGIN: 'Login',
  HOME: 'Home',
  SIGN_UP: 'SignUp',
  FORGOT_PASSWORD: 'ForgotPassword',
} as const;

export type RouteName = (typeof ROUTES)[keyof typeof ROUTES];
