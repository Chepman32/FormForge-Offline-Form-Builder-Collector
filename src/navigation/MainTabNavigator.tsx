/**
 * Main Tab Navigator
 * Bottom tab navigation for main app sections
 */

import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Platform, StyleSheet} from 'react-native';
import Animated, {useAnimatedStyle, withSpring} from 'react-native-reanimated';

import {MainTabParamList} from '@types';
import {useTheme} from '@theme';
import {LibraryScreen} from '@screens/LibraryScreen';
import {TemplatesScreen} from '@screens/TemplatesScreen';
import {ResponsesScreen} from '@screens/ResponsesScreen';
import {SettingsScreen} from '@screens/SettingsScreen';
import {TabBarIcon} from '@components/TabBarIcon';

const Tab = createBottomTabNavigator<MainTabParamList>();

export function MainTabNavigator() {
  const {colors, spacing} = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        tabBarIcon: ({focused, color, size}) => {
          let iconName = 'folder';

          if (route.name === 'Library') {
            iconName = 'folder-open';
          } else if (route.name === 'Templates') {
            iconName = 'document-text';
          } else if (route.name === 'Responses') {
            iconName = 'clipboard';
          } else if (route.name === 'Settings') {
            iconName = 'settings';
          }

          return <TabBarIcon name={iconName} size={size} color={color} focused={focused} />;
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textTertiary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: Platform.OS === 'ios' ? 88 : 64,
          paddingBottom: Platform.OS === 'ios' ? 28 : spacing.md,
          paddingTop: spacing.sm,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
        headerStyle: {
          backgroundColor: colors.background,
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: StyleSheet.hairlineWidth,
          borderBottomColor: colors.border,
        },
        headerTitleStyle: {
          fontSize: 17,
          fontWeight: '600',
          color: colors.text,
        },
      })}>
      <Tab.Screen
        name="Library"
        component={LibraryScreen}
        options={{
          title: 'My Forms',
          headerLargeTitle: true,
        }}
      />
      <Tab.Screen
        name="Templates"
        component={TemplatesScreen}
        options={{
          title: 'Templates',
          headerLargeTitle: true,
        }}
      />
      <Tab.Screen
        name="Responses"
        component={ResponsesScreen}
        options={{
          title: 'Responses',
          headerLargeTitle: true,
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          title: 'Settings',
        }}
      />
    </Tab.Navigator>
  );
}
