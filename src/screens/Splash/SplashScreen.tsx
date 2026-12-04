import React from 'react';
import { StyleSheet, View } from 'react-native';
import { BrandLogo, ScreenContainer } from '../../components';

export function SplashScreen() {
  return (
    <ScreenContainer testID="splash-screen">
      <View style={styles.center}>
        <BrandLogo />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
