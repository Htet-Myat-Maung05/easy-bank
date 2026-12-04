import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BackButton, ScreenContainer } from '../../components';
import { useTheme } from '../../styles';
import { useNavigation } from './NavigationProvider';

export interface PlaceholderScreenProps {
  title: string;
  subtitle: string;
  testID?: string;
}

export function PlaceholderScreen({ title, subtitle, testID }: PlaceholderScreenProps) {
  const { theme } = useTheme();
  const { canGoBack, goBack } = useNavigation();

  return (
    <ScreenContainer testID={testID}>
      {canGoBack ? (
        <View style={[styles.header, { marginTop: theme.spacing.base }]}>
          <BackButton onPress={goBack} />
        </View>
      ) : null}
      <View style={styles.content}>
        <Text style={[theme.typography.h1, { color: theme.colors.textPrimary }]}>
          {title}
        </Text>
        <Text
          style={[
            theme.typography.body,
            styles.subtitle,
            { color: theme.colors.textSecondary, marginTop: theme.spacing.md },
          ]}
        >
          {subtitle}
        </Text>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'flex-start',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  subtitle: {
    textAlign: 'center',
  },
});
