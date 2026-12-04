import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { RouteName, ROUTES } from '../routes';
import { NavigationContextValue, NavigationEntry, RootStackParamList } from '../types';

const NavigationContext = createContext<NavigationContextValue | undefined>(undefined);

export interface NavigationProviderProps {
  children: React.ReactNode;
  initialRoute?: RouteName;
}

export function NavigationProvider({
  children,
  initialRoute = ROUTES.SPLASH,
}: NavigationProviderProps) {
  const [stack, setStack] = useState<NavigationEntry[]>([{ name: initialRoute }]);

  const currentEntry = stack[stack.length - 1];

  const navigate = useCallback(
    <T extends RouteName>(name: T, params?: RootStackParamList[T]) => {
      setStack(prev => [...prev, { name, params }]);
    },
    [],
  );

  const replace = useCallback(
    <T extends RouteName>(name: T, params?: RootStackParamList[T]) => {
      setStack(prev => [...prev.slice(0, -1), { name, params }]);
    },
    [],
  );

  const goBack = useCallback(() => {
    setStack(prev => (prev.length > 1 ? prev.slice(0, -1) : prev));
  }, []);

  const reset = useCallback(
    <T extends RouteName>(name: T, params?: RootStackParamList[T]) => {
      setStack([{ name, params }]);
    },
    [],
  );

  const value = useMemo<NavigationContextValue>(
    () => ({
      currentRoute: currentEntry.name,
      params: currentEntry.params,
      canGoBack: stack.length > 1,
      navigate,
      replace,
      goBack,
      reset,
    }),
    [currentEntry, stack.length, navigate, replace, goBack, reset],
  );

  return (
    <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>
  );
}

export function useNavigation(): NavigationContextValue {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
}
