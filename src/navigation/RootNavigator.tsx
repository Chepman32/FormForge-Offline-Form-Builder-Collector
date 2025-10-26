/**
 * Root Navigator
 * Main stack navigator for the app
 */

import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {RootStackParamList} from '@types';
import {useTheme} from '@theme';
import {MainTabNavigator} from './MainTabNavigator';
import {FormBuilderScreen} from '@screens/FormBuilderScreen';
import {FormFillerScreen} from '@screens/FormFillerScreen';
import {ResponseDetailScreen} from '@screens/ResponseDetailScreen';
import {CameraScreen} from '@screens/CameraScreen';
import {SignatureCaptureScreen} from '@screens/SignatureCaptureScreen';
import {SettingsScreen} from '@screens/SettingsScreen';
import {ProUpgradeScreen} from '@screens/ProUpgradeScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const {colors} = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerTintColor: colors.primary,
        headerTitleStyle: {
          fontSize: 17,
          fontWeight: '600',
          color: colors.text,
        },
        headerBackTitleVisible: false,
        animation: 'slide_from_right',
      }}>
      <Stack.Screen
        name="Main"
        component={MainTabNavigator}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="FormBuilder"
        component={FormBuilderScreen}
        options={{
          title: 'Form Builder',
          presentation: 'modal',
        }}
      />
      <Stack.Screen
        name="FormFiller"
        component={FormFillerScreen}
        options={{
          title: 'Fill Form',
        }}
      />
      <Stack.Screen
        name="ResponseDetail"
        component={ResponseDetailScreen}
        options={{
          title: 'Response Details',
        }}
      />
      <Stack.Screen
        name="Camera"
        component={CameraScreen}
        options={{
          title: 'Take Photo',
          presentation: 'fullScreenModal',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="SignatureCapture"
        component={SignatureCaptureScreen}
        options={{
          title: 'Capture Signature',
          presentation: 'modal',
        }}
      />
      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          title: 'Settings',
        }}
      />
      <Stack.Screen
        name="ProUpgrade"
        component={ProUpgradeScreen}
        options={{
          title: 'Upgrade to Pro',
          presentation: 'modal',
        }}
      />
    </Stack.Navigator>
  );
}
