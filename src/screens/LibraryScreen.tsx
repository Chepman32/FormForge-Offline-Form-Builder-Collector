/**
 * Library Screen
 * Displays user's forms with search, filter, and creation capabilities
 */

import React, {useEffect, useState, useCallback} from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Animated, {FadeIn, Layout} from 'react-native-reanimated';
import {useTheme} from '@theme';
import {useFormsStore} from '@store';
import {Form} from '@db';

export const LibraryScreen = () => {
  const {colors, spacing, typography} = useTheme();
  const navigation = useNavigation();
  const {forms, loadForms, deleteForm, isLoading} = useFormsStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredForms, setFilteredForms] = useState<Form[]>([]);

  useEffect(() => {
    loadForms();
  }, []);

  useEffect(() => {
    if (searchQuery) {
      setFilteredForms(
        forms.filter(form =>
          form.title.toLowerCase().includes(searchQuery.toLowerCase()),
        ),
      );
    } else {
      setFilteredForms(forms);
    }
  }, [forms, searchQuery]);

  const handleCreateForm = () => {
    navigation.navigate('FormBuilder', {});
  };

  const handleEditForm = (formId: string) => {
    navigation.navigate('FormBuilder', {formId});
  };

  const handleFillForm = (formId: string) => {
    navigation.navigate('FormFiller', {formId});
  };

  const handleRefresh = useCallback(() => {
    loadForms();
  }, [loadForms]);

  const renderFormCard = ({item}: {item: Form}) => (
    <Animated.View
      entering={FadeIn}
      layout={Layout.springify()}
      style={[styles.card, {backgroundColor: colors.surface, borderColor: colors.border}]}>
      <TouchableOpacity onPress={() => handleFillForm(item.id)} style={styles.cardContent}>
        <View style={[styles.iconContainer, {backgroundColor: item.backgroundColor || colors.primary}]}>
          <Text style={styles.iconText}>{item.title.charAt(0).toUpperCase()}</Text>
        </View>
        <View style={styles.cardInfo}>
          <Text style={[styles.cardTitle, {color: colors.text}]}>{item.title}</Text>
          {item.description && (
            <Text style={[styles.cardDescription, {color: colors.textSecondary}]} numberOfLines={2}>
              {item.description}
            </Text>
          )}
        </View>
      </TouchableOpacity>
      <View style={styles.cardActions}>
        <TouchableOpacity onPress={() => handleEditForm(item.id)} style={styles.actionButton}>
          <Text style={[styles.actionText, {color: colors.primary}]}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => deleteForm(item.id)}
          style={styles.actionButton}>
          <Text style={[styles.actionText, {color: colors.error}]}>Delete</Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );

  return (
    <View style={[styles.container, {backgroundColor: colors.background}]}>
      <View style={[styles.searchContainer, {backgroundColor: colors.surface}]}>
        <TextInput
          style={[styles.searchInput, {color: colors.text}]}
          placeholder="Search forms..."
          placeholderTextColor={colors.textTertiary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <FlatList
        data={filteredForms}
        renderItem={renderFormCard}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={isLoading} onRefresh={handleRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, {color: colors.textSecondary}]}>
              No forms yet. Create your first form!
            </Text>
          </View>
        }
      />

      <TouchableOpacity
        style={[styles.fab, {backgroundColor: colors.primary}]}
        onPress={handleCreateForm}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    padding: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  searchInput: {
    height: 44,
    paddingHorizontal: 16,
    borderRadius: 10,
    fontSize: 16,
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  listContent: {
    padding: 16,
  },
  card: {
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
  },
  cardContent: {
    flexDirection: 'row',
    padding: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  iconText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  cardInfo: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 14,
  },
  cardActions: {
    flexDirection: 'row',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
  actionButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  actionText: {
    fontSize: 15,
    fontWeight: '600',
  },
  emptyContainer: {
    paddingVertical: 60,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  fabText: {
    fontSize: 32,
    color: '#FFFFFF',
    fontWeight: '300',
  },
});
