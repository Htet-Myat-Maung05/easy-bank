import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { Edge, SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../styles';

export interface ScreenContainerProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
  padded?: boolean;
  scrollable?: boolean;
  keyboardAvoiding?: boolean;
  edges?: Edge[];
  testID?: string;
}

export function ScreenContainer({
  children,
  style,
  contentContainerStyle,
  padded = true,
  scrollable = false,
  keyboardAvoiding = false,
  edges = ['top', 'bottom', 'left', 'right'],
  testID,
}: ScreenContainerProps) {
  const { theme } = useTheme();

  const containerStyle: StyleProp<ViewStyle> = [
    styles.flex,
    { backgroundColor: theme.colors.background },
    padded ? { paddingHorizontal: theme.spacing.lg } : undefined,
    style,
  ];

  const innerContent = scrollable ? (
    <ScrollView
      contentContainerStyle={[styles.scrollContent, contentContainerStyle]}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.flex, contentContainerStyle]}>{children}</View>
  );

  const wrappedContent = keyboardAvoiding ? (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {innerContent}
    </KeyboardAvoidingView>
  ) : (
    innerContent
  );

  return (
    <SafeAreaView style={containerStyle} edges={edges} testID={testID}>
      <StatusBar barStyle={theme.isDark ? 'light-content' : 'dark-content'} />
      {wrappedContent}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
});
