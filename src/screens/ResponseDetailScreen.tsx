/**
 * Response Detail Screen
 */

import React, {useEffect} from 'react';
import {View, Text, ScrollView, StyleSheet} from 'react-native';
import {useRoute} from '@react-navigation/native';
import {useTheme} from '@theme';
import {useResponsesStore} from '@store';
import {format} from 'date-fns';

export const ResponseDetailScreen = () => {
  const {colors} = useTheme();
  const route = useRoute();
  const {loadResponseById, currentResponse} = useResponsesStore();

  useEffect(() => {
    if (route.params?.responseId) {
      loadResponseById(route.params.responseId);
    }
  }, [route.params?.responseId]);

  return (
    <ScrollView style={[styles.container, {backgroundColor: colors.background}]}>
      {currentResponse && (
        <>
          <View style={styles.header}>
            <Text style={[styles.date, {color: colors.textSecondary}]}>
              Submitted: {format(new Date(currentResponse.submittedAt), 'MMM dd, yyyy HH:mm')}
            </Text>
          </View>
          {currentResponse.values?.map(value => (
            <View key={value.id} style={[styles.field, {backgroundColor: colors.surface}]}>
              <Text style={[styles.label, {color: colors.textSecondary}]}>Field</Text>
              <Text style={[styles.value, {color: colors.text}]}>{value.value}</Text>
            </View>
          ))}
        </>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1},
  header: {padding: 16},
  date: {fontSize: 14},
  field: {padding: 16, marginHorizontal: 16, marginBottom: 12, borderRadius: 12},
  label: {fontSize: 13, marginBottom: 4},
  value: {fontSize: 16, fontWeight: '500'},
});
