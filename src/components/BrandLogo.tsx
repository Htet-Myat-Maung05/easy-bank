import React from 'react';
import { Image, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { Images } from '../assets/images';
import { useTranslation } from '../i18n';
import { useTheme } from '../styles';

export interface BrandLogoProps {
  size?: number;
  showWordmark?: boolean;
  wordmark?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

const BASE_MARK_SIZE = 80;

export function BrandLogo({
  size = BASE_MARK_SIZE,
  showWordmark = true,
  wordmark,
  style,
  testID,
}: BrandLogoProps) {
  const { theme } = useTheme();
  const { t } = useTranslation();

  const scale = size / BASE_MARK_SIZE;
  const innerSize = 50.76 * scale;
  const outerSize = 69.31 * scale;
  const outerOffsetTop = 10.63 * scale;
  const outerOffsetLeft = 10.69 * scale;

  return (
    <View style={[styles.container, style]} testID={testID}>
      <View style={{ width: size, height: size }}>
        <Image
          source={Images.brandRingInner}
          style={[
            styles.ring,
            styles.innerRing,
            {
              width: innerSize,
              height: innerSize,
            },
          ]}
          resizeMode="contain"
        />
        <Image
          source={Images.brandRingOuter}
          style={[
            styles.ring,
            {
              width: outerSize,
              height: outerSize,
              top: outerOffsetTop,
              left: outerOffsetLeft,
            },
          ]}
          resizeMode="contain"
        />
      </View>
      {showWordmark ? (
        <Text
          style={[
            theme.typography.brandWordmark,
            styles.wordmark,
            {
              color: theme.colors.textPrimary,
              marginTop: theme.spacing.brandGap,
            },
          ]}
        >
          {wordmark ?? t.splash.brandName}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
  },
  innerRing: {
    top: 0,
    left: 0,
  },
  wordmark: {
    textTransform: 'uppercase',
    textAlign: 'center',
  },
});
