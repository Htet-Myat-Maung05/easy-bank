import { RouteName } from '../routes';

export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  Home: { email?: string } | undefined;
  SignUp: undefined;
  ForgotPassword: undefined;
};

export interface NavigationEntry<T extends RouteName = RouteName> {
  name: T;
  params?: RootStackParamList[T];
}

export interface NavigationContextValue {
  currentRoute: RouteName;
  params: RootStackParamList[RouteName];
  canGoBack: boolean;
  navigate: <T extends RouteName>(name: T, params?: RootStackParamList[T]) => void;
  replace: <T extends RouteName>(name: T, params?: RootStackParamList[T]) => void;
  goBack: () => void;
  reset: <T extends RouteName>(name: T, params?: RootStackParamList[T]) => void;
}
