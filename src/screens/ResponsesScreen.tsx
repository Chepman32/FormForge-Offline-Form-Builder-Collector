/**
 * Responses Screen
 * Shows all form responses
 */

import React, {useEffect} from 'react';
import {View, Text, FlatList, TouchableOpacity, StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useTheme} from '@theme';
import {useResponsesStore} from '@store';
import {format} from 'date-fns';

export const ResponsesScreen = () => {
  const {colors} = useTheme();
  const navigation = useNavigation();
  const {responses, loadResponsesByFormId} = useResponsesStore();

  useEffect(() => {
    // Load all responses (we'd filter by formId if provided)
  }, []);

  const handleViewResponse = (responseId: string, formId: string) => {
    navigation.navigate('ResponseDetail', {responseId, formId});
  };

  return (
    <View style={[styles.container, {backgroundColor: colors.background}]}>
      <FlatList
        data={responses}
        renderItem={({item}) => (
          <TouchableOpacity
            style={[styles.card, {backgroundColor: colors.surface}]}
            onPress={() => handleViewResponse(item.id, item.formId)}>
            <Text style={[styles.title, {color: colors.text}]}>Response</Text>
            <Text style={[styles.date, {color: colors.textSecondary}]}>
              {format(new Date(item.submittedAt), 'MMM dd, yyyy HH:mm')}
            </Text>
          </TouchableOpacity>
        )}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={[styles.emptyText, {color: colors.textSecondary}]}>
              No responses yet
            </Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1},
  list: {padding: 16},
  card: {padding: 16, borderRadius: 12, marginBottom: 12},
  title: {fontSize: 17, fontWeight: '600', marginBottom: 4},
  date: {fontSize: 14},
  empty: {paddingVertical: 60, alignItems: 'center'},
  emptyText: {fontSize: 16},
});
