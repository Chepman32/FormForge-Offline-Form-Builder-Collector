/**
 * Form Filler Screen
 * Fill out a form and submit response
 */

import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {useTheme} from '@theme';
import {useFormsStore, useResponsesStore} from '@store';
import {nanoid} from 'nanoid';

export const FormFillerScreen = () => {
  const {colors} = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const {loadFormById, currentForm, currentFields} = useFormsStore();
  const {createResponse, createFieldValue} = useResponsesStore();

  const [values, setValues] = useState({});
  const formId = route.params?.formId;

  useEffect(() => {
    if (formId) {
      loadFormById(formId);
    }
  }, [formId]);

  const handleSubmit = async () => {
    try {
      const responseId = await createResponse({formId, isComplete: true});

      for (const field of currentFields) {
        const value = values[field.id] || '';
        await createFieldValue({
          responseId,
          fieldId: field.id,
          value: String(value),
        });
      }

      Alert.alert('Success', 'Response submitted successfully', [
        {text: 'OK', onPress: () => navigation.goBack()},
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to submit response');
    }
  };

  const updateValue = (fieldId: string, value: any) => {
    setValues(prev => ({...prev, [fieldId]: value}));
  };

  return (
    <View style={[styles.container, {backgroundColor: colors.background}]}>
      <ScrollView style={styles.content}>
        {currentForm && (
          <View style={styles.header}>
            <Text style={[styles.title, {color: colors.text}]}>{currentForm.title}</Text>
            {currentForm.description && (
              <Text style={[styles.description, {color: colors.textSecondary}]}>
                {currentForm.description}
              </Text>
            )}
          </View>
        )}

        {currentFields.map(field => (
          <View key={field.id} style={styles.field}>
            <Text style={[styles.fieldLabel, {color: colors.text}]}>
              {field.label}
              {field.isRequired && <Text style={{color: colors.error}}> *</Text>}
            </Text>
            <TextInput
              style={[styles.input, {backgroundColor: colors.surface, color: colors.text}]}
              value={values[field.id] || ''}
              onChangeText={value => updateValue(field.id, value)}
              placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}`}
              placeholderTextColor={colors.textTertiary}
              keyboardType={
                field.type === 'number' ? 'numeric' : field.type === 'email' ? 'email-address' : 'default'
              }
            />
          </View>
        ))}
      </ScrollView>

      <View style={[styles.footer, {backgroundColor: colors.surface, borderTopColor: colors.border}]}>
        <TouchableOpacity
          style={[styles.submitButton, {backgroundColor: colors.primary}]}
          onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Submit Response</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1},
  content: {flex: 1},
  header: {padding: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.1)'},
  title: {fontSize: 24, fontWeight: '700', marginBottom: 8},
  description: {fontSize: 16},
  field: {padding: 16},
  fieldLabel: {fontSize: 15, fontWeight: '600', marginBottom: 8},
  input: {
    height: 44,
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 16,
  },
  footer: {
    padding: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  submitButton: {
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitButtonText: {fontSize: 17, fontWeight: '600', color: '#FFF'},
});
