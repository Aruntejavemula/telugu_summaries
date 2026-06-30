import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { Colors } from '../../constants/colors';
import { Summary } from '../../models/types';

const SCREEN_WIDTH = Dimensions.get('window').width;
const CARD_MARGIN = 8;
const CARDS_PER_ROW = 3;
const CARD_WIDTH =
  (SCREEN_WIDTH - 32 - CARD_MARGIN * (CARDS_PER_ROW - 1)) / CARDS_PER_ROW;

interface SummaryGridProps {
  summaries: Summary[];
  onSummaryPress: (summaryId: string) => void;
}

export function SummaryGrid({ summaries, onSummaryPress }: SummaryGridProps) {
  return (
    <View style={styles.grid}>
      {summaries.map((summary) => (
        <TouchableOpacity
          key={summary.id}
          style={styles.card}
          onPress={() => onSummaryPress(summary.id)}
          activeOpacity={0.7}
        >
          <Image
            source={{ uri: summary.coverImageUrl }}
            style={styles.cover}
            contentFit="cover"
          />
          <Text style={styles.title} numberOfLines={2}>
            {summary.title}
          </Text>
          <Text style={styles.author} numberOfLines={1}>
            {summary.author}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 16,
    gap: CARD_MARGIN,
  },
  card: {
    width: CARD_WIDTH,
    marginBottom: 12,
  },
  cover: {
    width: CARD_WIDTH,
    height: CARD_WIDTH * 1.4,
    borderRadius: 10,
    backgroundColor: Colors.cultured,
  },
  title: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.navy,
    marginTop: 4,
    lineHeight: 16,
  },
  author: {
    fontSize: 10,
    color: Colors.auroMetalSaurus,
    marginTop: 2,
  },
});
