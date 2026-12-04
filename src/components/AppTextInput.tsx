import React, { useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';
import { Icons } from '../assets/icons';
import { useTranslation } from '../i18n';
import { useTheme } from '../styles';

export interface AppTextInputProps extends Omit<TextInputProps, 'style'> {
  label: string;
  leftIcon?: ImageSourcePropType;
  rightIcon?: ImageSourcePropType;
  onRightIconPress?: () => void;
  rightIconAccessibilityLabel?: string;
  isPassword?: boolean;
  error?: string;
  containerStyle?: StyleProp<ViewStyle>;
  inputTestID?: string;
}

export function AppTextInput({
  label,
  leftIcon,
  rightIcon,
  onRightIconPress,
  rightIconAccessibilityLabel,
  isPassword = false,
  error,
  containerStyle,
  inputTestID,
  secureTextEntry,
  ...textInputProps
}: AppTextInputProps) {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const effectiveSecureTextEntry = isPassword ? !isPasswordVisible : secureTextEntry;

  const resolvedRightIcon = isPassword ? Icons.eye : rightIcon;
  const handleRightPress = isPassword
    ? () => setIsPasswordVisible(prev => !prev)
    : onRightIconPress;
  const resolvedRightA11y = isPassword
    ? isPasswordVisible
      ? t.login.hidePasswordA11y
      : t.login.showPasswordA11y
    : rightIconAccessibilityLabel;

  return (
    <View style={[styles.container, containerStyle]}>
      <Text
        style={[
          theme.typography.label,
          styles.label,
          { color: theme.colors.textSecondary },
        ]}
      >
        {label}
      </Text>
      <View style={styles.inputRow}>
        {leftIcon ? (
          <Image
            source={leftIcon}
            style={[styles.icon, styles.leftIcon]}
            resizeMode="contain"
          />
        ) : null}
        <TextInput
          {...textInputProps}
          testID={inputTestID}
          secureTextEntry={effectiveSecureTextEntry}
          placeholderTextColor={theme.colors.textSecondary}
          style={[
            theme.typography.body,
            styles.input,
            { color: theme.colors.textPrimary },
          ]}
        />
        {resolvedRightIcon ? (
          <Pressable
            onPress={handleRightPress}
            disabled={!handleRightPress}
            hitSlop={8}
            accessibilityRole={handleRightPress ? 'button' : undefined}
            accessibilityLabel={resolvedRightA11y}
            style={({ pressed }) => [
              styles.rightButton,
              pressed && handleRightPress ? styles.pressed : undefined,
            ]}
          >
            <Image source={resolvedRightIcon} style={styles.icon} resizeMode="contain" />
          </Pressable>
        ) : null}
      </View>
      <View
        style={[
          styles.divider,
          {
            backgroundColor: error ? theme.colors.error : theme.colors.divider,
          },
        ]}
      />
      {error ? (
        <Text
          style={[
            theme.typography.caption,
            styles.errorText,
            { color: theme.colors.error, marginTop: theme.spacing.xs },
          ]}
        >
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 40,
  },
  icon: {
    width: 22,
    height: 22,
  },
  leftIcon: {
    marginRight: 16,
  },
  input: {
    flex: 1,
    paddingVertical: 8,
  },
  rightButton: {
    marginLeft: 12,
    padding: 2,
  },
  pressed: {
    opacity: 0.6,
  },
  divider: {
    height: 1.5,
    width: '100%',
    marginTop: 4,
  },
  errorText: {},
});
