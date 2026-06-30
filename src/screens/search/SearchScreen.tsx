import React from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors } from '../../constants/colors';
import { PredefinedCategories } from '../../constants/categories';
import { SummaryGrid } from '../../components/summary/SummaryGrid';
import { LoadingView } from '../../components/common/LoadingView';
import { useSearchSummaries } from '../../hooks/useSummaries';

type SearchScreenProps = {
  navigation: NativeStackNavigationProp<Record<string, undefined>>;
};

export function SearchScreen({ navigation }: SearchScreenProps) {
  const { results, query, setQuery, selectedCategory, toggleCategory, loading } =
    useSearchSummaries();

  const handleSummaryPress = (summaryId: string) => {
    (navigation as any).navigate('SummaryDetails', { summaryId });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.screenTitle}>Explore</Text>

      <View style={styles.searchBar}>
        <MaterialIcons name="search" size={20} color={Colors.auroMetalSaurus} />
        <TextInput
          style={styles.searchInput}
          placeholder="Book title, author name"
          placeholderTextColor={Colors.silverFoil}
          value={query}
          onChangeText={setQuery}
          autoCapitalize="none"
          returnKeyType="search"
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')}>
            <MaterialIcons name="close" size={20} color={Colors.auroMetalSaurus} />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.categoriesSection}>
        <Text style={styles.categoriesTitle}>Categories</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.categoriesRow}>
            {PredefinedCategories.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryChip,
                  selectedCategory === cat.id && styles.categoryChipActive,
                ]}
                onPress={() => toggleCategory(cat.id)}
              >
                <MaterialIcons
                  name={cat.icon as keyof typeof MaterialIcons.glyphMap}
                  size={14}
                  color={selectedCategory === cat.id ? Colors.white : Colors.yaleBlue}
                />
                <Text
                  style={[
                    styles.categoryChipText,
                    selectedCategory === cat.id && styles.categoryChipTextActive,
                  ]}
                >
                  {cat.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      {loading ? (
        <LoadingView />
      ) : results.length === 0 ? (
        <View style={styles.emptyContainer}>
          <MaterialIcons name="search-off" size={64} color={Colors.silverFoil} />
          <Text style={styles.emptyTitle}>No results found</Text>
          <Text style={styles.emptyMessage}>
            {query
              ? `We couldn't find any books matching "${query}"`
              : 'No books available in this category'}
          </Text>
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          <SummaryGrid summaries={results} onSummaryPress={handleSummaryPress} />
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.cultured,
  },
  screenTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.navy,
    paddingHorizontal: 16,
    paddingTop: 56,
    marginBottom: 12,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginHorizontal: 16,
    marginBottom: 16,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 15,
    color: Colors.navy,
  },
  categoriesSection: {
    paddingLeft: 16,
    marginBottom: 12,
  },
  categoriesTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.navy,
    marginBottom: 8,
  },
  categoriesRow: {
    flexDirection: 'row',
    gap: 8,
    paddingRight: 16,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.yaleBlue,
  },
  categoryChipActive: {
    backgroundColor: Colors.yaleBlue,
  },
  categoryChipText: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.yaleBlue,
  },
  categoryChipTextActive: {
    color: Colors.white,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.navy,
    marginTop: 16,
  },
  emptyMessage: {
    fontSize: 14,
    color: Colors.auroMetalSaurus,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
});
