/**
 * FormForge - Offline Form Builder & Collector
 * Production-ready iOS-first app built with React Native
 *
 * @format
 */

import React, {useEffect} from 'react';
import {StatusBar} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {NavigationContainer} from '@react-navigation/native';

import {RootNavigator} from '@navigation/RootNavigator';
import {ThemeProvider, useTheme} from '@theme/ThemeContext';
import {initializeDatabase} from '@db/init';
import {ErrorBoundary} from '@components/ErrorBoundary';
import {SplashScreen} from '@screens/SplashScreen';

function AppContent() {
  const {isDark} = useTheme();
  const [isReady, setIsReady] = React.useState(false);
  const [showSplash, setShowSplash] = React.useState(true);

  useEffect(() => {
    async function prepare() {
      try {
        // Initialize database
        await initializeDatabase();

        // Simulate minimum splash duration for animation
        await new Promise(resolve => setTimeout(resolve, 2000));

        setIsReady(true);
      } catch (error) {
        console.error('Failed to initialize app:', error);
      }
    }

    prepare();
  }, []);

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  if (!isReady || showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  return (
    <>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </>
  );
}

function App(): React.JSX.Element {
  return (
    <ErrorBoundary>
      <GestureHandlerRootView style={{flex: 1}}>
        <SafeAreaProvider>
          <ThemeProvider>
            <AppContent />
          </ThemeProvider>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </ErrorBoundary>
  );
}

export default App;
