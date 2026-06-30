import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';
import { Summary, CategoryId } from '../../models/types';
import { SummaryCard } from './SummaryCard';

interface SummaryRowProps {
  title: string;
  categoryId: CategoryId;
  summaries: Summary[];
  onSummaryPress: (summaryId: string) => void;
  onSeeAllPress?: (categoryId: CategoryId, title: string) => void;
}

export function SummaryRow({
  title,
  categoryId,
  summaries,
  onSummaryPress,
  onSeeAllPress,
}: SummaryRowProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {onSeeAllPress && (
          <TouchableOpacity onPress={() => onSeeAllPress(categoryId, title)}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        )}
      </View>
      <FlatList
        horizontal
        data={summaries}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <SummaryCard summary={item} onPress={onSummaryPress} />
        )}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.navy,
  },
  seeAll: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.cerulean,
  },
  list: {
    paddingLeft: 4,
  },
});
