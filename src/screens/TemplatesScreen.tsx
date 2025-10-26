/**
 * Templates Screen
 * Displays pre-built form templates
 */

import React, {useEffect} from 'react';
import {View, Text, FlatList, TouchableOpacity, StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useTheme} from '@theme';
import {useFormsStore} from '@store';
import {formQueries} from '@db';

export const TemplatesScreen = () => {
  const {colors} = useTheme();
  const navigation = useNavigation();
  const {forms, loadForms} = useFormsStore();
  const [templates, setTemplates] = React.useState([]);

  useEffect(() => {
    loadTemplates();
  }, []);

  const loadTemplates = async () => {
    const temp = await formQueries.getTemplates();
    setTemplates(temp);
  };

  const handleUseTemplate = async (templateId: string) => {
    const newFormId = await formQueries.duplicate(templateId);
    navigation.navigate('FormBuilder', {formId: newFormId});
  };

  return (
    <View style={[styles.container, {backgroundColor: colors.background}]}>
      <FlatList
        data={templates}
        renderItem={({item}) => (
          <TouchableOpacity
            style={[styles.card, {backgroundColor: colors.surface}]}
            onPress={() => handleUseTemplate(item.id)}>
            <View style={[styles.icon, {backgroundColor: item.backgroundColor || colors.primary}]}>
              <Text style={styles.iconText}>{item.title.charAt(0)}</Text>
            </View>
            <View style={styles.info}>
              <Text style={[styles.title, {color: colors.text}]}>{item.title}</Text>
              <Text style={[styles.desc, {color: colors.textSecondary}]}>{item.description}</Text>
            </View>
          </TouchableOpacity>
        )}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1},
  list: {padding: 16},
  card: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  icon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  iconText: {fontSize: 24, fontWeight: '700', color: '#FFF'},
  info: {flex: 1},
  title: {fontSize: 17, fontWeight: '600', marginBottom: 4},
  desc: {fontSize: 14},
});
