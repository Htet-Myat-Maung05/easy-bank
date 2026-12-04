import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AppButton, AppTextInput, BackButton, ScreenContainer } from '../../components';
import { useTranslation } from '../../i18n';
import { useNavigation } from '../../navigation';
import { useTheme } from '../../styles';

export function LoginScreen() {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const { goBack } = useNavigation();

  return (
    <ScreenContainer scrollable keyboardAvoiding testID="login-screen">
      <View style={[styles.header, { marginTop: theme.spacing.base }]}>
        <BackButton onPress={goBack} />
      </View>
      <Text
        style={[
          theme.typography.h1,
          { color: theme.colors.textPrimary, marginTop: theme.spacing.xxl },
        ]}
      >
        {t.login.title}
      </Text>
      <View style={{ marginTop: theme.spacing.xxl, gap: theme.spacing.xl }}>
        <AppTextInput
          label={t.login.emailLabel}
          placeholder={t.login.emailPlaceholder}
        />
        <AppTextInput
          label={t.login.passwordLabel}
          placeholder={t.login.passwordPlaceholder}
          isPassword
        />
      </View>
      <AppButton
        label={t.login.submitButton}
        onPress={() => {}}
        style={{ marginTop: theme.spacing.xxxl }}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'flex-start',
  },
});
