import React from 'react';
import { ActivityIndicator, Text } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import ReactTestRenderer from 'react-test-renderer';
import { AuthServiceError, LoginRequest, LoginResponse } from '../src/api/types';
import { I18nProvider, en } from '../src/i18n';
import { NavigationProvider, ROUTES, RouteName, useNavigation } from '../src/navigation';
import { LoginScreen } from '../src/screens/Login/LoginScreen';
import { ThemeMode, ThemeProvider } from '../src/styles';

const INITIAL_METRICS = {
  frame: { x: 0, y: 0, width: 375, height: 812 },
  insets: { top: 44, bottom: 34, left: 0, right: 0 },
};

const MOCK_LOGIN_RESPONSE: LoginResponse = {
  user: {
    id: 'user-1',
    email: 'user@example.com',
    fullName: 'EBMB User',
  },
  sessionId: 'session-123',
  expiresAt: '2026-12-31T00:00:00.000Z',
};

interface RenderOptions {
  initialRoute?: RouteName;
  themeMode?: ThemeMode;
  onLogin?: (payload: LoginRequest) => Promise<LoginResponse>;
  navigateToLoginFromSplash?: boolean;
}

function TestHarness({
  initialRoute = ROUTES.LOGIN,
  themeMode = 'dark',
  onLogin,
  navigateToLoginFromSplash = false,
}: RenderOptions) {
  return (
    <SafeAreaProvider initialMetrics={INITIAL_METRICS}>
      <ThemeProvider initialMode={themeMode}>
        <I18nProvider initialLocale="en">
          <NavigationProvider initialRoute={initialRoute}>
            <HarnessContent
              onLogin={onLogin}
              navigateToLoginFromSplash={navigateToLoginFromSplash}
            />
          </NavigationProvider>
        </I18nProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

function HarnessContent({
  onLogin,
  navigateToLoginFromSplash,
}: {
  onLogin?: (payload: LoginRequest) => Promise<LoginResponse>;
  navigateToLoginFromSplash: boolean;
}) {
  const { currentRoute, canGoBack, navigate } = useNavigation();

  return (
    <>
      <Text testID="nav-current-route">{currentRoute}</Text>
      <Text testID="nav-can-go-back">{String(canGoBack)}</Text>
      {currentRoute === ROUTES.SPLASH && navigateToLoginFromSplash ? (
        <Text
          testID="go-to-login-trigger"
          onPress={() => navigate(ROUTES.LOGIN)}
        >
          Go Login
        </Text>
      ) : null}
      {currentRoute === ROUTES.LOGIN ? <LoginScreen onLogin={onLogin} /> : null}
    </>
  );
}

async function renderLoginScreen(options: RenderOptions = {}) {
  let renderer!: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(async () => {
    renderer = ReactTestRenderer.create(<TestHarness {...options} />);
  });
  return renderer;
}

function getAllTextContent(root: ReactTestRenderer.ReactTestInstance): string[] {
  return root.findAllByType(Text).map(node => {
    const children = node.props.children;
    return Array.isArray(children) ? children.join('') : String(children ?? '');
  });
}

describe('LoginScreen', () => {
  it('renders Email, Password, Sign In button, BackButton, and Sign Up link', async () => {
    const renderer = await renderLoginScreen();
    const root = renderer.root;

    expect(root.findByProps({ testID: 'login-screen' })).toBeTruthy();
    expect(root.findByProps({ testID: 'login-back-button' })).toBeTruthy();
    expect(root.findByProps({ testID: 'login-email-input' })).toBeTruthy();
    expect(root.findByProps({ testID: 'login-password-input' })).toBeTruthy();
    expect(root.findByProps({ testID: 'login-submit-button' })).toBeTruthy();
    expect(root.findByProps({ testID: 'login-signup-link' })).toBeTruthy();

    const texts = getAllTextContent(root);
    expect(texts).toContain(en.login.title);
    expect(texts).toContain(en.login.emailLabel);
    expect(texts).toContain(en.login.passwordLabel);
    expect(texts).toContain(en.login.submitButton);
    expect(texts).toContain(en.login.newUserPrefix);
    expect(texts).toContain(en.login.signUpLink);
  });

  it('supports light theme rendering without errors', async () => {
    const renderer = await renderLoginScreen({ themeMode: 'light' });
    expect(renderer.root.findByProps({ testID: 'login-screen' })).toBeTruthy();
  });

  it('shows required validation errors on empty submit without calling onLogin', async () => {
    const onLogin = jest.fn<Promise<LoginResponse>, [LoginRequest]>();
    const renderer = await renderLoginScreen({ onLogin });
    const root = renderer.root;

    await ReactTestRenderer.act(async () => {
      root.findByProps({ testID: 'login-submit-button' }).props.onPress();
    });

    const texts = getAllTextContent(root);
    expect(texts).toContain(en.validation.emailRequired);
    expect(texts).toContain(en.validation.passwordRequired);
    expect(onLogin).not.toHaveBeenCalled();
  });

  it('shows invalid email and short password validation errors', async () => {
    const onLogin = jest.fn<Promise<LoginResponse>, [LoginRequest]>();
    const renderer = await renderLoginScreen({ onLogin });
    const root = renderer.root;

    const emailInput = root.findByProps({ testID: 'login-email-input' });
    const passwordInput = root.findByProps({ testID: 'login-password-input' });

    await ReactTestRenderer.act(async () => {
      emailInput.props.onChangeText('not-an-email');
      passwordInput.props.onChangeText('12345');
    });

    await ReactTestRenderer.act(async () => {
      root.findByProps({ testID: 'login-submit-button' }).props.onPress();
    });

    const texts = getAllTextContent(root);
    expect(texts).toContain(en.validation.emailInvalid);
    expect(texts).toContain(en.validation.passwordMinLength);
    expect(onLogin).not.toHaveBeenCalled();
  });

  it('toggles password visibility when the eye icon button is pressed', async () => {
    const renderer = await renderLoginScreen();
    const root = renderer.root;

    expect(
      root.findByProps({ testID: 'login-password-input' }).props.secureTextEntry,
    ).toBe(true);

    const showToggle = root.findByProps({
      accessibilityLabel: en.login.showPasswordA11y,
    });
    await ReactTestRenderer.act(async () => {
      showToggle.props.onPress();
    });

    expect(
      root.findByProps({ testID: 'login-password-input' }).props.secureTextEntry,
    ).toBe(false);

    const hideToggle = root.findByProps({
      accessibilityLabel: en.login.hidePasswordA11y,
    });
    await ReactTestRenderer.act(async () => {
      hideToggle.props.onPress();
    });

    expect(
      root.findByProps({ testID: 'login-password-input' }).props.secureTextEntry,
    ).toBe(true);
  });

  it('shows loading state and guards against double-submit during pending login', async () => {
    let resolveLogin!: (value: LoginResponse) => void;
    const pendingLogin = new Promise<LoginResponse>(resolve => {
      resolveLogin = resolve;
    });
    const onLogin = jest.fn<Promise<LoginResponse>, [LoginRequest]>(
      () => pendingLogin,
    );

    const renderer = await renderLoginScreen({ onLogin });
    const root = renderer.root;

    await ReactTestRenderer.act(async () => {
      root.findByProps({ testID: 'login-email-input' }).props.onChangeText('user@example.com');
      root.findByProps({ testID: 'login-password-input' }).props.onChangeText('secret123');
    });

    await ReactTestRenderer.act(async () => {
      root.findByProps({ testID: 'login-submit-button' }).props.onPress();
    });

    const submitButton = root.findByProps({ testID: 'login-submit-button' });
    const submitPressable = submitButton.findByProps({ accessibilityRole: 'button' });
    expect(submitButton.props.loading).toBe(true);
    expect(submitButton.props.disabled).toBe(true);
    expect(submitPressable.props.disabled).toBe(true);
    expect(submitPressable.props.accessibilityState).toEqual({
      disabled: true,
      busy: true,
    });
    expect(root.findAllByType(ActivityIndicator).length).toBeGreaterThan(0);
    expect(onLogin).toHaveBeenCalledTimes(1);

    // Attempt second submission via button press and keyboard submit while pending
    await ReactTestRenderer.act(async () => {
      submitButton.props.onPress();
      root.findByProps({ testID: 'login-password-input' }).props.onSubmitEditing();
    });

    expect(onLogin).toHaveBeenCalledTimes(1);

    await ReactTestRenderer.act(async () => {
      resolveLogin(MOCK_LOGIN_RESPONSE);
    });

    expect(root.findByProps({ testID: 'nav-current-route' }).props.children).toBe(
      ROUTES.HOME,
    );
  });

  it('displays localized error banner on AuthServiceError and clears it when editing inputs', async () => {
    const onLogin = jest.fn<Promise<LoginResponse>, [LoginRequest]>().mockRejectedValueOnce(
      new AuthServiceError('INVALID_CREDENTIALS', 'Raw server detail'),
    );

    const renderer = await renderLoginScreen({ onLogin });
    const root = renderer.root;

    await ReactTestRenderer.act(async () => {
      root.findByProps({ testID: 'login-email-input' }).props.onChangeText('user@example.com');
      root.findByProps({ testID: 'login-password-input' }).props.onChangeText('secret123');
    });

    await ReactTestRenderer.act(async () => {
      root.findByProps({ testID: 'login-submit-button' }).props.onPress();
    });

    const banner = root.findByProps({ testID: 'login-error-banner' });
    expect(banner).toBeTruthy();
    const bannerTexts = getAllTextContent(banner);
    expect(bannerTexts).toContain(en.errors.invalidCredentials);
    expect(bannerTexts).not.toContain('Raw server detail');

    // Editing email clears the error banner
    await ReactTestRenderer.act(async () => {
      root.findByProps({ testID: 'login-email-input' }).props.onChangeText('other@example.com');
    });

    expect(root.findAllByProps({ testID: 'login-error-banner' })).toHaveLength(0);
  });

  it('maps NETWORK_ERROR and unexpected errors to localized error messages', async () => {
    const onLogin = jest
      .fn<Promise<LoginResponse>, [LoginRequest]>()
      .mockRejectedValueOnce(new AuthServiceError('NETWORK_ERROR', 'Timeout'))
      .mockRejectedValueOnce(new Error('Internal stack trace token=xyz'));

    const renderer = await renderLoginScreen({ onLogin });
    const root = renderer.root;

    await ReactTestRenderer.act(async () => {
      root.findByProps({ testID: 'login-email-input' }).props.onChangeText('user@example.com');
      root.findByProps({ testID: 'login-password-input' }).props.onChangeText('secret123');
    });

    await ReactTestRenderer.act(async () => {
      root.findByProps({ testID: 'login-submit-button' }).props.onPress();
    });

    expect(
      getAllTextContent(root.findByProps({ testID: 'login-error-banner' })),
    ).toContain(en.errors.networkError);

    await ReactTestRenderer.act(async () => {
      root.findByProps({ testID: 'login-submit-button' }).props.onPress();
    });

    const unknownBannerTexts = getAllTextContent(
      root.findByProps({ testID: 'login-error-banner' }),
    );
    expect(unknownBannerTexts).toContain(en.errors.unknownError);
    expect(unknownBannerTexts.join(' ')).not.toContain('token=xyz');
  });

  it('navigates to ROUTES.HOME on successful login with trimmed email', async () => {
    const onLogin = jest
      .fn<Promise<LoginResponse>, [LoginRequest]>()
      .mockResolvedValueOnce(MOCK_LOGIN_RESPONSE);

    const renderer = await renderLoginScreen({ onLogin });
    const root = renderer.root;

    await ReactTestRenderer.act(async () => {
      root.findByProps({ testID: 'login-email-input' }).props.onChangeText('  user@example.com  ');
      root.findByProps({ testID: 'login-password-input' }).props.onChangeText('secret123');
    });

    await ReactTestRenderer.act(async () => {
      root.findByProps({ testID: 'login-submit-button' }).props.onPress();
    });

    expect(onLogin).toHaveBeenCalledWith({
      email: 'user@example.com',
      password: 'secret123',
    });
    expect(root.findByProps({ testID: 'nav-current-route' }).props.children).toBe(
      ROUTES.HOME,
    );
  });

  it('navigates to ROUTES.SIGN_UP when Sign Up link is pressed', async () => {
    const renderer = await renderLoginScreen();
    const root = renderer.root;

    await ReactTestRenderer.act(async () => {
      root.findByProps({ testID: 'login-signup-link' }).props.onPress();
    });

    expect(root.findByProps({ testID: 'nav-current-route' }).props.children).toBe(
      ROUTES.SIGN_UP,
    );
  });

  it('calls goBack safely on BackButton press only when canGoBack is true', async () => {
    // When Login is the initial route, canGoBack is false and BackButton is a safe no-op
    const standaloneRenderer = await renderLoginScreen({ initialRoute: ROUTES.LOGIN });
    expect(
      standaloneRenderer.root.findByProps({ testID: 'nav-can-go-back' }).props.children,
    ).toBe('false');

    await ReactTestRenderer.act(async () => {
      standaloneRenderer.root.findByProps({ testID: 'login-back-button' }).props.onPress();
    });

    expect(
      standaloneRenderer.root.findByProps({ testID: 'nav-current-route' }).props.children,
    ).toBe(ROUTES.LOGIN);

    // When navigated from Splash, canGoBack is true and BackButton goes back to Splash
    const stackRenderer = await renderLoginScreen({
      initialRoute: ROUTES.SPLASH,
      navigateToLoginFromSplash: true,
    });

    await ReactTestRenderer.act(async () => {
      stackRenderer.root.findByProps({ testID: 'go-to-login-trigger' }).props.onPress();
    });

    expect(
      stackRenderer.root.findByProps({ testID: 'nav-current-route' }).props.children,
    ).toBe(ROUTES.LOGIN);
    expect(
      stackRenderer.root.findByProps({ testID: 'nav-can-go-back' }).props.children,
    ).toBe('true');

    await ReactTestRenderer.act(async () => {
      stackRenderer.root.findByProps({ testID: 'login-back-button' }).props.onPress();
    });

    expect(
      stackRenderer.root.findByProps({ testID: 'nav-current-route' }).props.children,
    ).toBe(ROUTES.SPLASH);
  });

  it('configures email and password input attributes and focuses password on email submit', async () => {
    const renderer = await renderLoginScreen();
    const root = renderer.root;

    const emailInput = root.findByProps({ testID: 'login-email-input' });
    const passwordInput = root.findByProps({ testID: 'login-password-input' });

    expect(emailInput.props.keyboardType).toBe('email-address');
    expect(emailInput.props.autoCapitalize).toBe('none');
    expect(emailInput.props.autoCorrect).toBe(false);
    expect(emailInput.props.textContentType).toBe('emailAddress');
    expect(emailInput.props.returnKeyType).toBe('next');

    expect(passwordInput.props.textContentType).toBe('password');
    expect(passwordInput.props.returnKeyType).toBe('done');

    const focusSpy = jest.fn();
    expect(passwordInput.instance).toBeTruthy();
    passwordInput.instance.focus = focusSpy;

    await ReactTestRenderer.act(async () => {
      emailInput.props.onSubmitEditing();
    });

    expect(focusSpy).toHaveBeenCalledTimes(1);
  });
});
