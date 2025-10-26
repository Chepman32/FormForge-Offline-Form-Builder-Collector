/**
 * Settings Screen
 * App settings and preferences
 */

import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Switch, ScrollView} from 'react-native';
import {useTheme} from '@theme';

export const SettingsScreen = () => {
  const {colors, mode, setTheme, isDark} = useTheme();

  return (
    <ScrollView style={[styles.container, {backgroundColor: colors.background}]}>
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, {color: colors.text}]}>Appearance</Text>
        <View style={[styles.row, {backgroundColor: colors.surface}]}>
          <Text style={[styles.rowText, {color: colors.text}]}>Dark Mode</Text>
          <Switch
            value={isDark}
            onValueChange={val => setTheme(val ? 'dark' : 'light')}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, {color: colors.text}]}>About</Text>
        <View style={[styles.row, {backgroundColor: colors.surface}]}>
          <Text style={[styles.rowText, {color: colors.text}]}>Version</Text>
          <Text style={[styles.rowValue, {color: colors.textSecondary}]}>1.0.0</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1},
  section: {marginTop: 24},
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    paddingHorizontal: 16,
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    marginHorizontal: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  rowText: {fontSize: 16},
  rowValue: {fontSize: 16},
});
