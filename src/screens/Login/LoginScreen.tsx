import React, { useCallback, useRef } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { authService } from '../../api/services';
import { AuthServiceError, LoginRequest, LoginResponse } from '../../api/types';
import { Icons } from '../../assets/icons';
import {
  AppButton,
  AppTextInput,
  AppTextInputProps,
  BackButton,
  ScreenContainer,
} from '../../components';
import { useForm } from '../../hooks';
import { TranslationDictionary, useTranslation } from '../../i18n';
import { ROUTES, useNavigation } from '../../navigation';
import { useTheme } from '../../styles';
import { LoginFormValues, validateLoginForm } from '../../validations';

export interface LoginScreenProps {
  onLogin?: (payload: LoginRequest) => Promise<LoginResponse>;
}

type LoginFormState = {
  email: string;
  password: string;
};

const INITIAL_VALUES: LoginFormState = {
  email: '',
  password: '',
};

function getLocalizedAuthError(
  error: unknown,
  errors: TranslationDictionary['errors'],
): string {
  if (error instanceof AuthServiceError) {
    switch (error.code) {
      case 'INVALID_CREDENTIALS':
      case 'VALIDATION_ERROR':
        return errors.invalidCredentials;
      case 'NETWORK_ERROR':
        return errors.networkError;
      case 'UNKNOWN_ERROR':
      default:
        return errors.unknownError;
    }
  }
  return errors.unknownError;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const { canGoBack, goBack, navigate, replace } = useNavigation();

  const passwordInputRef = useRef<React.ComponentRef<typeof TextInput>>(null);
  const submittingRef = useRef(false);

  const validate = useCallback(
    (formValues: LoginFormValues) => validateLoginForm(formValues, t.validation),
    [t.validation],
  );

  const handleLoginSubmit = useCallback(
    async (formValues: LoginFormValues) => {
      if (submittingRef.current) {
        return;
      }

      submittingRef.current = true;
      const loginFn = onLogin ?? (payload => authService.login(payload));

      try {
        await loginFn({
          email: formValues.email.trim(),
          password: formValues.password,
        });
        replace(ROUTES.HOME);
      } catch (error) {
        throw new Error(getLocalizedAuthError(error, t.errors));
      } finally {
        submittingRef.current = false;
      }
    },
    [onLogin, replace, t.errors],
  );

  const {
    values,
    errors,
    touched,
    isSubmitting,
    submitError,
    setFieldValue,
    setFieldTouched,
    handleSubmit,
  } = useForm<LoginFormState>({
    initialValues: INITIAL_VALUES,
    validate,
    onSubmit: handleLoginSubmit,
  });

  const handleFormSubmit = useCallback(() => {
    if (isSubmitting || submittingRef.current) {
      return;
    }
    handleSubmit().catch(() => {});
  }, [handleSubmit, isSubmitting]);

  const handleBackPress = useCallback(() => {
    if (canGoBack) {
      goBack();
    }
  }, [canGoBack, goBack]);

  const handleSignUpPress = useCallback(() => {
    navigate(ROUTES.SIGN_UP);
  }, [navigate]);

  const focusPasswordInput = useCallback(() => {
    passwordInputRef.current?.focus();
  }, []);

  // React 19 passes `ref` as a regular prop through `...textInputProps` to `TextInput`,
  // while `AppTextInputProps` omits `ref` from its TypeScript interface.
  const passwordRefProp = {
    ref: passwordInputRef,
  } as Partial<AppTextInputProps>;

  return (
    <ScreenContainer scrollable keyboardAvoiding testID="login-screen">
      <View style={[styles.header, { marginTop: theme.spacing.base }]}>
        <BackButton onPress={handleBackPress} testID="login-back-button" />
      </View>

      <Text
        accessibilityRole="header"
        style={[
          theme.typography.h1,
          { color: theme.colors.textPrimary, marginTop: theme.spacing.xxl },
        ]}
      >
        {t.login.title}
      </Text>

      <View style={[styles.formFields, { marginTop: theme.spacing.xxl, gap: theme.spacing.xl }]}>
        <AppTextInput
          label={t.login.emailLabel}
          placeholder={t.login.emailPlaceholder}
          leftIcon={Icons.mail}
          value={values.email}
          onChangeText={text => setFieldValue('email', text)}
          onBlur={() => setFieldTouched('email', true)}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          textContentType="emailAddress"
          autoComplete="email"
          returnKeyType="next"
          onSubmitEditing={focusPasswordInput}
          editable={!isSubmitting}
          error={touched.email ? errors.email : undefined}
          inputTestID="login-email-input"
        />

        <AppTextInput
          {...passwordRefProp}
          label={t.login.passwordLabel}
          placeholder={t.login.passwordPlaceholder}
          leftIcon={Icons.lock}
          isPassword
          value={values.password}
          onChangeText={text => setFieldValue('password', text)}
          onBlur={() => setFieldTouched('password', true)}
          autoCapitalize="none"
          autoCorrect={false}
          textContentType="password"
          autoComplete="password"
          returnKeyType="done"
          onSubmitEditing={handleFormSubmit}
          editable={!isSubmitting}
          error={touched.password ? errors.password : undefined}
          inputTestID="login-password-input"
        />
      </View>

      {submitError ? (
        <View
          accessibilityRole="alert"
          accessibilityLiveRegion="polite"
          testID="login-error-banner"
          style={[
            styles.errorBanner,
            theme.isDark ? styles.errorBannerDark : styles.errorBannerLight,
            {
              borderColor: theme.colors.error,
              borderRadius: theme.borderRadius.md,
              marginTop: theme.spacing.lg,
              paddingHorizontal: theme.spacing.base,
              paddingVertical: theme.spacing.md,
            },
          ]}
        >
          <Text style={[theme.typography.body, { color: theme.colors.error }]}>
            {submitError}
          </Text>
        </View>
      ) : null}

      <AppButton
        label={t.login.submitButton}
        onPress={handleFormSubmit}
        loading={isSubmitting}
        disabled={isSubmitting}
        testID="login-submit-button"
        style={{ marginTop: submitError ? theme.spacing.xl : theme.spacing.xxxl }}
      />

      <View style={[styles.footer, { marginTop: theme.spacing.xl, marginBottom: theme.spacing.lg }]}>
        <Text style={[theme.typography.body, { color: theme.colors.textSecondary }]}>
          {t.login.newUserPrefix}
        </Text>
        <Pressable
          onPress={handleSignUpPress}
          hitSlop={8}
          accessibilityRole="link"
          accessibilityLabel={t.login.signUpLink}
          testID="login-signup-link"
          style={({ pressed }) => (pressed ? styles.linkPressed : undefined)}
        >
          <Text style={[theme.typography.bodyMedium, { color: theme.colors.primary }]}>
            {t.login.signUpLink}
          </Text>
        </Pressable>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'flex-start',
  },
  formFields: {
    width: '100%',
  },
  errorBanner: {
    borderWidth: 1,
  },
  errorBannerDark: {
    backgroundColor: 'rgba(248, 113, 113, 0.12)',
  },
  errorBannerLight: {
    backgroundColor: 'rgba(229, 57, 53, 0.08)',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  linkPressed: {
    opacity: 0.7,
  },
});
