import React from 'react';
import { useTranslation } from '../../i18n';
import { LoginScreen, SplashScreen } from '../../screens';
import { ROUTES } from '../routes';
import { useNavigation } from './NavigationProvider';
import { PlaceholderScreen } from './PlaceholderScreen';

export function RootNavigator() {
  const { currentRoute } = useNavigation();
  const { t } = useTranslation();

  switch (currentRoute) {
    case ROUTES.SPLASH:
      return <SplashScreen />;
    case ROUTES.LOGIN:
      return <LoginScreen />;
    case ROUTES.HOME:
      return (
        <PlaceholderScreen
          title={t.placeholders.homeTitle}
          subtitle={t.placeholders.homeSubtitle}
          testID="home-placeholder-screen"
        />
      );
    case ROUTES.SIGN_UP:
      return (
        <PlaceholderScreen
          title={t.placeholders.signUpTitle}
          subtitle={t.placeholders.signUpSubtitle}
          testID="signup-placeholder-screen"
        />
      );
    case ROUTES.FORGOT_PASSWORD:
      return (
        <PlaceholderScreen
          title={t.placeholders.forgotPasswordTitle}
          subtitle={t.placeholders.forgotPasswordSubtitle}
          testID="forgot-password-placeholder-screen"
        />
      );
    default:
      return <SplashScreen />;
  }
}
