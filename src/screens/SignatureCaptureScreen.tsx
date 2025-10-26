/**
 * Signature Capture Screen
 */

import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useTheme} from '@theme';

export const SignatureCaptureScreen = () => {
  const {colors} = useTheme();
  const navigation = useNavigation();

  return (
    <View style={[styles.container, {backgroundColor: colors.background}]}>
      <Text style={[styles.text, {color: colors.text}]}>Signature Capture with Skia</Text>
      <TouchableOpacity
        style={[styles.button, {backgroundColor: colors.primary}]}
        onPress={() => navigation.goBack()}>
        <Text style={styles.buttonText}>Done</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  text: {fontSize: 18, marginBottom: 20},
  button: {paddingHorizontal: 32, paddingVertical: 12, borderRadius: 8},
  buttonText: {fontSize: 16, fontWeight: '600', color: '#FFF'},
});
