import React from 'react';
import { Image, Pressable, StyleProp, StyleSheet, ViewStyle } from 'react-native';
import { Icons } from '../assets/icons';
import { useTranslation } from '../i18n';
import { useTheme } from '../styles';

export interface BackButtonProps {
  onPress: () => void;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

const BUTTON_SIZE = 42;

export function BackButton({
  onPress,
  accessibilityLabel,
  style,
  testID,
}: BackButtonProps) {
  const { theme } = useTheme();
  const { t } = useTranslation();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? t.common.back}
      hitSlop={8}
      testID={testID}
      style={({ pressed }) => [
        styles.button,
        pressed ? styles.pressed : undefined,
        style,
      ]}
    >
      <Image
        source={theme.isDark ? Icons.backDark : Icons.backLight}
        style={styles.icon}
        resizeMode="contain"
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderRadius: BUTTON_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
  },
  pressed: {
    opacity: 0.75,
  },
});
