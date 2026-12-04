import React, { useMemo } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { I18nProvider } from './src/i18n';
import { NavigationProvider, RootNavigator } from './src/navigation';
import { initializeAppConfig } from './src/services';
import { ThemeProvider } from './src/styles';

export function App() {
  useMemo(() => initializeAppConfig(), []);

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <I18nProvider>
          <NavigationProvider>
            <RootNavigator />
          </NavigationProvider>
        </I18nProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

export default App;
