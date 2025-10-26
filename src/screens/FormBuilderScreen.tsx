/**
 * Form Builder Screen
 * Create and edit forms with drag-and-drop field management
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
import {useFormsStore} from '@store';
import {nanoid} from 'nanoid';

export const FormBuilderScreen = () => {
  const {colors, spacing} = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const {createForm, updateForm, loadFormById, currentForm, currentFields, createField} =
    useFormsStore();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [fields, setFields] = useState([]);

  const formId = route.params?.formId;

  useEffect(() => {
    if (formId) {
      loadFormById(formId);
    }
  }, [formId]);

  useEffect(() => {
    if (currentForm) {
      setTitle(currentForm.title);
      setDescription(currentForm.description || '');
      setFields(currentFields);
    }
  }, [currentForm, currentFields]);

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a form title');
      return;
    }

    try {
      if (formId) {
        await updateForm(formId, {title, description});
      } else {
        const newFormId = await createForm({title, description});
        // Save fields
        for (const field of fields) {
          await createField({
            ...field,
            formId: newFormId,
          });
        }
      }
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to save form');
    }
  };

  const addField = (type: string) => {
    const newField = {
      id: nanoid(),
      type,
      label: `${type} Field`,
      order: fields.length,
      isRequired: false,
    };
    setFields([...fields, newField]);
  };

  return (
    <View style={[styles.container, {backgroundColor: colors.background}]}>
      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={[styles.label, {color: colors.text}]}>Form Title</Text>
          <TextInput
            style={[styles.input, {backgroundColor: colors.surface, color: colors.text}]}
            value={title}
            onChangeText={setTitle}
            placeholder="Enter form title"
            placeholderTextColor={colors.textTertiary}
          />
        </View>

        <View style={styles.section}>
          <Text style={[styles.label, {color: colors.text}]}>Description (Optional)</Text>
          <TextInput
            style={[
              styles.input,
              styles.textArea,
              {backgroundColor: colors.surface, color: colors.text},
            ]}
            value={description}
            onChangeText={setDescription}
            placeholder="Enter description"
            placeholderTextColor={colors.textTertiary}
            multiline
            numberOfLines={4}
          />
        </View>

        <View style={styles.section}>
          <Text style={[styles.label, {color: colors.text}]}>Fields</Text>
          {fields.map((field, index) => (
            <View key={field.id} style={[styles.fieldCard, {backgroundColor: colors.surface}]}>
              <Text style={[styles.fieldLabel, {color: colors.text}]}>{field.label}</Text>
              <Text style={[styles.fieldType, {color: colors.textSecondary}]}>{field.type}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={[styles.label, {color: colors.text}]}>Add Field</Text>
          <View style={styles.fieldTypes}>
            {['text', 'number', 'email', 'phone', 'date', 'checkbox', 'select'].map(type => (
              <TouchableOpacity
                key={type}
                style={[styles.fieldTypeButton, {backgroundColor: colors.surface}]}
                onPress={() => addField(type)}>
                <Text style={[styles.fieldTypeText, {color: colors.primary}]}>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, {backgroundColor: colors.surface, borderTopColor: colors.border}]}>
        <TouchableOpacity
          style={[styles.saveButton, {backgroundColor: colors.primary}]}
          onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Form</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1},
  content: {flex: 1},
  section: {padding: 16},
  label: {fontSize: 15, fontWeight: '600', marginBottom: 8},
  input: {
    height: 44,
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 16,
  },
  textArea: {height: 100, paddingTop: 12, textAlignVertical: 'top'},
  fieldCard: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  fieldLabel: {fontSize: 16, fontWeight: '500'},
  fieldType: {fontSize: 13, marginTop: 4},
  fieldTypes: {flexDirection: 'row', flexWrap: 'wrap'},
  fieldTypeButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginRight: 8,
    marginBottom: 8,
  },
  fieldTypeText: {fontSize: 14, fontWeight: '600'},
  footer: {
    padding: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  saveButton: {
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveButtonText: {fontSize: 17, fontWeight: '600', color: '#FFF'},
});
