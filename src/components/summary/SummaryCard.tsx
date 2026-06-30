import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { Colors } from '../../constants/colors';
import { Summary } from '../../models/types';

interface SummaryCardProps {
  summary: Summary;
  onPress: (summaryId: string) => void;
  compact?: boolean;
}

export function SummaryCard({ summary, onPress, compact }: SummaryCardProps) {
  return (
    <TouchableOpacity
      style={[styles.container, compact && styles.containerCompact]}
      onPress={() => onPress(summary.id)}
      activeOpacity={0.7}
    >
      <Image
        source={{ uri: summary.coverImageUrl }}
        style={[styles.cover, compact && styles.coverCompact]}
        contentFit="cover"
      />
      <Text style={styles.title} numberOfLines={2}>
        {summary.title}
      </Text>
      <Text style={styles.author} numberOfLines={1}>
        {summary.author}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 130,
    marginRight: 12,
  },
  containerCompact: {
    width: 110,
  },
  cover: {
    width: 130,
    height: 180,
    borderRadius: 12,
    backgroundColor: Colors.cultured,
  },
  coverCompact: {
    width: 110,
    height: 150,
  },
  title: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.navy,
    marginTop: 6,
    lineHeight: 18,
  },
  author: {
    fontSize: 11,
    color: Colors.auroMetalSaurus,
    marginTop: 2,
  },
});
