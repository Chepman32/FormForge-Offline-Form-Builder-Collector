/**
 * Pro Upgrade Screen
 * In-App Purchase screen
 */

import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, ScrollView} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useTheme} from '@theme';

export const ProUpgradeScreen = () => {
  const {colors} = useTheme();
  const navigation = useNavigation();

  const handlePurchase = () => {
    // IAP logic here
    alert('Purchase functionality - integrate react-native-iap');
  };

  return (
    <ScrollView style={[styles.container, {backgroundColor: colors.background}]}>
      <View style={styles.content}>
        <Text style={[styles.title, {color: colors.text}]}>Upgrade to Pro</Text>
        <Text style={[styles.subtitle, {color: colors.textSecondary}]}>
          Unlock all premium features
        </Text>

        <View style={[styles.feature, {backgroundColor: colors.surface}]}>
          <Text style={[styles.featureText, {color: colors.text}]}>Unlimited Forms</Text>
        </View>
        <View style={[styles.feature, {backgroundColor: colors.surface}]}>
          <Text style={[styles.featureText, {color: colors.text}]}>Advanced Field Types</Text>
        </View>
        <View style={[styles.feature, {backgroundColor: colors.surface}]}>
          <Text style={[styles.featureText, {color: colors.text}]}>Export to PDF</Text>
        </View>
        <View style={[styles.feature, {backgroundColor: colors.surface}]}>
          <Text style={[styles.featureText, {color: colors.text}]}>Priority Support</Text>
        </View>

        <TouchableOpacity
          style={[styles.button, {backgroundColor: colors.primary}]}
          onPress={handlePurchase}>
          <Text style={styles.buttonText}>Purchase - $9.99</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1},
  content: {padding: 24},
  title: {fontSize: 28, fontWeight: '700', marginBottom: 8, textAlign: 'center'},
  subtitle: {fontSize: 16, textAlign: 'center', marginBottom: 32},
  feature: {padding: 16, borderRadius: 12, marginBottom: 12},
  featureText: {fontSize: 16, fontWeight: '500'},
  button: {
    marginTop: 24,
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {fontSize: 18, fontWeight: '600', color: '#FFF'},
});
